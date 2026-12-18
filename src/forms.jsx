import React, { useEffect, useRef, useState } from "react";
import {
  CircleCheck,
  Box,
  UserRound,
  CalendarDays,
  Tag,
  Plus,
  X,
  GitBranch,
  Send,
  Copy,
  FileText,
  Activity,
  MessageSquare,
} from "lucide-react";
import {
  Avatar,
  Priority,
  Status,
  Modal,
  ColorPicker,
  ErrorLine,
  AgentOptions,
  IconButton,
} from "./ui.jsx";
import { states, priorityOptions, colors, shortId, transitions, pack } from "./model.mjs";

function useAction() {
  const [busy, setBusy] = useState(false),
    [error, fail] = useState("");
  const run = async (fn) => {
    if (busy) return;
    setBusy(true);
    fail("");
    try {
      await fn();
    } catch (e) {
      fail(e.message || String(e));
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run };
}
function Footer({ error, busy, close, action, disabled = false, children }) {
  return (
    <>
      <ErrorLine error={error} />
      <div className="ob-footer">
        {children}
        <span className="ob-grow" />
        <button type="button" disabled={busy} onClick={close}>
          Cancel
        </button>
        <button type="submit" className="ob-primary" disabled={busy || disabled}>
          {busy ? "Saving…" : action}
        </button>
      </div>
    </>
  );
}
export function Project({ project, api, close, finish, go }) {
  const [name, rename] = useState(project?.name || ""),
    [description, describe] = useState(project?.description || "");
  const [color, choose] = useState(
    /^#[a-f0-9]{6}$/i.test(project?.color) ? project.color : colors[0],
  );
  const action = useAction();
  return (
    <Modal label={project ? "Edit project" : "New project"} close={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          action.run(async () => {
            const result = await api("/projects" + (project ? "/" + project.id : ""), {
              name,
              description,
              color,
            });
            go(result.id);
            finish();
          });
        }}
      >
        <div className="ob-content">
          <input
            className="ob-big"
            required
            data-focus
            aria-label="Project name"
            placeholder="Project name"
            value={name}
            onChange={(e) => rename(e.target.value)}
          />
          <textarea
            rows={3}
            placeholder="What is this project for?"
            aria-label="Project description"
            value={description}
            onChange={(e) => describe(e.target.value)}
          />
          <ColorPicker color={color} colors={colors} select={choose} />
        </div>
        <Footer
          {...action}
          close={close}
          disabled={!name.trim()}
          action={project ? "Save changes" : "Create project"}
        />
      </form>
    </Modal>
  );
}
export function Move({ task, status, api, data, close, finish }) {
  const [note, write] = useState(""),
    [reviewer, assign] = useState("");
  const action = useAction();
  const required = status === "blocked" || (status === "done" && task.status !== "review");
  const hint = {
    ready: "Hermes can dispatch this issue as soon as its dependencies are complete.",
    review: "Hermes may dispatch the assigned reviewer automatically.",
    triage:
      task.status === "done"
        ? "Reopening may invalidate dependent work and stop its workers."
        : "Work stays paused until it is ready.",
    done: "Completing this issue can release dependent work.",
    blocked: "Work pauses until the issue is unblocked.",
  }[status];
  const label = {
    ready: "Move to Ready",
    review: "Request review",
    blocked: "Block issue",
    done: "Mark as done",
    triage: "Move to Backlog",
  }[status];
  return (
    <Modal label={label} close={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          action.run(async () => {
            await api("/issues/" + task.id + "/move", {
              revision: task.revision,
              status,
              note,
              reviewer,
            });
            finish();
          });
        }}
      >
        <div className="ob-content">
          <h2>{task.title}</h2>
          <p>{hint}</p>
          {status === "review" && (
            <select aria-label="Reviewer" value={reviewer} onChange={(e) => assign(e.target.value)}>
              <option value="">Keep current assignee</option>
              {data.agents.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          )}
          {["done", "review", "blocked"].includes(status) && (
            <textarea
              data-focus
              rows={4}
              required={required}
              aria-label="Handoff note"
              placeholder={
                status === "blocked"
                  ? "What is blocking this issue?"
                  : status === "review"
                    ? "What should the reviewer check?"
                    : "Summarize the result and evidence…"
              }
              value={note}
              onChange={(e) => write(e.target.value)}
            />
          )}
        </div>
        <Footer {...action} action={label} close={close} disabled={required && !note.trim()} />
      </form>
    </Modal>
  );
}

