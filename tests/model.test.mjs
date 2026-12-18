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
