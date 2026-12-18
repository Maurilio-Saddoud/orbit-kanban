const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const page = await browser.newPage({ viewport: { width: 1490, height: 920 } });
    const errors = [];
    page.on("pageerror", (e) => {
      console.error(e.message);
      errors.push(e);
    });
    page.on("console", (m) => {
      if (m.type() === "error") console.log(m.text());
    });
    await page.goto("http://127.0.0.1:5389/");
    page.setDefaultTimeout(3500);
    const button = (name) => page.getByRole("button", { name, exact: true });
    const field = (name) => page.getByLabel(name, { exact: true });
    const shot = (name) => page.locator(".ob-root").screenshot({ path: ".test/" + name + ".png" });
    await button("New issue").waitFor();
    await shot("board");
    await page.getByText("Fix expired invite links", { exact: true }).click();
    await field("Comment").waitFor();
    await page.screenshot({ path: ".test/issue.png" });
    await button("Close").click();
    await page.setViewportSize({ width: 390, height: 800 });
    await shot("narrow");
    await button("Show sidebar").click();
    await button("Add project").click();
    const demo = "Demo " + Date.now();
    await field("Project name").fill(demo);
    await button("Create project").click();
    await page.getByRole("heading", { name: demo }).waitFor();
    await page.keyboard.press("c");
    await field("Issue title").fill(demo + " work");
    await field("Agent brief").fill("Verify this workflow");
    await field("Add a criterion").fill("Check status");
    await field("Add a criterion").press("Enter");

    await field("Assignee").selectOption("scout");
    await field("Priority").selectOption("3");
    await field("Due date").fill("2027-01-02");
    await field("Labels").fill("Testing, Design");
    await button("Create issue").click();
    const ticket = page.getByText(demo + " work", { exact: true });
    await ticket.click();
    assert.equal(await field("Agent brief").inputValue(), "Verify this workflow");
    await field("Complete Check status").check();
    await button("Save changes").click();
    await page.locator("dialog").waitFor({ state: "detached" });
    await page.setViewportSize({ width: 1400, height: 820 });
    await ticket.click();
    assert.equal(await field("Complete Check status").isChecked(), true);
    await field("Comment").fill("Test comment");
    await button("Send comment").click();
    await page.getByText("Test comment", { exact: true }).waitFor();
    await button("Close").click();
    await ticket.dragTo(page.locator("[data-lane=ready]"));
    await button("Move to Ready").click();
    await page
      .locator("[data-lane=ready]")
      .getByText(demo + " work")
      .waitFor();
    await button("List").click();
    await ticket.waitFor();
    await button("Filter").click();
    await field("Filter by Agent").selectOption("atlas");
    await page.getByText("No matching issues").waitFor();
    assert.equal(errors.length, 0);
    console.log("Browser checks passed");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
