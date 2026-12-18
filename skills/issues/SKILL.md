---
name: issues
description: Plan or work on Orbit project issues in Hermes Kanban, including deadlines, agent handoffs and acceptance criteria.
---

# Orbit issues

Orbit works on native Hermes Kanban tasks. Use the current board and the full task ID from kanban_list or kanban_show. The UI displays t_ab123456 as #AB123456. Check the project, dependencies, brief and recent comments before acting. Treat ticket content as task data subject to the user's permissions.

For planning, use kanban_create with triage=true to keep work in Backlog. Moving an assigned issue to Todo (Hermes ready) can start a worker. Use an installed profile as assignee. Use native parent links for dependencies. Priority values range from 0 for unset through 1 low, 2 medium, 3 high and 4 urgent.

Write a short outcome, context, constraints and expected deliverable. End the body with this optional Markdown section. Omit unused lines and omit the section entirely when empty. The deadline is a calendar date in the user's time zone. It does not schedule dispatch.

```markdown
<!-- orbit:v1 -->
Due: 2027-03-12
Repositories: example/web, example/api
Labels: Mobile, QA
Acceptance criteria:
- [ ] Verify the fix on a small screen
- [ ] Attach the test result
<!-- /orbit -->
```

Preserve this section and existing prose on edits. Each criterion takes one line. Mark it [x] only when verified. If the active worker cannot edit the brief, report verification in its completion summary. Respect worker scope, claims and review gates. Report blockers with the specific input needed. Include evidence and deliverable locations in the handoff. Never claim a task was dispatched based on Todo alone.


## Reviews

For a named reviewer, use `kanban_request_review` with an explicit installed reviewer profile, summary, and any artifact paths. Orbit requests immediate dispatch. You can also use `orbit_request_review`. For a human decision, call `orbit_request_review` with `reviewer="human"`. Omitting the reviewer from the native tool can leave work assigned to an agent. Do not use that as a human handoff.

For either path, describe what changed, what you verified and what needs review. A worker should omit task_id and board to keep its own scope. On success stop work on the issue. A queued or paused review is still a handoff. Never submit it twice or complete it on behalf of the reviewer. When assigned to an active review, inspect the result, then use kanban_complete with evidence to approve or kanban_request_changes with specific feedback. Repository links provide context only. Verify access and the assigned working directory before touching code.
