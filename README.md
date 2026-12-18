# Orbit for Hermes

Orbit is a custom board and issue editor for Hermes Desktop and Dashboard. It reads the connected host’s Hermes Kanban boards. The original Kanban view, CLI and agent tools share the same tasks, comments, results and dependencies. There is no Linear account or synchronization.

## Install

Tested with Hermes 1.0.6. Orbit includes the compiled desktop and web interfaces. Users do not need Node.js.

In **Hermes Market → Plugins → Install from Git**, enter `https://github.com/Maurilio-Saddoud/orbit-kanban.git`. Review the package, leave the commit field blank for tracked updates, and install for the agent that hosts your board. Enable Orbit in the Installed tab.

For a terminal installation, run the following on each host that should track updates.

```sh
hermes plugins install https://github.com/Maurilio-Saddoud/orbit-kanban.git --enable
```

On a remote setup, the board API runs on the remote host and the desktop UI loads from the computer running Hermes Desktop. Keep a tracked install on the desktop computer too. After updating, rescan installed plugins or reopen Hermes Desktop to pick up a changed desktop bundle. Keep the built-in Kanban tools enabled.

## Using Orbit

Open **Orbit** from the Desktop rail or search for **Open Orbit** with ⌘K. Orbit follows the active Hermes theme, including light, dark and system appearance, and updates open tickets as the theme changes. The bottom-left selector changes the board displayed in Orbit. The sidebar groups projects, deadlines and agent assignments. With a narrow window, open it using the top-left sidebar icon.

1. Choose **Create project** or the plus next to Projects. Give it a name, color and description. A new project has no repository attached. Open a project and use the pencil to edit it.
2. Press **C** for an issue. Write the expected outcome, inputs, constraints and deliverable in the agent brief. Enter acceptance criteria one per line. Choose an agent, priority, project, due date and comma-separated labels. Use **Depends on** to add prerequisites.
3. Save in **Backlog** to plan without dispatching. Move the card to **Ready** by dragging or using the ticket status control. Hermes may start assigned work immediately. Issues with incomplete prerequisites enter **Waiting** until Hermes releases them. **In progress** reflects actual worker claims.
4. Use **In review** for handoff, **Blocked** for missing input and **Done** for completion evidence. Moving a completed issue back to Backlog can invalidate dependent work. Repository changes require a new issue. Grouping work in a folderless project preserves the current working directory.
5. Press **/** to search and use Board or List to change the view. **Due soon** includes overdue open issues and the next seven days. Dates use the display device’s calendar. Deadlines are for planning and do not schedule runs or send reminders.

The editor separates the brief, checklist, latest result, comments and activity. Save property changes before moving a ticket. Comments and dependency edits on existing issues are immediate. Running issues are locked for editing, but can receive comments. If another person or agent changes the ticket, copy any unsaved edits and reopen it.

## How the data works

- Backlog maps to native triage. Waiting maps to todo. The built-in board controls worker dispatch, scheduling and review behavior.
- Assignees are Hermes profiles available on the host. New issues use priority 0–4 by default. Custom integer priorities already on the board are retained and selectable.
- Projects use Hermes projects.db. Dates, labels and checklist items are plain Markdown at the end of the native task body inside Orbit markers. Agents can read them with kanban_show. Keep this section intact when editing from another client.
- The optional agent skill is orbit-kanban:issues. Orbit uses the existing Kanban tools. It adds no new privileged tools, background jobs, or external accounts.
- The board refreshes every 12 seconds while visible. Use the original Kanban for advanced worker administration.

## Updates

Hermes checks tracked Git installs against the default branch. The default check interval is 24 hours. Check the Auto-update switch for each host and profile. Hermes may require review for changes to permissions, dependencies or plugin features. Pinning a commit disables automatic upgrades for that install.

```sh
hermes plugins check-updates
hermes plugins update orbit-kanban
```

Use the second command on each host for an immediate update. Refresh open dashboard tabs after updating. A new session may be needed for agent-side changes. See the [Hermes plugin guide](https://github.com/NousResearch/hermes-agent/blob/main/website/docs/user-guide/features/plugins.md#update-checks-and-provenance).

## Contributing and releasing

Start a branch from main. Use Node 22 and a compatible Hermes checkout with its Python environment. Set `HERMES_SRC` and `HERMES_PYTHON` if Hermes is installed outside its default location.

```sh
npm ci
npm run build
npm test
```

For browser tests, install Playwright Chromium, run `node build.cjs --preview` and start `bash tests/run.sh --preview`. In a second terminal run `node tests/theme.cjs` and `node tests/ui.cjs`. Set `CHROME_BIN` to use an existing Chromium executable. Stop the preview with Ctrl+C. The test board uses a temporary Hermes home.

Before merging, keep the versions in package.json, package-lock.json, plugin.yaml and dashboard/manifest.json aligned. Commit both generated bundles. Run `npm run check` with the changes staged. GitHub checks each pull request for stale bundles, version mismatches, model regressions and Python syntax errors. Run the integration tests with Hermes locally because the API adapter uses internal Hermes helpers.

The default branch is the release channel. Merge tested changes, then tag the release with its version for rollback. A Git tag alone does not control which commit Hermes fetches.

Lucide icon license notices are bundled with each interface.
