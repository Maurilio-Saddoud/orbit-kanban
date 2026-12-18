import React, { useEffect, useRef, useState } from "react";
import {
  Orbit,
  Layers,
  Plus,
  CalendarClock,
  UserRoundMinus,
  Box,
  ChevronDown,
  ChevronRight,
  PanelLeft,
  Columns3,
  List,
  SlidersHorizontal,
  ArrowDownWideNarrow,
  Search,
  CalendarDays,
  MessageSquare,
  SquareCheck,
  GitBranch,
  PenLine,
  RefreshCw,
  X,
  Inbox,
  GalleryVerticalEnd,
} from "lucide-react";
import { Avatar, IconButton, Status, Priority, ErrorLine } from "./ui.jsx";
import { Issue, Project, Move } from "./forms.jsx";
import {
  states,
  priorityOptions,
  transitions,
  unpack,
  shortId,
  dateLabel,
  day,
  tone,
  labels,
} from "./model.mjs";
import css from "./style.css";

function Badge({ text }) {
  return (
    <span className="ob-tag" style={{ "--tone": tone(text) }}>
      {text}
    </span>
  );
}
function Card({ t, project, list, open, drag }) {
  const tags = labels(t.labels);
  const locked = t.status === "running" || Boolean(t.current_run_id);
  return (
    <button
      className={"ob-card" + (list ? " ob-row" : "")}
      draggable={!locked}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", t.id);
        drag(t);
      }}
      onDragEnd={() => drag(null)}
      onClick={() => open(t)}
    >
      <span className="ob-key" title={t.id}>
        <Priority value={t.priority} />
        {shortId(t.id)}
      </span>
      {list && <Status status={t.status} />}
      <span className="ob-who">
        <Avatar name={t.assignee} />
      </span>
      <span className="ob-title">{t.title}</span>
      {!!tags.length && (
        <span className="ob-tags">
          {tags.slice(0, 2).map((l) => (
            <Badge key={l} text={l} />
          ))}
          {tags.length > 2 && "+" + (tags.length - 2)}
        </span>
      )}
      <span className="ob-meta">
        {project && (
          <span className="ob-project-name" title={project.name}>
            <Box size={13} color={project.color || tone(project.name)} />
            <span>{project.name}</span>
          </span>
        )}
        <span className="ob-grow" />
        {t.parents.length > 0 && (
          <span title="Dependencies">
            <GitBranch />
            {t.parents.length}
          </span>
        )}
        {t.comments > 0 && (
          <span title="Comments">
            <MessageSquare />
            {t.comments}
          </span>
        )}
        {t.checks.length > 0 && (
          <span title="Acceptance criteria">
            <SquareCheck />
            {t.checks.filter((i) => i.done).length}/{t.checks.length}
          </span>
        )}
        {t.due && (
          <span
            title={t.due}
            className={
              t.status === "done"
                ? ""
                : t.due < day()
                  ? "ob-late"
                  : t.due === day()
                    ? "ob-today"
                    : ""
            }
          >
            <CalendarDays />
            {dateLabel(t.due)}
          </span>
        )}
      </span>
    </button>
  );
}

