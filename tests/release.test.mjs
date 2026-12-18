import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the agent, dashboard, and package agree on the release", () => {
  const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
  const pkg = JSON.parse(read("package.json"));
  const web = JSON.parse(read("dashboard/manifest.json"));
  const agent = read("plugin.yaml");
  assert.equal(web.name, pkg.name);
  assert.equal(web.version, pkg.version);
  assert.equal(agent.match(/^name: (.+)$/m)?.[1], pkg.name);
  assert.equal(agent.match(/^version: (.+)$/m)?.[1], pkg.version);
  assert.ok(read("desktop/plugin.js").includes(pkg.name));
  assert.ok(read("dashboard/" + web.entry).includes(pkg.name));
});
