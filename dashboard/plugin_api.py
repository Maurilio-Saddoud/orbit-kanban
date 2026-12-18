"""Orbit uses Hermes' own board, project, lifecycle and attribution APIs."""

import hashlib
import json
import logging
import os
import re
from contextlib import contextmanager
from typing import Literal

from fastapi import APIRouter, HTTPException, Request
from hermes_cli import kanban_db as kb
from hermes_cli import kanban_db_connect as connections
from hermes_cli import kanban_db_dispatch as dispatch
from hermes_cli import projects_db as projects
from plugins.kanban.dashboard import plugin_api as native
from pydantic import BaseModel, Field, StringConstraints, field_validator
from typing_extensions import Annotated

router = APIRouter()
Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)]


def normalize_repo(value: str) -> str:
    """Store only canonical GitHub paths, never credentials or arbitrary URLs."""
    match = re.fullmatch(
        r"(?:https://github\.com/|git@github\.com:)?([a-z0-9][a-z0-9-]{0,38})/([a-z0-9_.-]{1,104})/?",
        value.strip(),
        re.I | re.ASCII,
    )
    if not match:
        raise ValueError("Use owner/repository or a GitHub repository URL.")
    owner, repo = match.groups()
    if repo.lower().endswith(".git"):
        repo = repo[:-4]
    if not repo.strip(".") or len(repo) > 100 or owner.endswith("-") or "--" in owner:
        raise ValueError("Invalid GitHub repository name.")
    return f"{owner}/{repo}"


LABEL_KEY = "orbit:labels"
REPO_KEY = "orbit:repos:"
BASE_LABELS = {"Bug": "#eb5757", "Feature": "#a481e8", "Improvement": "#4ea7fc"}


def repos_for(conn, pid):
    return json.loads(projects._get_meta(conn, REPO_KEY + pid) or "[]") if pid else []


def label_catalog(conn):
    return {**BASE_LABELS, **json.loads(projects._get_meta(conn, LABEL_KEY) or "{}")}


class Label(BaseModel):
    name: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=48, pattern=r"^[^,<>\r\n]+$")
    ]
    color: str = Field(pattern=r"^#[0-9a-fA-F]{6}$")


@router.post("/labels")
def save_label(payload: Label):
    with projects.connect_closing() as pc, projects.write_txn(pc):
        catalog = label_catalog(pc)
        name = next((k for k in catalog if k.casefold() == payload.name.casefold()), payload.name)
        catalog[name] = payload.color
        projects._upsert_meta_locked(pc, LABEL_KEY, json.dumps(catalog))
        return {"name": name, "color": payload.color}


class Project(BaseModel):
    name: Name
    description: str = Field("", max_length=5000)
    color: str = Field(pattern=r"^#[0-9a-fA-F]{6}$")
    repositories: list[str] | None = Field(None, max_length=25)

    @field_validator("repositories")
    @classmethod
    def check_repos(cls, values):
        if values is None:
            return None
        result = {}
        for value in values:
            name = normalize_repo(value)
            result.setdefault(name.lower(), name)
        return list(result.values())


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


def event_info(conn, task, kind):
    event = kb._latest_event(conn, task.id, kind, task.current_run_id if kind == "claimed" else None)
    return kb._json_dict(event["payload"]) if event else {}


def is_reviewing(conn, task):
    return task.status == "running" and event_info(conn, task, "claimed").get("source_status") == "review"


def card(task):
    data = fields(
        task,
        "id",
        "title",
        "body",
        "priority",
        "assignee",
        "project_id",
        "status",
        "created_at",
        "completed_at",
        "workspace_kind",
        "current_run_id",
    )
    data["revision"] = hashlib.sha256(json.dumps(data).encode()).hexdigest()
    return data