const blank = { agent: "", priority: "", label: "", status: "" };
const views = { all: "All issues", soon: "Due soon", unassigned: "Unassigned" };
export function OrbitApp({ rest, web = false }) {
  const [data, setData] = useState(null),
    [board, setBoard] = useState(""),
    [error, setError] = useState("");
  const [modal, show] = useState(null),
    [view, setView] = useState("all"),
    [filters, filter] = useState(blank);
  const [menu, setMenu] = useState(false),
    [q, search] = useState(""),
    [sort, sortBy] = useState("Priority");
  const [list, setList] = useState(false),
    [nav, toggleNav] = useState(null),
    [dragged, drag] = useState(null),
    [over, hover] = useState("");
  const input = useRef(),
    seq = useRef(0);
  const refresh = async () => {
    const n = ++seq.current;
    try {
      const value = await rest("/workspace?board=" + encodeURIComponent(board));
      if (n === seq.current) {
        setData({ ...value, tasks: value.tasks.map((t) => ({ ...t, ...unpack(t.body) })) });
        setError("");
        if (!board) setBoard(value.board);
      }
    } catch (e) {
      if (n === seq.current) setError(e.message || String(e));
    }
  };
  useEffect(() => {
    refresh();
    const tick = () => {
      if (!document.hidden) refresh();
    };
    const timer = setInterval(tick, 12000);
    window.addEventListener("focus", tick);
    return () => {
      seq.current++;
      clearInterval(timer);
      window.removeEventListener("focus", tick);
    };
  }, [board]);
  const reset = () => {
    search("");
    filter(blank);
    setMenu(false);
  };
  const navigate = (v) => {
    setView(v);
    reset();
    toggleNav(null);
  };
  const active = data?.projects.find((p) => p.id === view);
  const boardMeta = data?.boards.find((b) => b.slug === board);
  const create = (status = "triage") =>
    show({
      kind: "issue",
      init: {
        status,
        project_id: active?.id ?? boardMeta?.project_id ?? "",
        assignee: filters.agent,
        priority: Number(filters.priority || 0),
        labels: filters.label,
      },
    });
  useEffect(() => {
    const keys = (e) => {
      if (
        modal ||
        !data ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target.closest("input,select,textarea,[contenteditable=true]")
      )
        return;
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "c" || e.key === "/") {
        e.preventDefault();
        e.stopPropagation();
        e.key === "c" ? create() : input.current?.focus();
      }
      if (e.key === "Escape") {
        setMenu(false);
        toggleNav(null);
      }
    };
    window.addEventListener("keydown", keys, true);
    return () => window.removeEventListener("keydown", keys, true);
  });
  if (!data)
    return (
      <div className="ob-root" data-web={web}>
        <style>{css}</style>
        <div className="ob-empty">
          <Orbit size={32} />
          <h2>{error ? "Couldn’t connect to Orbit" : "Opening Orbit…"}</h2>
          {error && (
            <>
              <ErrorLine error={error} />
              <p>Check that orbit-kanban is enabled on this Hermes host.</p>
              <button
                onClick={() => {
                  setBoard("");
                  refresh();
                }}
              >
                Retry
              </button>
            </>
          )}
        </div>
      </div>
    );
  const { projects, tasks, agents } = data;
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const inView = (t, v) =>
    v === "all" ||
    (v === "unassigned" && !t.assignee && t.status !== "done") ||
    (v === "soon" && t.due && t.due <= day(7) && t.status !== "done") ||
    t.project_id === v;
  const count = (v) => tasks.filter((t) => inView(t, v)).length;
  const indicators = Object.values(filters).filter(Boolean).length;
  const shown = tasks
    .filter(
      (t) =>
        inView(t, view) &&
        (!filters.agent || t.assignee === filters.agent) &&
        (!filters.priority || String(t.priority) === filters.priority) &&
        (!filters.status || filters.status === t.status) &&
        (!filters.label || labels(t.labels).includes(filters.label)) &&
        [t.title, t.body, t.id, shortId(t.id), byId[t.project_id]?.name, t.assignee]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        (sort === "Priority"
          ? b.priority - a.priority
          : sort === "Due date"
            ? (a.due || "z").localeCompare(b.due || "z")
            : 0) ||
        b.created_at - a.created_at ||
        a.id.localeCompare(b.id),
    );
  const move = (t, status) => show({ kind: "move", t, status });
  const card = (t) => (
    <Card
      key={t.id}
      t={t}
      list={list}
      project={byId[t.project_id]}
      drag={(t) => {
        drag(t);
        hover("");
      }}
      open={() => show({ kind: "issue", init: t })}
    />
  );
  const crowded = ["todo", "blocked", "scheduled"].some((status) =>
    shown.some((t) => t.status === status),
  );
  const main = crowded
    ? ["triage", "ready", "done"]
    : ["triage", "ready", "running", "review", "done"];
  const columns = Object.keys(states).filter((s) =>
    filters.status
      ? s === filters.status
      : main.includes(s) ||
        shown.some((t) => t.status === s) ||
        (dragged && transitions[dragged.status]?.includes(s)),
  );
  const navItem = (key, name, icon, number, onClick, selected) => (
    <button
      key={key}
      className={"ob-link" + (selected ? " ob-selected" : "")}
      onClick={onClick}
      title={name}
    >
      {icon}
      <span>{name}</span>
      <small>{number}</small>
    </button>
  );
  const api = (path, body) =>
    rest(
      path + "?board=" + encodeURIComponent(data.board),
      body ? { method: "POST", body } : undefined,
    );
  const props = {
    data,
    api,
    refresh,
    close: () => show(null),
    finish: () => {
      show(null);
      refresh();
    },
  };
  const switchBoard = (slug) => {
    setData(null);
    setBoard(slug);
    navigate("all");
  };
  const filtersUI = [
    ["agent", "Agent", agents],
    ["priority", "Priority", priorityOptions(tasks)],
    ["label", "Label", [...new Set(tasks.flatMap((t) => labels(t.labels)))]],
    ["status", "Status", Object.entries(states)],
  ];
  return (
    <div className="ob-root" data-web={web} data-nav={nav ?? "auto"}>
      <style>{css}</style>
      {nav && (
        <button
          className="ob-scrim"
          aria-label="Close navigation"
          onClick={() => toggleNav(false)}
        />
      )}
      <aside className="ob-side">
        <div className="ob-brand">
          <Orbit size={22} />
          <strong>Orbit</strong>
          <span className="ob-grow" />
          <IconButton label="Hide sidebar" icon={PanelLeft} onClick={() => toggleNav(false)} />
        </div>
        <div className="ob-scroll">
          {Object.entries(views).map(([key, name], i) =>
            navItem(
              key,
              name,
              [<Layers />, <CalendarClock />, <UserRoundMinus />][i],
              count(key),
              () => navigate(key),
              view === key,
            ),
          )}
          <div className="ob-section">
            Projects
            <span className="ob-grow" />
            <IconButton label="Add project" icon={Plus} onClick={() => show({ kind: "project" })} />
          </div>
          {projects.map((p) =>
            navItem(
              p.id,
              p.name,
              <Box color={p.color || tone(p.name)} />,
              count(p.id),
              () => navigate(p.id),
              view === p.id,
            ),
          )}
          {!projects.length && (
            <button className="ob-quiet" onClick={() => show({ kind: "project" })}>
              <Plus size={14} />
              Create project
            </button>
          )}
          <div className="ob-section">Agents</div>
          {agents.map((a) =>
            navItem(
              a,
              a,
              <Avatar name={a} />,
              tasks.filter((t) => t.assignee === a && t.status !== "done").length,
              () => {
                setView("all");
                filter({ ...blank, agent: filters.agent === a ? "" : a });
                search("");
                toggleNav(null);
              },
              filters.agent === a,
            ),
          )}
        </div>
        <label className="ob-board-picker">
          <GalleryVerticalEnd size={15} />
          <span>{boardMeta?.name || data.board}</span>
          <ChevronDown size={13} />
          <select
            aria-label="Hermes board"
            value={data.board}
            onChange={(e) => switchBoard(e.target.value)}
          >
            {data.boards.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name || b.slug}
              </option>
            ))}
          </select>
        </label>
      </aside>
      <main className="ob-main">
        <header className="ob-top">
          <span className="ob-reveal">
            <IconButton icon={PanelLeft} label="Show sidebar" onClick={() => toggleNav(true)} />
          </span>
          <span className="ob-crumb">
            Workspace
            <ChevronRight size={13} />
          </span>
          <h1 title={active?.description || ""}>{active?.name || views[view]}</h1>
          {active && (
            <IconButton
              label="Edit project"
              icon={PenLine}
              onClick={() => show({ kind: "project", project: active })}
            />
          )}
          <span className="ob-grow" />
          <label className="ob-search">
            <Search size={15} />
            <input
              ref={input}
              placeholder="Search issues"
              aria-label="Search issues"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            {q ? (
              <IconButton label="Clear search" icon={X} onClick={() => search("")} />
            ) : (
              <kbd>/</kbd>
            )}
          </label>
          <button className="ob-primary" onClick={() => create()}>
            <Plus size={16} />
            New issue<kbd aria-hidden="true">C</kbd>
          </button>
        </header>
        <div className="ob-toolbar">
          <button aria-pressed={!list} onClick={() => setList(false)}>
            <Columns3 size={15} />
            Board
          </button>
          <button aria-pressed={list} onClick={() => setList(true)}>
            <List size={16} />
            List
          </button>
          <span className="ob-grow" />
          <button
            aria-expanded={menu}
            className={indicators ? "ob-accent" : ""}
            onClick={() => setMenu(!menu)}
          >
            <SlidersHorizontal size={14} />
            Filter{indicators ? " · " + indicators : ""}
          </button>
          <label className="ob-sort">
            <ArrowDownWideNarrow size={15} />
            {sort}
            <ChevronDown size={12} />
            <select aria-label="Sort by" value={sort} onChange={(e) => sortBy(e.target.value)}>
              {["Priority", "Due date", "Newest"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <IconButton icon={RefreshCw} label="Refresh" onClick={refresh} />
        </div>
        {(menu || indicators > 0) && (
          <div className="ob-filters">
            {filtersUI.map(
              ([key, name, options]) =>
                (menu || filters[key]) && (
                  <select
                    key={key}
                    aria-label={"Filter by " + name}
                    value={filters[key]}
                    onChange={(e) => filter({ ...filters, [key]: e.target.value })}
                  >
                    <option value="">{name}</option>
                    {options.map((o) => {
                      const [v, n] = Array.isArray(o) ? o : [o, o];
                      return (
                        <option key={v} value={v}>
                          {n}
                        </option>
                      );
                    })}
                  </select>
                ),
            )}
            <button onClick={reset}>Clear</button>
          </div>
        )}
        <ErrorLine error={error} />
        {!tasks.length && !projects.length && view === "all" && !q && !indicators && (
          <div className="ob-welcome">
            <Orbit size={32} />
            <div>
              <h2>Plan your first project</h2>
              <p>
                Group related issues, then move them from Backlog to Ready when an agent can start.
              </p>
            </div>
            <span className="ob-grow" />
            <button onClick={() => show({ kind: "project" })}>
              <Plus size={15} />
              New project
            </button>
          </div>
        )}
        {view === "soon" && <div className="ob-hint">Overdue and due in the next 7 days</div>}
        {!shown.length && (q || indicators || view === "soon" || view === "unassigned") ? (
          <div className="ob-empty">
            <Inbox size={28} />
            <h2>No matching issues</h2>
            <button onClick={() => navigate("all")}>Show all issues</button>
          </div>
        ) : list ? (
          <div className="ob-list">
            {shown.length ? (
              shown.map(card)
            ) : (
              <button onClick={() => create()}>
                <Plus size={15} />
                Create your first issue
              </button>
            )}
          </div>
        ) : (
          <div className="ob-board">
            {columns.map((s) => {
              const items = shown.filter((t) => t.status === s);
              const allowed = dragged && transitions[dragged.status]?.includes(s);
              return (
                <section
                  key={s}
                  className={"ob-column" + (allowed && over === s ? " ob-over" : "")}
                  data-lane={s}
                  onDragOver={(e) => {
                    if (allowed) {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = "move";
                    }
                    hover(s);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (allowed) move(dragged, s);
                    drag(null);
                    hover("");
                  }}
                >
                  <div className="ob-lane-head">
                    <Status status={s} />
                    {states[s]}
                    <small>{items.length}</small>
                    <span className="ob-grow" />
                    {["triage", "ready"].includes(s) && (
                      <IconButton
                        icon={Plus}
                        label={"Add to " + states[s]}
                        onClick={() => create(s)}
                      />
                    )}
                  </div>
                  <div className="ob-stack">
                    {items.map(card)}
                    {!items.length &&
                      (s === "triage" || s === "ready" ? (
                        <button className="ob-add" onClick={() => create(s)}>
                          <Plus size={14} />
                          Add issue
                        </button>
                      ) : (
                        <div className="ob-none">
                          {s === "running" ? "No agents working" : "No issues"}
                        </div>
                      ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
      {modal?.kind === "project" && <Project {...props} project={modal.project} go={navigate} />}
      {modal?.kind === "issue" && <Issue {...props} init={modal.init} move={move} />}
      {modal?.kind === "move" && <Move {...props} task={modal.t} status={modal.status} />}
    </div>
  );
}
