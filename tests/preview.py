import os
from datetime import date, timedelta
from pathlib import Path

from dashboard.plugin_api import kb, native


def seed(new, proj, move, post):
    home = Path(os.environ["HERMES_HOME"])
    for name in ["atlas", "scout", "nova"]:
        path = home / "profiles" / name
        path.mkdir(parents=True)
        (path / "config.yaml").write_text("{}")
    a = proj("Mobile app", "#a290ff")
    b = proj("Launch", "#63b6ff")
    c = proj("Platform", "#56caae")

    def issue(title, p, agent, status, pri, labels, due=0):
        body = "Review the current flow and propose a change that keeps existing behavior intact. Include before and after screenshots."
        body += (
            "\n\n<!-- orbit:v1 -->\nDue: "
            + (date.today() + timedelta(days=due)).isoformat()
            + "\nLabels: "
            + labels
            + "\nAcceptance criteria:\n- [x] Document the existing behavior\n- [ ] Verify the mobile layout\n<!-- /orbit -->"
        )
        t = new(
            title,
            project_id=p,
            assignee=agent,
            status="triage" if status == "triage" else "ready",
            priority=pri,
            body=body,
        )
        if status == "running":
            with native._board_conn("default") as (_, conn):
                kb.claim_task(conn, t["id"])
        elif status in ("review", "done"):
            move(t, status, note="Verified in the simulator.")
        return t

    issue("Refine the sign-up experience", a, "nova", "triage", 3, "Design, Mobile", 2)
    issue("Draft the launch announcement", b, "scout", "triage", 2, "Content", 5)
    new("Explore offline support", project_id=a)
    t = issue("Fix expired invite links", c, "atlas", "ready", 4, "Bug", -1)
    post("issues/" + t["id"] + "/comments", body="Check the password reset flow too.")
    issue("Write the beta onboarding guide", b, "scout", "ready", 2, "Docs", 4)
    issue("Build the account settings view", a, "nova", "running", 3, "Feature", 1)
    issue("Audit API response times", c, "atlas", "running", 1, "Performance", 4)
    issue("Refresh pricing page copy", b, "scout", "review", 2, "Content", 2)
    issue("Set up release builds", c, "atlas", "done", 2, "Infrastructure", -1)
    old = issue("Old release notes", a, "nova", "done", 1, "Docs", -12)
    import time

    with native._board_conn("default") as (_, conn):
        conn.execute("UPDATE tasks SET completed_at=? WHERE id=?", (int(time.time()) - 8 * 86400, old["id"]))
    from __main__ import orbit

    orbit.sweep(None)
    issue("Update app icons", a, "nova", "done", 1, "Design", -2)