function time(epoch) {
  return new Date(epoch * 1000).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
function Thread({ detail, api, refresh, load }) {
  const [limit, expand] = useState(5);
  const [tab, select] = useState("Comments"),
    [message, write] = useState("");
  const { busy, error, run } = useAction();
  const send = () =>
    run(async () => {
      await api("/issues/" + detail.id + "/comments", { body: message });
      write("");
      load();
      refresh();
    });
  return (
    <section className="ob-thread">
      <div className="ob-tabs">
        <button type="button" aria-pressed={tab === "Comments"} onClick={() => select("Comments")}>
          <MessageSquare size={14} />
          Comments {detail.comments.length || ""}
        </button>
        <button type="button" aria-pressed={tab === "Activity"} onClick={() => select("Activity")}>
          <Activity size={14} />
          Activity
        </button>
      </div>
      {tab === "Comments" ? (
        <>
          {detail.comments.length > limit && (
            <button type="button" className="ob-accent" onClick={() => expand(limit + 20)}>
              Show earlier comments ({detail.comments.length - limit})
            </button>
          )}
          {detail.comments.slice(-limit).map((c) => (
            <div key={c.id} className="ob-comment">
              <div>
                <Avatar name={c.author} />
                <b>{c.author}</b>
                <small>{time(c.created_at)}</small>
              </div>
              <p>{c.body}</p>
            </div>
          ))}
          <div className="ob-compose">
            <textarea
              rows={2}
              placeholder="Leave a comment for the agent…"
              aria-label="Comment"
              value={message}
              onChange={(e) => write(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && message.trim()) {
                  e.preventDefault();
                  e.stopPropagation();
                  send();
                }
              }}
            />
            <button
              type="button"
              aria-label="Send comment"
              onClick={send}
              disabled={busy || !message.trim()}
            >
              <Send size={15} />
            </button>
          </div>
          <ErrorLine error={error} />
        </>
      ) : (
        detail.events
          .slice(-100)
          .reverse()
          .map((event) => (
            <div className="ob-event" key={event.id}>
              <small>{time(event.created_at)}</small>
              <span>
                {event.kind.replaceAll("_", " ")} {event.note && " · " + event.note}
              </span>
            </div>
          ))
      )}
    </section>
  );
}
function Prop({ name, icon, children }) {
  return (
    <label className="ob-prop">
      <span>
        {icon}
        {name}
      </span>
      {React.cloneElement(children, { "aria-label": name })}
    </label>
  );
}
function CheckList({ items, change, locked }) {
  const [draft, set] = useState("");
  const add = () => {
    if (draft.trim()) {
      change([...items, { text: draft.trim(), done: false }]);
      set("");
    }
  };
  return (
    <div className="ob-checks">
      <h3>
        <CircleCheck size={15} />
        Acceptance criteria{" "}
        {items.length > 0 && (
          <small>
            {items.filter((i) => i.done).length}/{items.length}
          </small>
        )}
      </h3>
      {items.map((item, i) => (
        <div key={i} className={item.done ? "ob-checked" : ""}>
          <input
            type="checkbox"
            aria-label={"Complete " + item.text}
            disabled={locked}
            checked={item.done}
            onChange={() => change(items.map((c, j) => (j === i ? { ...c, done: !c.done } : c)))}
          />
          <input
            aria-label={"Criterion " + (i + 1)}
            readOnly={locked}
            value={item.text}
            onChange={(e) =>
              change(items.map((c, j) => (j === i ? { ...c, text: e.target.value } : c)))
            }
          />
          {!locked && (
            <IconButton
              label="Remove criterion"
              icon={X}
              onClick={() => change(items.filter((_, j) => i !== j))}
            />
          )}
        </div>
      ))}
      {!locked ? (
        <div className="ob-new-check">
          <Plus size={15} />
          <input
            placeholder="Add a criterion"
            aria-label="Add a criterion"
            value={draft}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
            onBlur={add}
          />
        </div>
      ) : (
        !items.length && <p>No criteria specified.</p>
      )}
    </div>
  );
}

