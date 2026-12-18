"""Orbit uses Hermes' own board, project, lifecycle and attribution APIs."""
import hashlib
import json
from contextlib import contextmanager
from typing import Literal

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field, StringConstraints
from typing_extensions import Annotated
from hermes_cli import kanban_db as kb, projects_db as projects
from plugins.kanban.dashboard import plugin_api as native

router = APIRouter()
Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)]


class Project(BaseModel):
    name: Name
    description: str = Field("", max_length=5000)
    color: str = Field(pattern=r"^#[0-9a-fA-F]{6}$")


class Issue(BaseModel):
    title: Name
    body: str = Field("", max_length=500_000)
    priority: int = Field(0, ge=-2147483648, le=2147483647)
    assignee: str = ""
    project_id: str = ""


class NewIssue(Issue):
    status: Literal["triage", "ready"] = "triage"
    parents: list[str] = Field(default_factory=list, max_length=100)


class Edit(Issue):
    revision: str


class Move(BaseModel):
    revision: str
    status: Literal["ready", "review", "done", "triage", "blocked"]
    note: str = Field("", max_length=100000)
    reviewer: str = ""


class Message(BaseModel):
    body: str = Field(min_length=1, max_length=100000)


class Link(BaseModel):
    parent: str
    remove: bool = False


def require(ok, message="Hermes declined that change. Refresh the issue and try again."):
    if not ok:
        raise HTTPException(409, message)


@contextmanager
def board_db(board):
    if not board.strip():
        raise HTTPException(400, "Select a board.")
    try:
        with native._board_conn(board) as (slug, conn), kb.scoped_current_board(slug):
            yield conn
    except (ValueError, RuntimeError) as exc:
        raise HTTPException(409, str(exc)) from exc


def fields(obj, *keys):
    return {key: getattr(obj, key) for key in keys}


def card(task):
    data = fields(task, "id", "title", "body", "priority", "assignee", "project_id",
                  "status", "created_at", "workspace_kind", "current_run_id")
    data["revision"] = hashlib.sha256(json.dumps(data).encode()).hexdigest()
    return data


def check_revision(conn, tid, revision):
    task = native._require_task(conn, tid)
    require(card(task)["revision"] == revision, "This issue changed in Hermes. Reopen it before saving.")
    require(task.status != "running" and not task.current_run_id and task.status != "archived",
            "This issue is archived or has an active worker. Changes are locked.")
    return task


def validate_agent(name):
    require(not name or name in kb.list_profiles_on_disk(), "Select an installed Hermes agent.")


def project(pid):
    if not pid:
        return None
    with projects.connect_closing() as conn:
        item = projects.get_project(conn, pid)
        require(item and item.id == pid and not item.archived, "This project is no longer available.")
        return item


@router.get("/workspace")
def workspace(board: str = ""):
    boards = kb.list_boards()
    selected = board or kb.get_current_board()
    meta = next((b for b in boards if b["slug"] == selected), None)
    if not meta:
        raise HTTPException(404, "Board unavailable. Switch to another board.")
    with board_db(selected) as conn, projects.connect_closing() as pc:
        counts = dict(conn.execute("SELECT task_id, count(*) FROM task_comments GROUP BY task_id"))
        parents = {}
        for pid, cid in conn.execute("SELECT parent_id, child_id FROM task_links"):
            parents.setdefault(cid, []).append(pid)
        return {
            "board": selected,
            "boards": [{k: b.get(k) for k in ("name", "slug", "project_id")} for b in boards],
            "projects": [fields(p, "name", "id", "description", "color", "primary_path")
                         for p in projects.list_projects(pc)],
            "agents": kb.list_profiles_on_disk(),
            "tasks": [dict(card(t), comments=counts.get(t.id, 0), parents=parents.get(t.id, []))
                      for t in kb.list_tasks(conn)],
        }


@router.post("/projects")
def create_project(payload: Project):
    with projects.connect_closing() as conn:
        return {"id": projects.create_project(conn, **payload.model_dump())}


@router.post("/projects/{pid}")
def edit_project(pid: str, payload: Project):
    project(pid)
    with projects.connect_closing() as conn:
        require(projects.update_project(conn, pid, **payload.model_dump()))
    return {"id": pid}


@router.get("/issues/{tid}")
def detail(tid: str, board: str):
    with board_db(board) as conn:
        t = native._require_task(conn, tid)
        return {
            **card(t), **fields(t, "result", "last_failure_error", "workspace_path", "created_by"),
            "summary": kb.latest_summary(conn, tid),
            "comments": [fields(c, "id", "author", "body", "created_at") for c in kb.list_comments(conn, tid)],
            "events": [dict(fields(e, "id", "kind", "created_at"),
                            note=next((str(e.payload[k]) for k in ("reason", "summary", "status", "assignee")
                                       if isinstance(e.payload, dict) and e.payload.get(k)), ""))
                       for e in kb.list_events(conn, tid)],
            "parents": kb.parent_ids(conn, tid),
        }


