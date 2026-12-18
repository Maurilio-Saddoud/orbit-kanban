export const states = {
  triage: "Backlog",
  todo: "Waiting",
  ready: "Todo",
  running: "In Progress",
  blocked: "Blocked",
  scheduled: "Scheduled",
  review: "Review",
  done: "Done",
  archived: "Archived",
};
export const transitions = {
  triage: ["ready", "review"],
  todo: ["triage"],
  ready: ["triage", "blocked", "review", "done"],
  running: [],
  blocked: ["ready", "triage", "done"],
  scheduled: ["ready"],
  review: ["ready", "done"],
  done: ["triage"],
  archived: [],
};
export const priorities = ["No priority", "Low", "Medium", "High", "Urgent"];
export const colors = ["#a290ff", "#63b6ff", "#56caae", "#f1ac63", "#e17dba", "#ef8382", "#8c9cab"];
const start = "<!-- orbit:v1 -->\n",
  end = "\n<!-- /orbit -->";
export function unpack(body = "") {
  body = body ?? "";
  const index = body.lastIndexOf(start);
  const raw = { brief: body, due: "", labels: "", checks: [] };
  if (index < 0 || !body.endsWith(end)) return raw;
  const lines = body.slice(index + start.length, -end.length).split("\n");
  const out = { ...raw, brief: body.slice(0, index).replace(/\n\n$/, "") };
  for (const line of lines) {
    if (/^Due: \d{4}-\d{2}-\d{2}$/.test(line)) out.due = line.slice(5);
    else if (line.startsWith("Repositories: ") && line.slice(14).split(", ").every(validRepo))
      out.repositories = line.slice(14).split(", ");
    else if (line.startsWith("Labels: ")) out.labels = line.slice(8);
    else if (/^- \[[ xX]\] /.test(line))
      out.checks.push({ text: line.slice(6), done: line[3] !== " " });
    else if (line !== "Acceptance criteria:") return raw; // preserve agent edits verbatim
  }
  return out;
}
export function labels(text) {
  return Array.from(
    new Set(
      text
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean),
    ),
  );
}
export function pack({ brief, due, labels: tags, checks, repositories = [] }) {
  const list = checks.filter((i) => i.text.trim());
  const names = labels(tags).join(", ");
  const lines = [
    due && "Due: " + due,
    repositories.length && "Repositories: " + repositories.join(", "),
    names && "Labels: " + names,
    list.length ? "Acceptance criteria:" : "",
    ...list.map((i) => "- [" + (i.done ? "x" : " ") + "] " + i.text.trim()),
  ].filter(Boolean);
  if (!lines.length) return brief;
  return (brief ? brief + "\n\n" : "") + start + lines.join("\n") + end;
}
export function day(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function dateLabel(date) {
  if (date === day()) return "Today";
  if (date === day(1)) return "Tomorrow";
  const d = new Date(date + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  });
}
export const shortId = (id) => id.replace(/^t_/, "#").toUpperCase();
export const tone = (str) =>
  colors[Array.from(str || "").reduce((n, c) => n + c.codePointAt(0), 0) % colors.length];

// Preserve integer priorities used by existing agent queues, including negative values.
export function priorityOptions(tasks) {
  const values = [
    ...new Set(tasks.map((t) => t.priority).filter((n) => Number.isInteger(n) && !priorities[n])),
  ];
  return [
    ...priorities.map((p, i) => [String(i), p]),
    ...values.sort((a, b) => b - a).map((n) => [String(n), "Priority " + n]),
  ];
}

export const lanes = ["triage", "ready", "running", "review", "done"];
export function lane(t) {
  if (t.reviewing) return "review";
  if (t.status === "archived") return "done";
  return lanes.includes(t.status) ? t.status : "ready";
}
export const isOpen = (t) => lane(t) !== "done";
export const needsMe = (t) => t.status === "review" && !t.assignee;
export const validRepo = (name) =>
  /^[a-z0-9][a-z0-9-]{0,38}\/(?!\.{1,2}$)[\w.-]{1,100}$/i.test(name);
export function repoPath(text) {
  const path = text
    .trim()
    .replace(/^(https:\/\/github\.com\/|git@github\.com:)/i, "")
    .replace(/\/$/, "")
    .replace(/\.git$/i, "");
  return validRepo(path) &&
    !path.includes("-/") &&
    !path.split("/")[0].includes("--") &&
    !/^\.+$/.test(path.split("/")[1])
    ? path
    : null;
}
export function catalogFor(data) {
  const known = new Map();
  const remember = (name, color) => {
    const key = name.toLowerCase();
    if (!known.has(key)) known.set(key, { name, color });
  };
  Object.entries(data.labels || {}).forEach(([k, v]) => remember(k, v));
  data.tasks.forEach((t) => labels(t.labels).forEach((n) => remember(n, tone(n))));
  return known;
}
