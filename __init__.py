"""Orbit extends Hermes Kanban without replacing its worker lifecycle."""

import time
from contextlib import closing
from pathlib import Path

WEEK = 7 * 24 * 60 * 60


def archive_done(conn, now):
    """Archive only idle, completed rows. Done and archived both satisfy dependencies.

    The general-purpose archive command also reaps workspaces and recomputes
    readiness. A retention pass must never touch files or dispatch other work.
    """
    from hermes_cli import kanban_db as kb

    eligible = """status='done' AND completed_at > 0 AND completed_at < ?
        AND claim_lock IS NULL AND current_run_id IS NULL AND worker_pid IS NULL
        AND NOT EXISTS (SELECT 1 FROM task_runs r
                        WHERE r.task_id=tasks.id AND r.ended_at IS NULL)"""
    cutoff = now - WEEK
    if not conn.execute(f"SELECT 1 FROM tasks WHERE {eligible} LIMIT 1", (cutoff,)).fetchone():
        return 0
    with kb.write_txn(conn):
        ids = conn.execute(
            f"""UPDATE tasks SET status='archived'
                               WHERE {eligible} RETURNING id""",
            (cutoff,),
        ).fetchall()
        for row in ids:
            kb._append_event(conn, row[0], "archived", {"reason": "Done for over 7 days", "source": "orbit"})
    return len(ids)


def sweep(_run):
    from hermes_cli import kanban_db as kb
    from hermes_cli import kanban_db_connect

    total = 0
    now = int(time.time())
    for board in kb.list_boards():
        if board.get("archived") or not Path(board["db_path"]).is_file():
            continue
        with (
            kb.scoped_current_board(board["slug"]),
            closing(kanban_db_connect.connect(board=board["slug"])) as conn,
        ):
            total += archive_done(conn, now)
    return f"Archived {total} completed issues"


def register(ctx):
    from tools.registry import no_cache_check_fn

    ctx.register_tool(
        name="orbit_request_review",
        toolset="kanban",
        handler=request_review,
        check_fn=no_cache_check_fn(can_review),
        schema={
            "name": "orbit_request_review",
            "description": "Submit your verified Kanban work for review. Set reviewer to human for the user or another installed agent name to request immediate review. Stop working after handoff.",
            "parameters": {
                "type": "object",
                "additionalProperties": False,
                "properties": {
                    "task_id": {"type": "string", "description": "Omit for the current worker task."},
                    "board": {"type": "string"},
                    "summary": {"type": "string"},
                    "reviewer": {"type": "string", "description": "human or another installed profile name"},
                    "artifacts": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["reviewer", "summary"],
            },
        },
    )
    ctx.register_hook("post_tool_call", after_tool)
    ctx.register_skill("issues", Path(__file__).parent / "skills" / "issues" / "SKILL.md")
    ctx.register_idle_task("archive_done", sweep, interval_hours=1, min_idle_hours=0, first_run="immediate")


def can_review():
    from tools.kanban_tools import _check_kanban_mode

    return _check_kanban_mode()


def request_review(args, **kwargs):
    """Use Hermes' own worker identity, goal gate, redaction and artifact handling."""
    import os

    from tools import kanban_tools as kt

    from .dashboard.plugin_api import handoff, is_reviewing

    try:
        kt._check(kt._check_kanban_mode(), "Kanban is unavailable for this session.")
        tid = kt._worker_guard("kanban_request_review", args)
        reviewer = kt._require_text(args, "reviewer", "Choose human or an agent profile.").strip().lower()
        if reviewer == "human":
            reviewer = ""
        summary = kt._redact(kt._require_text(args, "summary", "Give the reviewer a verification summary."))
        artifacts = kt._coerce_str_list(args.get("artifacts"), "artifacts", "file paths", strip=True)
        metadata = kt._stamp_worker_session_metadata(
            tid, kt._merge_artifacts(None, artifacts) if artifacts else None
        )
        from hermes_cli import kanban_db as kb

        board = kb.get_current_board()
        if args.get("board"):
            slug = kb._normalize_board_slug(args["board"])
            kt._check(
                not os.environ.get("HERMES_KANBAN_TASK") or slug == board, "Worker cannot change boards."
            )
            kt._check(slug in {b["slug"] for b in kb.list_boards()}, "Unknown board.")
            board = slug
        with kb.scoped_current_board(board), kt._board(board) as (_, conn):
            task = kt._existing_task(kb, conn, tid)
            if task.status == "running":
                kt._check(
                    kt._worker_run_id(tid) is not None and kt._worker_run_id(tid) == task.current_run_id,
                    "Only the worker holding this run may submit it.",
                )
                kt._check(not is_reviewing(conn, task), "Review already active. Approve or request changes.")
            kt._check(not reviewer or reviewer in kb.list_profiles_on_disk(), "Unknown reviewer profile.")
            kt._check(not reviewer or reviewer != task.assignee, "A different agent must review the work.")
            kt._goal_gate("kanban_request_review", task, tid, summary)
            outcome = handoff(
                conn, tid, board, reviewer, summary, run_id=kt._worker_run_id(tid), metadata=metadata
            )
            return kt._ok_landed(kb, conn, tid, "review", reviewer=reviewer or "human", dispatch=outcome)
    except kt._Reject as exc:
        return exc.args[0]
    except (ValueError, RuntimeError) as exc:
        return kt.tool_error(str(exc))


def after_tool(tool_name, args, result, **kwargs):
    """Also accelerate named-agent handoffs from the built-in Kanban tool."""
    if tool_name != "kanban_request_review" or not args.get("reviewer"):
        return
    import json

    from hermes_cli import kanban_db as kb
    from tools import kanban_tools as kt

    from .dashboard.plugin_api import start_review

    try:
        value = json.loads(result) if isinstance(result, str) else result
    except ValueError:
        return
    if not isinstance(value, dict) or not value.get("ok") or value.get("status") != "review":
        return
    if not isinstance(args["reviewer"], str) or not value.get("task_id"):
        return
    board = args.get("board") or kb.get_current_board()
    with kb.scoped_current_board(board), kt._board(board) as (_, conn):
        start_review(conn, value["task_id"], board, args["reviewer"].strip().lower())
