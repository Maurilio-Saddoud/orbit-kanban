import React, { useState, useRef, useEffect } from "react";
import { Check, Plus, Tag, Search, Palette } from "lucide-react";
import { colors, labels } from "./model.mjs";
import { LabelChip, ColorPicker, ErrorLine } from "./ui.jsx";

export function LabelPicker({ value, change, locked, api, refresh, catalog }) {
  const [open, show] = useState(false),
    [q, search] = useState(""),
    [color, choose] = useState(colors[0]);
  const [error, fail] = useState(""),
    [busy, wait] = useState(false),
    [editing, edit] = useState(null),
    [cursor, highlight] = useState(0);
  const box = useRef(),
    trigger = useRef(),
    menu = useRef(),
    input = useRef();
  const selected = labels(value),
    keys = selected.map((v) => v.toLowerCase());
  const query = q.trim(),
    lower = query.toLowerCase();
  const items = [...catalog.values()]
    .filter((l) => l.name.toLowerCase().includes(lower))
    .sort((a, b) => a.name.localeCompare(b.name));
  const picked = items.filter((l) => keys.includes(l.name.toLowerCase()));
  const available = items.filter((l) => !keys.includes(l.name.toLowerCase()));
  const list = [...picked, ...available];
  const create = Boolean(query && !catalog.has(lower));
  const close = () => {
    show(false);
    search("");
    fail("");
    edit(null);
    highlight(0);
  };
  const toggle = (name) => {
    const key = name.toLowerCase();
    change(
      (keys.includes(key)
        ? selected.filter((t) => t.toLowerCase() !== key)
        : [...selected, name]
      ).join(", "),
    );
    search("");
    highlight(0);
    input.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const position = () => {
      const r = trigger.current.getBoundingClientRect(),
        el = menu.current;
      const w = Math.min(275, window.innerWidth - 24);
      const below = window.innerHeight - r.bottom;
      el.style.width = w + "px";
      el.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + "px";
      el.style.top = below >= 305 || below > r.top ? r.bottom + 5 + "px" : "auto";
      el.style.bottom = el.style.top === "auto" ? window.innerHeight - r.top + 5 + "px" : "auto";
      el.style.maxHeight = Math.min(320, Math.max(below, r.top) - 18) + "px";
    };
    const away = (e) => {
      if (!box.current.contains(e.target)) close();
    };
    position();
    input.current?.focus();
    const observer = new ResizeObserver(position);
    observer.observe(trigger.current);
    document.addEventListener("pointerdown", away, true);
    window.addEventListener("resize", position);
    document.addEventListener("scroll", position, true);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", away, true);
      window.removeEventListener("resize", position);
      document.removeEventListener("scroll", position, true);
    };
  }, [open]);
  const save = async () => {
    if (busy) return;
    const name = editing || query;
    if (!name || name.length > 48 || /[,<>]/.test(name)) {
      fail("Use 1–48 characters without commas or angle brackets.");
      return;
    }
    try {
      wait(true);
      fail("");
      const saved = await api("/labels", { name, color });
      if (!editing) toggle(saved.name);
      edit(null);
      search("");
      await refresh();
    } catch (e) {
      fail(e.message);
    } finally {
      wait(false);
    }
  };
  const option = (l, i) => (
    <div
      key={l.name}
      className={"ob-choice " + (i === cursor ? "is-focus" : "")}
      onMouseMove={() => highlight(i)}
    >
      <button
        type="button"
        role="menuitemcheckbox"
        aria-checked={keys.includes(l.name.toLowerCase())}
        onClick={() => toggle(l.name)}
      >
        <span className="ob-tick">
          {keys.includes(l.name.toLowerCase()) && <Check size={11} />}
        </span>
        <i style={{ background: l.color }} />
        <span>{l.name}</span>
      </button>
      <button
        type="button"
        title="Edit color"
        aria-label={"Edit " + l.name + " color"}
        onClick={() => {
          choose(l.color);
          edit(l.name);
        }}
      >
        <Palette size={13} />
      </button>
    </div>
  );
  return (
    <div
      className="ob-label-box"
      ref={box}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close();
          trigger.current.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="ob-select-tags"
        aria-label="Labels"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={locked}
        onClick={() => (open ? close() : show(true))}
      >
        {selected.map((n) => (
          <LabelChip key={n} name={n} catalog={catalog} />
        ))}
        {!selected.length ? (
          <>
            <Tag size={14} />
            {locked ? "No labels" : "Labels"}
          </>
        ) : (
          !locked && <Plus size={14} />
        )}
      </button>
      {open && (
        <div className="ob-label-menu" ref={menu} role="menu" aria-label="Issue labels">
          {editing ? (
            <div className="ob-create-label">
              <b>{editing}</b>
              <ColorPicker colors={colors} color={color} select={choose} />
              <button type="button" disabled={busy} onClick={save}>
                Save label color
              </button>
            </div>
          ) : (
            <>
              <div className="ob-find">
                <Search size={14} />
                <input
                  ref={input}
                  placeholder="Change or add labels…"
                  aria-label="Find labels"
                  value={q}
                  maxLength={48}
                  onChange={(e) => {
                    search(e.target.value);
                    highlight(0);
                    fail("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      e.stopPropagation();
                      if (create && (!list.length || cursor === list.length)) save();
                      else if (list[cursor]) toggle(list[cursor].name);
                    }
                    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                      e.preventDefault();
                      const n = list.length + Number(create);
                      if (n) {
                        const next = (cursor + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
                        highlight(next);
                        menu.current
                          .querySelectorAll(".ob-choice,.ob-create-option")
                          [next]?.scrollIntoView({ block: "nearest" });
                      }
                    }
                  }}
                />
                <kbd>L</kbd>
              </div>
              {picked.map(option)}
              {available.length > 0 && <small>Workspace labels</small>}
              {available.map((l, i) => option(l, picked.length + i))}
              {create && (
                <div className="ob-create-label">
                  <button
                    type="button"
                    className={"ob-create-option " + (cursor === list.length ? "is-focus" : "")}
                    disabled={busy}
                    onClick={save}
                  >
                    <Plus size={14} />
                    Create “{query}”
                  </button>
                  <ColorPicker colors={colors} color={color} select={choose} />
                </div>
              )}
            </>
          )}
          <ErrorLine error={error} />
        </div>
      )}
    </div>
  );
}
