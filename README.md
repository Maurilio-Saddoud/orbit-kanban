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

### Projects and repositories

Use **Create project** or the plus beside Projects. Add GitHub links as `owner/repo`, HTTPS URLs or GitHub SSH clone addresses. Orbit normalizes and deduplicates the links. You can link several repositories per project, open them from a project or issue, and unlink them through **Edit project**.

Links are references. They do not clone code, change a worker's directory, grant access to a private repository or sync GitHub issues. A project with a native Hermes primary path retains its normal worktree behavior. The project and ticket views show the current links. Creating or saving an issue in Orbit also includes the repository names in the worker brief. Previously saved briefs keep their snapshot until edited.

### Board and labels

Press **C** to create an issue. Give the agent an outcome, constraints and acceptance criteria. The **Labels** menu accepts multiple selections. Type to filter, use the arrow keys and Enter to select, or create a new label with a color. The palette button beside a label changes its color across the workspace. Label creation and color edits save immediately. Save the issue to apply its selected labels.

| Column | What happens |
| --- | --- |
| Backlog | Native triage for planning. Existing Hermes auto-decomposition settings still apply. |
| Todo | Ready work can dispatch. Waiting, scheduled and blocked cards show why they are on hold. |
| In Progress | Hermes has claimed the implementation. |
| Review | A human or agent has been asked to review. Active reviewer runs stay here. |
| Done | Completed work. The archive toggle also includes historical cards with an Archived badge. |

Press **/** to search. Board and List share filters and ordering. **Due soon** includes overdue open issues and the next seven days. Deadlines use the display device’s calendar and do not schedule runs or reminders.

### Review handoffs

Use **Request review** on a saved Backlog or Todo issue, or drag it to Review. Choose **Me** to leave it for a human. The shared **My reviews** view shows all human reviews on this board. Reviewers can approve or send feedback back to the implementer. Without a known implementer, feedback returns the issue to Backlog.

To use agent handoffs, install and enable Orbit in the profiles submitting work and enable the Kanban toolset. An agent can call `orbit_request_review` with a summary and either `human` or an installed reviewer profile. A successful named handoff through the built-in `kanban_request_review` tool also triggers the immediate review attempt. The plugin's post-tool hook ignores other calls. Agent reviews use Hermes's review claim and worker launcher for the single requested ticket. No other queue items are started by this action. Dispatch settings, emergency pause, profile restrictions, capacity and claim guards still apply. Check the actual status before assuming that work started.

### Automatic archiving

Hermes schedules the `archive_done` maintenance task hourly, starting at its first maintenance poll. It archives Done tickets on active boards only after more than seven full days since completion. Missing completion times and active claims or runs are skipped. The archive is shared with Hermes Kanban. History, links, attachments and workspaces stay in place. **Show archived** and **Hide archived** change visibility only. Archived tickets are read-only in Orbit. With the gateway offline, archiving resumes on the next eligible maintenance poll. Inspect scheduling with `hermes plugins idle-tasks orbit-kanban`.

The editor separates the brief, checklist, latest result, comments and activity. Save property changes before moving a ticket. Comments and dependency edits on existing issues are immediate. Running issues are locked for editing, but can receive comments. If another person or agent changes the ticket, copy any unsaved edits and reopen it.

## How the data works

- Board grouping preserves the native kanban states. Moving a completed issue back to Backlog can invalidate dependent work.
- Assignees are Hermes profiles available on the host. New issues use priority 0–4 by default. Custom integer priorities already on the board are retained and selectable.
- Project links and label colors live in namespaced project metadata in Hermes projects.db. Dates, labels and checklist items are plain Markdown at the end of the native task body inside Orbit markers. Agents can read them with kanban_show. Keep this section intact when editing from another client.
- The bundled agent skill is `orbit-kanban:issues`. The new review tool is scoped to Kanban-enabled sessions and task ownership.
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
