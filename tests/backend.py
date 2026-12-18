import importlib.util
import os
import sys
import time
from pathlib import Path
from unittest.mock import patch

from fastapi import FastAPI
from fastapi.testclient import TestClient

from dashboard.plugin_api import dispatch, kb, native, router

# Every review test goes through the claim and cap code with an inert process launcher.
spawned = []
dispatch._default_spawn = lambda task, workspace, board: spawned.append((task.id, task.assignee, board))
dispatch._memory_pressure_level = lambda: "normal"
dispatch._profile_exists_fn = lambda: lambda name: name in kb.list_profiles_on_disk()
dispatch.review_dispatch_enabled = lambda: True
dispatch._kanban_config = lambda: {}
spec = importlib.util.spec_from_file_location("orbit_test", Path("__init__.py").resolve())
orbit = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = orbit
spec.loader.exec_module(orbit)

app = FastAPI()
app.include_router(router, prefix="/api/plugins/orbit-kanban")
test = TestClient(app, base_url="http://testserver/api/plugins/orbit-kanban/")


def post(url, code=200, **kwargs):
    r = test.post(url + "?board=default", json=kwargs)
    assert r.status_code == code, (r.status_code, r.text)
    return r.json()


def get(url):
    r = test.get(url + "?board=default")
    assert r.is_success, r.text
    return r.json()


def move(t, dest, code=200, **kwargs):
    return post("issues/" + t["id"] + "/move", code, revision=t["revision"], status=dest, **kwargs)


def new(title, **kwargs):
    return post("issues", title=title, **kwargs)


def proj(name, color):
    return post("projects", name=name, color=color)["id"]


assert not get("workspace")["tasks"]
if "--preview" in sys.argv:
    from preview import seed

    seed(new, proj, move, post)
    import uvicorn
    from fastapi.staticfiles import StaticFiles

    app.mount("/", StaticFiles(directory=".test", html=True))
    uvicorn.run(app, host="127.0.0.1", port=5389, log_level="warning")
