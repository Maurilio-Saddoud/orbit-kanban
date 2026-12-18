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
  Archive,
  GalleryVerticalEnd,
  ClipboardCheck,
  SquarePen,
  UserRound,
  GitPullRequest,
  FolderGit2,
} from "lucide-react";
import { Avatar, IconButton, Status, Priority, ErrorLine, RepoLinks, LabelChip } from "./ui.jsx";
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
  lanes,
  lane,
  isOpen,
  needsMe,
  catalogFor,
} from "./model.mjs";
import css from "./style.css";

function Card({ t, project, list, open, drag, catalog }) {
  const tags = labels(t.labels),
    archived = t.status === "archived";
  const locked = archived || t.status === "running" || Boolean(t.current_run_id);
  const flagged = !archived && lane(t) !== t.status && !t.reviewing;
  return (
    <button
      className={"ob-card" + (list ? " ob-row" : "") + (archived ? " is-archived" : "")}
      draggable={!locked && !list}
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
      <span className="ob-who" title={needsMe(t) ? "Your review" : t.assignee || "Unassigned"}>
        {needsMe(t) ? <UserRound size={15} /> : <Avatar name={t.assignee} />}
      </span>
      <span className="ob-title">{t.title}</span>
      {(tags.length > 0 || flagged || lane(t) === "review" || archived) && (
        <span className="ob-tags">
          {archived ? (
            <span className="ob-flag">
              <Archive size={12} />
              Archived
            </span>
          ) : flagged ? (
            <span className="ob-flag">
              <Status status={t.status} />
              {states[t.status]}
            </span>
          ) : (
            lane(t) === "review" && (
              <span className="ob-flag ob-review-flag">
                <GitPullRequest size={12} />
                {needsMe(t) ? "Your review" : t.reviewing ? "Reviewing" : t.assignee}
              </span>
            )
          )}
          {tags.slice(0, 2).map((n) => (
            <LabelChip key={n} name={n} catalog={catalog} />
          ))}
          {tags.length > 2 && <small>+{tags.length - 2}</small>}
        </span>
      )}
      <span className="ob-meta">
        {project && (
          <span className="ob-project-name" title={project.name}>
            <Box color={project.color || tone(project.name)} />
            <span>{project.name}</span>
          </span>
        )}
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
              !isOpen(t) ? "" : t.due < day() ? "ob-late" : t.due === day() ? "ob-today" : ""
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
const views = { all: "All issues", mine: "My reviews", soon: "Due soon", unassigned: "Unassigned" };
export function OrbitApp({ rest, web = false, openRepo }) {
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
  const [archive, toggleArchive] = useState(false),
    [collapsed, collapse] = useState({}),
    [notice, notify] = useState("");
  const input = useRef(),
    seq = useRef(0);
  const refresh = async () => {
    const n = ++seq.current;
    try {
      const value = await rest(
        "/workspace?board=" + encodeURIComponent(board) + (archive ? "&include_archived=true" : ""),
      );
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
  }, [board, archive]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => notify(""), 6000);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  const reset = () => {
    search("");
    filter(blank);
    setMenu(false);
    collapse({});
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
        e.target.closest("input,select,textarea,[contenteditable=true]") ||
        document.querySelector("dialog[open]")
      )
        return;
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
          <Orbit size={28} />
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
  const { projects, agents } = data,
    catalog = catalogFor(data);
  const tasks = data.tasks.filter((t) => archive || t.status !== "archived");
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const inView = (t, v) =>
    v === "all" ||
    (v === "mine" && needsMe(t)) ||
    (v === "unassigned" && !t.assignee && isOpen(t) && !needsMe(t)) ||
    (v === "soon" && t.due && t.due <= day(7) && isOpen(t)) ||
    t.project_id === v;
  const count = (v) => tasks.filter((t) => inView(t, v)).length;
  const indicators = Object.values(filters).filter(Boolean).length;
  const shown = tasks
    .filter(
      (t) =>
        inView(t, view) &&
        (!filters.agent || t.assignee === filters.agent) &&
        (!filters.priority || String(t.priority) === filters.priority) &&
        (!filters.status || filters.status === lane(t)) &&
        (!filters.label ||
          labels(t.labels).some((l) => l.toLowerCase() === filters.label.toLowerCase())) &&
        (!q ||
          [t.title, t.body, t.id, shortId(t.id), byId[t.project_id]?.name, t.assignee]
            .join(" ")
            .toLowerCase()
            .includes(q.trim().toLowerCase())),
    )
    .sort(
      (a, b) =>
        Number(a.status === "archived") - Number(b.status === "archived") ||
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
      catalog={catalog}
      list={list}
      project={byId[t.project_id]}
      drag={(t) => {
        drag(t);
        hover("");
      }}
      open={() => show({ kind: "issue", init: t })}
    />
  );
  const columns = lanes.filter((s) =>
    view === "mine" ? s === "review" : !filters.status || s === filters.status,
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
      <small>{number || ""}</small>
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
    openRepo,
    catalog,
    close: () => show(null),
    finish: (message) => {
      if (message) notify(message);
      show(null);
      refresh();
    },
  };
  const switchBoard = (slug) => {
    setData(null);
    setBoard(slug);
    toggleArchive(false);
    navigate("all");
  };
  const filtersUI = [
    ["agent", "Agent", agents],
    ["priority", "Priority", priorityOptions(tasks)],
    ["label", "Label", Array.from(catalog.values(), (l) => l.name)],
    ["status", "Status", lanes.map((s) => [s, states[s]])],
  ];
  const empty = !shown.length && (q || indicators || (!active && view !== "all"));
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
          <span className="ob-logo">
            <Orbit size={15} />
          </span>
          <strong>Orbit</strong>
          <span className="ob-grow" />
          <IconButton label="Hide sidebar" icon={PanelLeft} onClick={() => toggleNav(false)} />
          <IconButton label="Compose issue" icon={SquarePen} onClick={() => create()} />
        </div>
        <div className="ob-scroll">
          {Object.entries(views).map(([key, name], i) =>
            navItem(
              key,
              name,
              [<Layers />, <ClipboardCheck />, <CalendarClock />, <UserRoundMinus />][i],
              count(key),
              () => navigate(key),
              view === key && !filters.agent,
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
              tasks.filter((t) => t.assignee === a && isOpen(t)).length,
              () => {
                navigate("all");
                filter({ ...blank, agent: filters.agent === a ? "" : a });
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
            {active ? <Box color={active.color} size={15} /> : <Layers size={15} />}
            {active ? "Projects" : boardMeta?.name || "Workspace"}
            <ChevronRight size={13} />
          </span>
          <h1>{active?.name || views[view]}</h1>
          {active && (
            <IconButton
              label="Edit project"
              icon={PenLine}
              onClick={() => show({ kind: "project", project: active })}
            />
          )}
          <span className="ob-grow" />
          <label className="ob-search">
            <Search size={14} />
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
            <Plus size={14} />
            New issue<kbd aria-hidden="true">C</kbd>
          </button>
        </header>
        {active && (
          <div className="ob-project-info">
            {active.description && <span>{active.description}</span>}
            <RepoLinks repos={active.repositories} openRepo={openRepo} />
            <button onClick={() => show({ kind: "project", project: active })}>
              <Plus size={13} />
              Link repository
            </button>
          </div>
        )}
        <div className="ob-toolbar">
          <div className="ob-segments">
            <button aria-pressed={!list} onClick={() => setList(false)}>
              <Columns3 size={14} />
              Board
            </button>
            <button aria-pressed={list} onClick={() => setList(true)}>
              <List size={15} />
              List
            </button>
          </div>
          <span className="ob-grow" />
          <button
            aria-label={archive ? "Hide archived" : "Show archived"}
            aria-pressed={archive}
            title={(archive ? "Hide" : "Show") + " archived issues · " + (data.archived_count || 0)}
            onClick={() => toggleArchive(!archive)}
          >
            <Archive size={14} />
            <span>{archive ? "Hide archived" : "Show archived"}</span>
          </button>
          <button
            aria-expanded={menu}
            aria-label="Filter"
            title="Filter issues"
            className={indicators ? "ob-accent" : ""}
            onClick={() => setMenu(!menu)}
          >
            <SlidersHorizontal size={14} />
            <span>Filter</span>
            {indicators || ""}
          </button>
          <label className="ob-sort">
            <ArrowDownWideNarrow size={15} />
            <span>{sort}</span>
            <ChevronDown size={11} />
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
        {notice && (
          <div className="ob-toast" role="status">
            {notice}
          </div>
        )}
        {view === "soon" && <div className="ob-hint">Overdue and due in the next 7 days</div>}
        {empty ? (
          <div className="ob-empty">
            <Inbox size={28} />
            <h2>
              {view === "mine" && !q && !indicators
                ? "No reviews waiting for you"
                : "No matching issues"}
            </h2>
            <button onClick={() => navigate("all")}>Show all issues</button>
          </div>
        ) : (
          <div className={list ? "ob-list" : "ob-board"}>
            {columns.map((s) => {
              const items = shown.filter((t) => lane(t) === s);
              const allowed =
                dragged && transitions[dragged.status]?.includes(s) && lane(dragged) !== s;
              if (list && !items.length && shown.length) return null;
              const folded = list && collapsed[s];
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
                    {list && (
                      <IconButton
                        icon={folded ? ChevronRight : ChevronDown}
                        label={(folded ? "Expand " : "Collapse ") + states[s]}
                        onClick={() => collapse({ ...collapsed, [s]: !folded })}
                      />
                    )}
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
                  {!folded && (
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
                            {s === "running"
                              ? "No agents working"
                              : s === "review"
                                ? "No pending reviews"
                                : "No completed issues"}
                          </div>
                        ))}
                    </div>
                  )}
                </section>
              );
            })}
            {!shown.length && view === "all" && !list && (
              <div className="ob-welcome">
                <div className="ob-stack-icon">
                  <Layers size={22} />
                </div>
                <h2>Start with an issue</h2>
                <p>Describe the work, assign an agent and track the review here.</p>
                <div>
                  <button onClick={() => create()}>
                    <Plus size={14} />
                    Create issue
                  </button>
                  {!projects.length && (
                    <button onClick={() => show({ kind: "project" })}>
                      <FolderGit2 size={14} />
                      New project
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      {modal?.kind === "project" && <Project {...props} project={modal.project} go={navigate} />}
      {modal?.kind === "issue" && <Issue {...props} init={modal.init} move={move} />}
      {modal?.kind === "move" && <Move {...props} task={modal.t} status={modal.status} />}
    </div>
  );
}
