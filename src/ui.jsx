import React, { useEffect, useRef } from "react";
import {
  Check,
  Circle,
  CircleDashed,
  CircleCheck,
  CircleAlert,
  CircleDot,
  Archive,
  CirclePlay,
  ExternalLink,
  Github,
  CirclePause,
  Clock3,
  CircleUserRound,
  X,
  Ellipsis,
  AlertCircle,
} from "lucide-react";
import { states, priorities, tone, validRepo } from "./model.mjs";
export function IconButton({ icon: Icon, label, ...props }) {
  return (
    <button type="button" className="ob-icon" aria-label={label} title={label} {...props}>
      <Icon size={15} />
    </button>
  );
}
export function Status({ status }) {
  const Icon =
    {
      triage: CircleDashed,
      ready: Circle,
      running: CirclePlay,
      review: CircleDot,
      blocked: CircleAlert,
      todo: CirclePause,
      scheduled: Clock3,
      done: CircleCheck,
      archived: Archive,
    }[status] || Circle;
  return (
    <span className={"ob-state ob-" + status} title={states[status]}>
      <Icon size={15} strokeWidth={2.4} />
    </span>
  );
}
export function Avatar({ name }) {
  return name ? (
    <span className="ob-avatar" style={{ "--tone": tone(name) }} title={name}>
      {(name.match(/[^ _-]+/g)?.length > 1
        ? name
            .match(/[^ _-]+/g)
            .slice(0, 2)
            .map((word) => word[0])
            .join("")
        : name.slice(0, 2)
      ).toUpperCase()}
    </span>
  ) : (
    <CircleUserRound size={18} className="ob-muted" aria-label="Unassigned" />
  );
}
export function Priority({ value }) {
  return (
    <span className="ob-pri" title={priorities[value] || "Priority " + value}>
      {!priorities[value] ? (
        <b className="ob-rank">{value}</b>
      ) : value === 4 ? (
        <AlertCircle size={15} color="var(--ob-danger)" />
      ) : value > 0 ? (
        [1, 2, 3].map((n) => (
          <i key={n} style={{ height: n * 3 + 2, opacity: n <= value ? 1 : 0.24 }} />
        ))
      ) : (
        <Ellipsis size={14} />
      )}
    </span>
  );
}
export function Modal({ children, label, close, wide = false }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    el.querySelector("[data-focus]")?.focus();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={"ob-modal" + (wide ? " ob-wide" : "")}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = ref.current.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      <div className="ob-modal-head">
        {label}
        <span className="ob-grow" />
        <IconButton label="Close" icon={X} onClick={close} />
      </div>
      {children}
    </dialog>
  );
}
export function ErrorLine({ error }) {
  return error ? (
    <div role="alert" className="ob-error">
      <CircleAlert size={15} />
      {error}
    </div>
  ) : null;
}
export function AgentOptions({ agents, current }) {
  return (
    <>
      <option value="">Unassigned</option>
      {current && !agents.includes(current) && <option value={current}>{current} (offline)</option>}
      {agents.map((a) => (
        <option key={a}>{a}</option>
      ))}
    </>
  );
}
export function ColorPicker({ color, colors, select }) {
  return (
    <div className="ob-palette">
      {colors.map((c) => (
        <button
          type="button"
          aria-label={"Use " + c}
          key={c}
          style={{ backgroundColor: c }}
          onClick={() => select(c)}
        >
          {color === c && <Check size={14} />}
        </button>
      ))}
    </div>
  );
}

export function RepoLinks({ repos = [], openRepo }) {
  return repos.filter(validRepo).map((name) => {
    const url = "https://github.com/" + name;
    return (
      <a
        key={name}
        className="ob-repo"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={url}
        onClick={
          openRepo
            ? (e) => {
                e.preventDefault();
                openRepo(url);
              }
            : undefined
        }
      >
        <Github size={14} />
        <span>{name}</span>
        <ExternalLink size={11} />
      </a>
    );
  });
}
export function LabelChip({ name, catalog }) {
  const item = catalog.get(name.toLowerCase());
  return (
    <span className="ob-tag" title={name}>
      <i style={{ background: item?.color || tone(name) }} />
      <span>{item?.name || name}</span>
    </span>
  );
}