def check_revision(conn, tid, revision):
    task = native._require_task(conn, tid)
    require(card(task)["revision"] == revision, "This issue changed in Hermes. Reopen it before saving.")
    require(
        task.status != "running" and not task.current_run_id and task.status != "archived",
        "This issue is archived or has an active worker. Changes are locked.",
    )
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
def workspace(board: str = "", include_archived: bool = False):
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
            "archived_count": conn.execute("SELECT count(*) FROM tasks WHERE status='archived'").fetchone()[
                0
            ],
            "labels": label_catalog(pc),
            "projects": [
                dict(
                    fields(p, "name", "id", "description", "color", "primary_path"),
                    repositories=repos_for(pc, p.id),
                )
                for p in projects.list_projects(pc)
            ],
            "agents": kb.list_profiles_on_disk(),
            "tasks": [
                dict(
                    card(t),
                    reviewing=is_reviewing(conn, t),
                    comments=counts.get(t.id, 0),
                    parents=parents.get(t.id, []),
                )
                for t in kb.list_tasks(conn, include_archived=include_archived)
            ],
        }


def save_project(payload: Project, pid: str = ""):
    attrs = payload.model_dump(exclude={"repositories"})
    with projects.connect_closing() as conn:
        if pid:
            require(projects.update_project(conn, pid, **attrs))
        else:
            pid = projects.create_project(conn, **attrs)
        if payload.repositories is not None:
            with projects.write_txn(conn):
                projects._upsert_meta_locked(conn, REPO_KEY + pid, json.dumps(payload.repositories))
    return {"id": pid}


@router.post("/projects")
def create_project(payload: Project):
    return save_project(payload)


@router.post("/projects/{pid}")
def edit_project(pid: str, payload: Project):
    project(pid)
    return save_project(payload, pid)


@router.get("/issues/{tid}")
def detail(tid: str, board: str):
    with board_db(board) as conn:
        t = native._require_task(conn, tid)
        return {
            **card(t),
            **fields(t, "result", "last_failure_error", "workspace_path", "created_by"),
            "implementer": event_info(conn, t, "review_requested").get("implementer"),
            "summary": kb.latest_summary(conn, tid),
            "comments": [
                fields(c, "id", "author", "body", "created_at") for c in kb.list_comments(conn, tid)
            ],
            "events": [
                dict(
                    fields(e, "id", "kind", "created_at"),
                    note=next(
                        (
                            str(e.payload[k])
                            for k in ("reason", "summary", "status", "assignee")
                            if isinstance(e.payload, dict) and e.payload.get(k)
                        ),
                        "",
                    ),
                )
                for e in kb.list_events(conn, tid)
            ],
            "parents": kb.parent_ids(conn, tid),
        }


@router.post("/issues")
def create_issue(payload: NewIssue, request: Request, board: str):
    validate_agent(payload.assignee)
    project(payload.project_id)
    with board_db(board) as conn:
        tid = kb.create_task(
            conn,
            title=payload.title,
            body=payload.body,
            priority=payload.priority,
            assignee=payload.assignee or None,
            project_id=payload.project_id,
            parents=list(dict.fromkeys(payload.parents)),
            triage=payload.status == "triage",
            board=board,
            created_by=native._dashboard_author(request),
        )
        return card(native._require_task(conn, tid))