@router.post("/issues")
def create_issue(payload: NewIssue, request: Request, board: str):
    validate_agent(payload.assignee)
    project(payload.project_id)
    with board_db(board) as conn:
        tid = kb.create_task(
            conn, title=payload.title, body=payload.body, priority=payload.priority,
            assignee=payload.assignee or None, project_id=payload.project_id,
            parents=list(dict.fromkeys(payload.parents)), triage=payload.status == "triage",
            board=board, created_by=native._dashboard_author(request))
        return card(native._require_task(conn, tid))


@router.post("/issues/{tid}")
def edit_issue(tid: str, payload: Edit, board: str):
    # Hermes' separate edit/assign helpers each commit. Keep the revision check,
    # assignment and brief in one write transaction so a worker can't claim half an edit.
    with board_db(board) as conn:
        with kb.write_txn(conn):
            t = check_revision(conn, tid, payload.revision)
            changed = [k for k in ("title", "body", "priority", "assignee", "project_id")
                       if (getattr(t, k) or "") != (getattr(payload, k) or "")]
            if "project_id" in changed:
                dest = project(payload.project_id)
                # Folderless projects organize existing work without changing its
                # branch, repository or working directory.
                origin = project(t.project_id)
                require(not (origin and origin.primary_path or dest and dest.primary_path),
                        "Changing repository workspaces requires creating a new issue.")
            reassign = "assignee" in changed
            if reassign:
                validate_agent(payload.assignee)
                kb._append_event(conn, tid, "assigned", {"from": t.assignee, "assignee": payload.assignee or None})
            if "priority" in changed:
                kb._append_event(conn, tid, "reprioritized", {"priority": payload.priority})
            if changed:
                conn.execute("""UPDATE tasks SET title=?, body=?, priority=?, assignee=?, project_id=?,
                    consecutive_failures=CASE WHEN ? THEN 0 ELSE consecutive_failures END,
                    last_failure_error=CASE WHEN ? THEN NULL ELSE last_failure_error END WHERE id=?""",
                    (payload.title, payload.body, payload.priority, payload.assignee or None,
                     payload.project_id or None, reassign, reassign, tid))
                kb._append_event(conn, tid, "edited", {"fields": changed})
        if changed:
            kb.notify_task_updated(conn, tid, changed, board=board)
        return card(native._require_task(conn, tid))


@router.post("/issues/{tid}/move")
def move_issue(tid: str, payload: Move, board: str):
    with board_db(board) as conn:
        t = check_revision(conn, tid, payload.revision)
        dest, note = payload.status, payload.note.strip()
        if dest == "done":
            require(note or t.status == "review", "Add a completion summary.")
            require(kb.complete_task(conn, tid, result=note or t.result, summary=note or None))
        elif dest == "review":
            validate_agent(payload.reviewer)
            require(kb.request_review(conn, tid, summary=note, reviewer=payload.reviewer or None))
        elif dest == "blocked":
            require(note, "Describe what is blocking this issue.")
            require(kb.block_task(conn, tid, reason=note, kind="needs_input"))
        elif dest == "ready" and t.status in ("blocked", "scheduled"):
            require(kb.unblock_task(conn, tid))
        elif dest == "ready" and t.status == "review":
            require(kb.reopen_review_task(conn, tid))
        elif t.status == "done":
            # Use Hermes descendant invalidation when reopening completed work.
            require(dest == "triage")
            require(native._set_status_direct(conn, tid, dest))
        else:
            with kb.write_txn(conn):
                check_revision(conn, tid, payload.revision)
                require(t.status in ("ready", "triage", "todo", "review", "blocked"))
                if dest == "ready" and not kb._parents_satisfied(conn, tid):
                    dest = "todo"  # Hermes promotes this automatically after the last dependency.
                conn.execute("UPDATE tasks SET status=? WHERE id=?", (dest, tid))
                kb._append_event(conn, tid, "status", {"status": dest})
        return card(native._require_task(conn, tid))


@router.post("/issues/{tid}/comments")
def comment(tid: str, payload: Message, request: Request, board: str):
    return native.add_comment(tid, native.CommentBody(body=payload.body.strip()), request, board)


@router.post("/issues/{tid}/links")
def link(tid: str, payload: Link, board: str):
    with board_db(board) as conn:
        require(native._require_task(conn, tid).status == "triage", "Move to Backlog to edit dependencies.")
        if payload.remove:
            require(kb.unlink_tasks(conn, payload.parent, tid))
        else:
            kb.link_tasks(conn, payload.parent, tid)
        return {"ok": True}