export function Issue({ init, api, refresh, move, finish, close, data }) {
  const id = init.id,
    path = "/issues/" + id,
    locked = init.status === "running" || Boolean(init.current_run_id);
  const [draft, edit] = useState(() => ({
    title: "",
    brief: "",
    checks: [],
    due: "",
    labels: "",
    parents: [],
    ...init,
    priority: init.priority ?? 0,
    project_id: init.project_id || "",
    assignee: init.assignee || "",
  }));
  const [detail, details] = useState(null),
    [readError, readFail] = useState(""),
    [copy, copied] = useState(""),
    [discard, confirm] = useState(false);
  const action = useAction(),
    sequence = useRef(0);
  const load = async () => {
    const n = ++sequence.current;
    try {
      const t = await api(path);
      if (n === sequence.current) {
        details(t);
        readFail("");
      }
    } catch (e) {
      if (n === sequence.current) readFail(e.message || String(e));
    }
  };
  useEffect(() => {
    if (!id) return;
    load();
    const timer = setInterval(load, 12000);
    return () => {
      sequence.current++;
      clearInterval(timer);
    };
  }, []);
  const change = (key, v) => {
    edit((d) => ({ ...d, [key]: v }));
    confirm(false);
  };
  const field = (k) => ({ value: draft[k], onChange: (e) => change(k, e.target.value) });
  const changed = id
    ? ["title", "brief", "due", "labels", "assignee", "priority", "project_id"].some(
        (k) => (init[k] ?? "") !== draft[k],
      ) || JSON.stringify(init.checks) !== JSON.stringify(draft.checks)
    : Boolean(draft.title || draft.brief || draft.checks.length || draft.due || draft.labels);
  const stale = detail && detail.revision !== init.revision;
  const cancel = () => {
    if (action.busy) return;
    if (changed && !discard) confirm(true);
    else close();
  };
  const project = data.projects.find((p) => p.id === draft.project_id);
  const parents = detail?.parents ?? draft.parents;
  const connect = (parent, remove = false) => {
    if (!id) {
      change("parents", remove ? parents.filter((p) => p !== parent) : [...parents, parent]);
      return;
    }
    action.run(async () => {
      await api(path + "/links", { parent, remove });
      await load();
      refresh();
    });
  };
  const body = pack(draft);
  const save = (e) => {
    e.preventDefault();
    if (locked || stale || !draft.title.trim()) return;
    action.run(async () => {
      const { title, priority, assignee, project_id, status } = draft;
      await api(id ? path : "/issues", {
        title,
        priority,
        assignee,
        project_id,
        body,
        ...(id ? { revision: init.revision } : { status, parents }),
      });
      finish();
    });
  };
  const handoff = async () => {
    try {
      const dep = parents.map(
        (pid) => pid + " " + (data.tasks.find((t) => t.id === pid)?.title || ""),
      );
      const text = [
        draft.title,
        id,
        project?.name,
        body.replace(/<!-- \/?orbit:v1 -->|<!-- \/orbit -->/g, "").trim(),
        dep.length ? "Depends on " + dep.join(", ") : "",
        detail?.result || detail?.summary,
      ]
        .filter(Boolean)
        .join("\n\n");
      await navigator.clipboard.writeText(text);
      copied("Copied");
    } catch {
      copied("Clipboard unavailable");
    }
    setTimeout(() => copied(""), 2000);
  };
  return (
    <Modal label={id ? shortId(id) : "New issue"} wide close={cancel}>
      <form
        onSubmit={save}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.defaultPrevented) {
            e.preventDefault();
            e.currentTarget.requestSubmit();
          }
        }}
      >
        <div className="ob-issue">
          <div className="ob-body">
            <textarea
              data-focus={!id || undefined}
              rows={1}
              required
              className="ob-big"
              placeholder="Issue title"
              aria-label="Issue title"
              readOnly={locked}
              {...field("title")}
            />
            <h3>
              <FileText size={15} />
              Agent brief
              <span className="ob-grow" />
              <button type="button" onClick={handoff}>
                <Copy size={13} />
                {copy || "Copy brief"}
              </button>
            </h3>
            <textarea
              className="ob-brief"
              rows={5}
              readOnly={locked}
              aria-label="Agent brief"
              placeholder="Describe the outcome, relevant files or links, and constraints for the agent…"
              {...field("brief")}
            />
            <CheckList items={draft.checks} change={(v) => change("checks", v)} locked={locked} />
            {detail && (detail.result || detail.summary || detail.last_failure_error) && (
              <div className="ob-result">
                <h3>
                  {detail.result ? "Result" : detail.summary ? "Latest update" : "Last error"}
                </h3>
                <p>{detail.result || detail.summary || detail.last_failure_error}</p>
              </div>
            )}
            {detail && <Thread detail={detail} api={api} refresh={refresh} load={load} />}
            <ErrorLine error={readError} />
          </div>
          <div className="ob-props">
            <h3>Properties</h3>
            <Prop name="Status" icon={<Status status={draft.status} />}>
              <select
                disabled={locked || Boolean(id && (changed || stale))}
                value={draft.status}
                onChange={(e) =>
                  id ? move(init, e.target.value) : change("status", e.target.value)
                }
              >
                {(id
                  ? [init.status, ...(transitions[init.status] || [])]
                  : ["triage", "ready"]
                ).map((s) => (
                  <option key={s} value={s}>
                    {states[s]}
                  </option>
                ))}
              </select>
            </Prop>
            <Prop name="Assignee" icon={<UserRound />}>
              <select disabled={locked} {...field("assignee")}>
                <AgentOptions agents={data.agents} current={draft.assignee} />
              </select>
            </Prop>
            <Prop name="Priority" icon={<Priority value={draft.priority} />}>
              <select
                disabled={locked}
                value={draft.priority}
                onChange={(e) => change("priority", Number(e.target.value))}
              >
                {priorityOptions([...data.tasks, draft]).map(([i, p]) => (
                  <option key={p} value={i}>
                    {p}
                  </option>
                ))}
              </select>
            </Prop>
            <Prop name="Project" icon={<Box />}>
              <select
                disabled={
                  locked ||
                  Boolean(
                    id &&
                    init.project_id &&
                    data.projects.find((p) => p.id === init.project_id)?.primary_path,
                  )
                }
                {...field("project_id")}
              >
                <option value="">No project</option>
                {draft.project_id && !project && (
                  <option value={draft.project_id}>{draft.project_id}</option>
                )}
                {data.projects.map((p) => (
                  <option
                    key={p.id}
                    disabled={Boolean(id && p.primary_path && p.id !== init.project_id)}
                    value={p.id}
                  >
                    {p.name}
                  </option>
                ))}
              </select>
            </Prop>
            <Prop name="Due date" icon={<CalendarDays />}>
              <input type="date" disabled={locked} {...field("due")} />
            </Prop>
            <Prop name="Labels" icon={<Tag />}>
              <input
                readOnly={locked}
                placeholder="Add labels…"
                title="Separate labels with commas"
                {...field("labels")}
              />
            </Prop>
            {locked ? (
              <p>Agent working. Leave a comment while the brief is locked.</p>
            ) : changed && id ? (
              <p>Save edits before changing status.</p>
            ) : (
              ["ready", "review"].includes(draft.status) && (
                <p>Hermes can dispatch assigned work automatically.</p>
              )
            )}
            {project?.primary_path ? (
              <p>Project repository · {project.primary_path}</p>
            ) : (
              id &&
              init.workspace_kind !== "scratch" && (
                <p>Changing the project keeps the current agent workspace.</p>
              )
            )}
            <div className="ob-deps">
              <h3>
                <GitBranch size={14} />
                Depends on
              </h3>
              {parents.map((pid) => {
                const t = data.tasks.find((t) => t.id === pid);
                return (
                  <div key={pid}>
                    <Status status={t?.status} />
                    <span title={pid}>{t?.title || pid}</span>
                    {draft.status === "triage" && !locked && (
                      <IconButton
                        icon={X}
                        label="Remove dependency"
                        onClick={() => connect(pid, true)}
                      />
                    )}
                  </div>
                );
              })}
              {(!id || draft.status === "triage") && !locked ? (
                <select
                  disabled={action.busy}
                  value=""
                  aria-label="Add dependency"
                  onChange={(e) => connect(e.target.value)}
                >
                  <option value="" disabled>
                    + Add dependency
                  </option>
                  {data.tasks
                    .filter((t) => t.id !== id && !parents.includes(t.id))
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        {shortId(t.id)} · {t.title}
                      </option>
                    ))}
                </select>
              ) : (
                !parents.length && <p>None</p>
              )}
              {id && draft.status === "triage" && <p>Dependency edits save immediately.</p>}
            </div>
            {detail && (
              <details>
                <summary>Agent workspace</summary>
                <p>{detail.workspace_path || detail.workspace_kind}</p>
                <p>
                  {detail.id} · {time(detail.created_at)}
                </p>
              </details>
            )}
          </div>
        </div>
        {stale && (
          <ErrorLine error="Updated in Hermes. Copy any unsaved text and reopen the issue." />
        )}
        {discard ? (
          <div className="ob-footer">
            Discard unsaved edits?
            <span className="ob-grow" />
            <button type="button" onClick={() => confirm(false)}>
              Keep editing
            </button>
            <button type="button" onClick={close}>
              Discard
            </button>
          </div>
        ) : locked ? (
          <div className="ob-footer">
            <span className="ob-grow" />
            <button type="button" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <Footer
            {...action}
            close={cancel}
            action={
              id ? "Save changes" : draft.status === "ready" ? "Create ready issue" : "Create issue"
            }
            disabled={!draft.title.trim() || stale || Boolean(id && !changed)}
          >
            {id && !changed && !stale && transitions[init.status]?.includes("ready") && (
              <button type="button" className="ob-accent" onClick={() => move(init, "ready")}>
                Move to Ready
              </button>
            )}
          </Footer>
        )}
      </form>
    </Modal>
  );
}
