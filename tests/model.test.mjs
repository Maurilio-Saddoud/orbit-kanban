import { test } from "node:test";
import assert from "node:assert/strict";
import { pack, unpack, day, dateLabel } from "../src/model.mjs";
test("keeps native brief whitespace and unfamiliar agent edits", () => {
  for (const text of [
    "",
    " ## Plan\n\n- [ ] one\n\n",
    "intro\n\n<!-- orbit:v1 -->\nExtra line\n<!-- /orbit -->",
  ]) {
    assert.equal(pack(unpack(text)), text);
  }
});
test("checklist, labels and date round trip into readable Markdown", () => {
  const data = {
    brief: "**Test**\n",
    due: "2027-01-01",
    labels: "Bug, Launch",
    checks: [
      { text: "Ship", done: false },
      { text: "Review", done: true },
    ],
  };
  assert.deepEqual(unpack(pack(data)), data);
  assert.match(pack(data), /- \[x\] Review/);
  assert.equal(dateLabel(day()), "Today");
  assert.equal(dateLabel(day(1)), "Tomorrow");
});

import { lanes, lane, needsMe, repoPath, isOpen, catalogFor } from "../src/model.mjs";
test("five lanes keep review claims distinct and leave archived work closed", () => {
  assert.deepEqual(lanes, ["triage", "ready", "running", "review", "done"]);
  for (const status of ["todo", "scheduled", "blocked"]) assert.equal(lane({ status }), "ready");
  assert.equal(lane({ status: "running", reviewing: true }), "review");
  assert.equal(needsMe({ status: "review", assignee: null }), true);
  assert.equal(needsMe({ status: "review", assignee: "reviewer" }), false);
  assert.equal(isOpen({ status: "archived" }), false);
});
test("repository links round trip and stay on GitHub", () => {
  const data = {
    brief: "Ship it",
    due: "",
    labels: "Bug",
    checks: [],
    repositories: ["one/ui", "two/api"],
  };
  assert.deepEqual(unpack(pack(data)), data);
  for (const input of ["https://github.com/one/ui.git", "git@github.com:one/ui.git", "one/ui/"])
    assert.equal(repoPath(input), "one/ui");
  for (const bad of [
    "javascript:evil",
    "https://other.com/org/test",
    "x/..",
    "a/b/token",
    "https://token@github.com/example/project",
    "a--c/foo",
  ])
    assert.equal(repoPath(bad), null);
});
test("historical labels merge with configured label colors", () => {
  const map = catalogFor({ labels: { Bug: "#fc0" }, tasks: [{ labels: "bug, Design" }] });
  assert.equal(map.size, 2);
  assert.equal(map.get("bug").color, "#fc0");
});