else:
    pid = proj("Mobile", "#78afff")
    p = proj("Launch", "#ff6677")
    a = new("Test", project_id=pid, assignee="default")
    b = new("Next", parents=[a["id"]], status="ready")
    assert b["status"] == "todo" and a["status"] == "triage"
    assert a["project_id"] == pid and a["assignee"] == "default"
    url = "issues/" + a["id"]
    assert get(url)["title"] == "Test"
    post(url + "/comments", body="hello")
    assert get(url)["comments"][0]["body"] == "hello"
    edit = dict(title="Changed", revision=a["revision"], body="keep", priority=3, project_id=p)
    a = post(url, **edit)
    post(url, 409, **edit)
    assert a["project_id"] == p and not a["assignee"]
    a = move(a, "ready")
    assert a["status"] == "ready"
    a = move(a, "blocked", note="Waiting on files")
    assert a["status"] == "blocked"
    a = move(a, "ready")
    move(a, "done", 409)
    a = move(a, "review", note="Check")
    assert a["status"] == "review"
    a = move(a, "done", note="Good")
    assert a["status"] == "done"
    assert get("issues/" + b["id"])["status"] == "ready"
    c = new("Dependent")
    post("issues/" + c["id"] + "/links", parent=b["id"])
    assert move(c, "ready")["status"] == "todo"
    post("issues", 409, title="X", assignee="missing")
    assert test.get("workspace?board=missing").status_code == 404
    with native._board_conn("default") as (_, conn):
        kb.claim_task(conn, b["id"])
    running = get("issues/" + b["id"])
    assert running["status"] == "running"
    move(running, "done", 409, note="Should refuse")
    post("issues/" + b["id"], 409, title="No", revision=running["revision"])
    with native._board_conn("default") as (_, conn):
        path = os.environ["HERMES_HOME"]
        tid = kb.create_task(
            conn, title="Directory task", workspace_kind="dir", workspace_path=path, triage=True
        )
        url = "issues/" + tid
        original = get(url)
        updated = post(url, title=original["title"], revision=original["revision"], project_id=p)
        assert updated["project_id"] == p and get(url)["workspace_path"] == path
    # Linked repos are scoped per project, normalized and independent of the workspace.
    repos = ["One/A", "https://github.com/one/a.git", "git@github.com:two/docs.git"]
    meta = dict(name="First", color="#aabbcc")
    first = post("projects", **meta, repositories=repos)["id"]

    def links():
        return next(p["repositories"] for p in get("workspace")["projects"] if p["id"] == first)

    assert links() == ["One/A", "two/docs"]
    post("projects/" + first, **meta)
    assert links() == ["One/A", "two/docs"]
    post("projects/" + first, **meta, repositories=[])
    assert links() == []
    for bad in [
        "https://gitlab.com/one/two",
        "https://github.com:token@github.com/a/b",
        "../evil",
        "org/..",
        "org/a?secret=yes",
    ]:
        post("projects", 422, **meta, repositories=[bad])
    post("labels", name="Mobile", color="#112233")
    post("labels", name="mobile", color="#445566")
    assert get("workspace")["labels"]["Mobile"] == "#445566"
    post("labels", 422, name="a,b", color="#445566")
    now = int(time.time())
    edge = new("Seven days", status="ready")
    move(edge, "done", note="Complete")
    with native._board_conn("default") as (_, conn):
        for tid, age in [(a["id"], orbit.WEEK + 1), (edge["id"], orbit.WEEK)]:
            conn.execute("UPDATE tasks SET completed_at=? WHERE id=?", (now - age, tid))
        assert orbit.archive_done(conn, now) == 1
        assert orbit.archive_done(conn, now) == 0
    assert get(url)["status"] == "triage"
    assert get("issues/" + edge["id"])["status"] == "done"
    assert get("workspace")["archived_count"] == 1
    archived = get("issues/" + a["id"])
    assert archived["status"] == "archived" and archived["comments"]
    post("issues/" + a["id"] + "/comments", 409, body="no")
    assert any(t["id"] == a["id"] for t in test.get("workspace?include_archived=true").json()["tasks"])
    assert not spawned
    human = move(new("Human", assignee="default", status="ready"), "review", note="Please verify")
    assert human["assignee"] is None and human["dispatch"] == "human"
    human = move(human, "ready", note="Update the docs")
    assert (
        human["assignee"] == "default"
        and get("issues/" + human["id"])["comments"][-1]["body"] == "Update the docs"
    )
    reviewer = Path(os.environ["HERMES_HOME"]) / "profiles" / "reviewer"
    reviewer.mkdir(parents=True, exist_ok=True)
    (reviewer / "config.yaml").write_text("{}")
    with patch.object(
        dispatch,
        "resolve_dispatch_caps",
        return_value=dict(max_spawn=0, max_in_progress=None, max_in_progress_per_profile=None),
    ):
        hand = move(new("Retry", assignee="default", status="ready"), "review", reviewer="reviewer")
        assert hand["dispatch"] == "queued" and not spawned
    task = move(new("Check this", assignee="default"), "review", reviewer="reviewer")
    assert task["dispatch"] == "started" and spawned == [(task["id"], "reviewer", "default")], (task, spawned)
    assert next(t["reviewing"] for t in get("workspace")["tasks"] if t["id"] == task["id"])
    import json

    from tools import kanban_tools as kt

    with patch.object(kt, "_check_kanban_mode", return_value=True):

        def agent(tid, who):
            return json.loads(orbit.request_review({"task_id": tid, "summary": "Verified", "reviewer": who}))

        job = new("Agent to human", assignee="default", status="ready")
        answer = agent(job["id"], "human")
        assert answer["dispatch"] == "human" and not get("issues/" + job["id"])["assignee"], answer
        job = new("Agent to agent", assignee="default", status="ready")
        assert agent(job["id"], "reviewer")["dispatch"] == "started"
        assert spawned[-1][0] == job["id"] and len(spawned) == 2
        orbit.after_tool(
            "kanban_request_review",
            {"reviewer": "reviewer"},
            {"ok": True, "status": "review", "task_id": hand["id"]},
        )
        assert len(spawned) == 3 and spawned[-1][0] == hand["id"]
        assert not agent(job["id"], "default").get("ok")
    print("Hermes integration passed")