@router.post("/issues/{tid}")
def edit_issue(tid: str, payload: Edit, board: str):
    # Hermes' separate edit/assign helpers each commit. Keep the revision check,
    # assignment and brief in one write transaction so a worker can't claim half an edit.
    with board_db(board) as conn:
        with kb.write_txn(conn):
            t = check_revision(conn, tid, payload.revision)
            changed = [
                k
                for k in ("title", "body", "priority", "assignee", "project_id")
                if (getattr(t, k) or "") != (getattr(payload, k) or "")
            ]
            if "project_id" in changed:
                dest = project(payload.project_id)
                # Folderless projects organize existing work without changing its
                # branch, repository or working directory.
                origin = project(t.project_id)
                require(
                    not (origin and origin.primary_path or dest and dest.primary_path),
                    "Changing repository workspaces requires creating a new issue.",
                )
            reassign = "assignee" in changed
            if reassign:
                validate_agent(payload.assignee)
                if t.status == "review" and payload.assignee:
                    require(
                        event_info(conn, t, "review_requested").get("implementer") != payload.assignee,
                        "Choose someone other than the implementer.",
                    )
                kb._append_event(
                    conn, tid, "assigned", {"from": t.assignee, "assignee": payload.assignee or None}
                )
            if "priority" in changed:
                kb._append_event(conn, tid, "reprioritized", {"priority": payload.priority})
            if changed:
                conn.execute(
                    """UPDATE tasks SET title=?, body=?, priority=?, assignee=?, project_id=?,
                    consecutive_failures=CASE WHEN ? THEN 0 ELSE consecutive_failures END,
                    last_failure_error=CASE WHEN ? THEN NULL ELSE last_failure_error END WHERE id=?""",
                    (
                        payload.title,
                        payload.body,
                        payload.priority,
                        payload.assignee or None,
                        payload.project_id or None,
                        reassign,
                        reassign,
                        tid,
                    ),
                )
                kb._append_event(conn, tid, "edited", {"fields": changed})
        if changed:
            kb.notify_task_updated(conn, tid, changed, board=board)
        if reassign and t.status == "review":
            outcome = start_review(conn, tid, board, payload.assignee)
            return dict(card(native._require_task(conn, tid)), dispatch=outcome)
        return card(native._require_task(conn, tid))


def start_review(conn, tid, board, reviewer):
    """Nudge ONLY this review, under the same lock, admission checks and CAS as Hermes."""
    if not reviewer:
        return "human"
    try:
        from gateway.kanban_watchers_common import _kanban_dispatch_allowed

        if (
            os.environ.get("HERMES_KANBAN_DISPATCH_IN_GATEWAY", "").strip().lower()
            in {"0", "off", "no", "false"}
            or not _kanban_dispatch_allowed()
            or not dispatch.review_dispatch_enabled()
            or dispatch._kanban_config().get("dispatch_in_gateway") is False
        ):
            return "paused"
        with connections._dispatch_tick_lock(kb.kanban_db_path(board=board)) as acquired:
            if not acquired:
                return "queued"
            row = conn.execute(
                """SELECT id,assignee FROM tasks WHERE id=? AND assignee=?
                AND status='review' AND claim_lock IS NULL AND current_run_id IS NULL""",
                (tid, reviewer),
            ).fetchone()
            if not row or not kb._parents_satisfied(conn, tid):
                return "queued"
            caps = dispatch.resolve_dispatch_caps()
            result = dispatch.DispatchResult()
            allowed, _ = dispatch._tick_spawn_budget(
                conn,
                result,
                max_spawn=caps["max_spawn"],
                max_in_progress=caps["max_in_progress"],
                board=board,
            )
            if not allowed:
                return "queued"
            running = conn.execute(
                "SELECT count(*) FROM tasks WHERE status='running' AND assignee=?", (reviewer,)
            ).fetchone()[0]
            started = dispatch._dispatch_lane_task(
                conn,
                row,
                reviewer,
                result,
                lane="review",
                dry_run=False,
                ttl_seconds=None,
                board=board,
                failure_limit=dispatch.DEFAULT_FAILURE_LIMIT,
                spawn_fn=None,
                per_profile_cap=caps["max_in_progress_per_profile"],
                per_profile_running={reviewer: running},
            )
            return "started" if started else "queued"
    except Exception:
        # Handoff is already durable. A retry here could duplicate a running review.
        logging.getLogger(__name__).exception("Immediate review unavailable for %s", tid)
        return "queued"


