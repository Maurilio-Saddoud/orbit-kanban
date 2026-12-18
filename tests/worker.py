"""Execute claims against the actual Hermes plugin loader with networking blocked."""

import json
import os
from pathlib import Path
from unittest.mock import patch

from hermes_cli.plugin_dev import _doctor_runtime

with _doctor_runtime(Path.cwd()) as loaded:
    from hermes_cli import kanban_db as kb
    from hermes_cli import kanban_db_connect as con
    from hermes_cli import kanban_db_dispatch as dispatch
    from hermes_cli.plugins_idle_tasks import registered_idle_tasks
    from tools.registry import registry
    from tools.toolsets import resolve_toolset

    assert "orbit-kanban:archive_done" in registered_idle_tasks(loaded.manager)
    assert "orbit_request_review" in resolve_toolset("kanban")
    reviewer = Path(os.environ["HERMES_HOME"]) / "profiles" / "reviewer"
    reviewer.mkdir(parents=True)
    (reviewer / "config.yaml").write_text("{}")
    tool = registry.get_entry("orbit_request_review")
    with (
        con.connect_closing(board="default") as conn,
        patch.object(dispatch, "_default_spawn", return_value=None) as launch,
    ):
        for reviewer in ("human", "reviewer"):
            tid = kb.create_task(conn, title="Check the layout", assignee="default")
            task = kb.claim_task(conn, tid)
            args = {"summary": "Verified the layout", "reviewer": reviewer}
            with patch.dict(
                os.environ,
                {
                    "HERMES_KANBAN_TASK": tid,
                    "HERMES_KANBAN_RUN_ID": str(task.current_run_id),
                    "HERMES_KANBAN_DB": str(kb.kanban_db_path()),
                    "HERMES_KANBAN_BOARD": "default",
                },
            ):
                assert tool.check_fn()
                assert not json.loads(tool.handler({**args, "task_id": "t_unrelated"})).get("ok")
                assert not json.loads(tool.handler({**args, "reviewer": "default"})).get("ok")
                result = json.loads(tool.handler(args))
                assert result["ok"], result
                assert not json.loads(tool.handler(args)).get("ok")
            updated = kb.get_task(conn, tid)
            if reviewer == "human":
                assert updated.status == "review" and not updated.assignee
                assert not launch.called
            else:
                assert updated.status == "running" and updated.assignee == reviewer
                assert task.current_run_id != updated.current_run_id
                assert launch.call_count == 1
                assert "sdlc-review" in launch.call_args.args[0].skills
                success, assignee = kb.request_changes(
                    conn, tid, reason="Show the small screen", expected_run_id=updated.current_run_id
                )
                assert success and assignee == "default"
print("Worker handoffs and reviewer routing passed")