def handoff(conn, tid, board, reviewer, summary, *, run_id=None, metadata=None):
    """A blank reviewer explicitly means human. Hermes normally inherits the
    old assignee (or previous reviewer) when reviewer=None. Clear it inside
    the same transaction before the dispatcher can observe that state.
    The temporary trigger is scoped to this request's SQLite connection.
    """
    if not reviewer:
        conn.execute("""CREATE TEMP TRIGGER orbit_manual_review AFTER UPDATE OF status ON main.tasks
            WHEN NEW.status='review' AND OLD.status IN ('running','ready')
            BEGIN UPDATE tasks SET assignee=NULL WHERE id=NEW.id; END""")
    try:
        ok, reason = kb.request_review(
            conn,
            tid,
            summary=summary or None,
            reviewer=reviewer or None,
            expected_run_id=run_id,
            metadata=metadata,
            with_reason=True,
        )
    finally:
        if not reviewer:
            conn.execute("DROP TRIGGER temp.orbit_manual_review")
    if not ok:
        raise ValueError(reason or "Hermes declined the review handoff.")
    return start_review(conn, tid, board, reviewer)


def manual_review(conn, t, payload, board):
    reviewer = payload.reviewer
    validate_agent(reviewer)
    require(not reviewer or reviewer != t.assignee, "Choose someone other than the implementer.")
    note = kb.redact_review_value(payload.note.strip())
    # Operators may submit finished work directly from Backlog or Todo.
    # Compare the revision under lock in case a worker has already claimed it.
    # Never make it dispatchable as implementation work in between.
    with kb.write_txn(conn):
        check_revision(conn, t.id, payload.revision)
        require(
            t.status in ("triage", "ready") and kb._parents_satisfied(conn, t.id),
            "Finish the dependencies before requesting review.",
        )
        conn.execute("UPDATE tasks SET status='review', assignee=? WHERE id=?", (reviewer or None, t.id))
        rid = kb._end_or_synthesize_run(
            conn,
            t.id,
            outcome="review_requested",
            status="review",
            summary=note,
            synthesize=bool(note),
            profile=t.assignee,
        )
        kb._append_event(
            conn,
            t.id,
            "review_requested",
            {"summary": note[:400], "implementer": t.assignee, "reviewer": reviewer or None},
            run_id=rid,
        )
    return start_review(conn, t.id, board, reviewer)


@router.post("/issues/{tid}/move")
def move_issue(tid: str, payload: Move, board: str, request: Request):
    with board_db(board) as conn:
        t = check_revision(conn, tid, payload.revision)
        dest, note = payload.status, payload.note.strip()
        if dest == "done":
            require(note or t.status == "review", "Add a completion summary.")
            require(kb.complete_task(conn, tid, result=note or t.result, summary=note or None))
        elif dest == "review":
            outcome = manual_review(conn, t, payload, board)
            return dict(card(native._require_task(conn, tid)), dispatch=outcome)
        elif dest == "blocked":
            require(note, "Describe what is blocking this issue.")
            require(kb.block_task(conn, tid, reason=note, kind="needs_input"))
        elif dest == "ready" and t.status in ("blocked", "scheduled"):
            require(kb.unblock_task(conn, tid))
        elif dest == "ready" and t.status == "review":
            require(note, "Tell the implementer what needs to change.")
            with kb.write_txn(conn):
                check_revision(conn, tid, payload.revision)
                owner = event_info(conn, t, "review_requested").get("implementer")
                dest = kb._landing_status_after_parents(conn, tid) if owner else "triage"
                kb.add_comment(conn, tid, author=native._dashboard_author(request), body=note)
                conn.execute("UPDATE tasks SET status=?, assignee=? WHERE id=?", (dest, owner, tid))
                kb._append_event(
                    conn, tid, "review_reopened", {"status": dest, "implementer": owner, "reason": note[:400]}
                )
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
    with board_db(board) as conn, kb.write_txn(conn):
        require(native._require_task(conn, tid).status != "archived", "Archived issues are read-only.")
        kb.add_comment(conn, tid, author=native._dashboard_author(request), body=payload.body.strip())
    return {"ok": True}


@router.post("/issues/{tid}/links")
def link(tid: str, payload: Link, board: str):
    with board_db(board) as conn:
        require(native._require_task(conn, tid).status == "triage", "Move to Backlog to edit dependencies.")
        if payload.remove:
            require(kb.unlink_tasks(conn, payload.parent, tid))
        else:
            kb.link_tasks(conn, payload.parent, tid)
        return {"ok": True}
