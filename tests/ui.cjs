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
    await button("List").click();
    await shot("list");
    await button("Board").click();
    await button("Add project").click();
    await field("Project name").fill("Mobile app");
    await field("GitHub repository").fill("https://github.com/Example/mobile.git");
    await button("Link").click();
    await field("GitHub repository").fill("example/api");
    await button("Link").click();
    await page.screenshot({ path: ".test/repositories.png" });
    await button("Remove example/api").click();
    await button("Cancel").click();
    assert.equal(await page.locator("[data-lane]").count(), 5);
    await button("Show archived").click();
    await page.getByText("Old release notes", { exact: true }).click();
    await page.getByText("Archived · read only", { exact: true }).waitFor();
    assert.equal(await field("Issue title").isEditable(), false);
    await button("Close").click();
    await button("Hide archived").click();
    await page.getByText("Old release notes", { exact: true }).waitFor({ state: "hidden" });
    await page.getByRole("button", { name: /My reviews/ }).click();
    await page.getByText("Refresh pricing page copy", { exact: true }).click();
    await button("Approve").waitFor();
    await field("Comment").waitFor();
    await page.screenshot({ path: ".test/review.png" });
    await button("Request changes").waitFor();
    await button("Close").click();
    await page.getByRole("button", { name: /All issues/ }).click();
    await page.getByText("Fix expired invite links", { exact: true }).click();
    await field("Comment").waitFor();
    await page.screenshot({ path: ".test/issue.png" });
    await button("Labels").click();
    await field("Find labels").waitFor();
    await page.screenshot({ path: ".test/labels.png" });
    await page.keyboard.press("Escape");
    await button("Close").click();
    await page.setViewportSize({ width: 390, height: 800 });
    await shot("narrow");
    await button("Show sidebar").click();
    await button("Add project").click();
    const demo = "Demo " + Date.now();
    await field("Project name").fill(demo);
    await field("GitHub repository").fill("https://github.com/Example/mobile.git");
    await button("Link").click();
    await field("GitHub repository").fill("example/api");
    await button("Create project").click();
    await page.getByRole("link", { name: "example/api" }).waitFor();
    await page.getByRole("heading", { name: demo }).waitFor();
    await page.keyboard.press("c");
    await field("Issue title").fill(demo + " work");
    await field("Agent brief").fill("Verify this workflow");
    await field("Add a criterion").fill("Check status");
    await field("Add a criterion").press("Enter");

    await field("Assignee").selectOption("scout");
    await field("Priority").selectOption("3");
    await field("Due date").fill("2027-01-02");
    await button("Labels").click();
    await field("Find labels").fill("Testing");
    await field("Find labels").press("Enter");
    await page
      .getByRole("menuitemcheckbox", { name: "Testing", exact: true, checked: true })
      .waitFor();
    await page.getByRole("menuitemcheckbox", { name: "Design", exact: true }).click();
    await page.keyboard.press("Escape");
    await page.screenshot({ path: ".test/compose.png" });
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
    await button("Move to Todo").click();
    await page
      .locator("[data-lane=ready]")
      .getByText(demo + " work")
      .waitFor();
    await ticket.click();
    await button("Request review").click();
    await field("Handoff note").fill("Please check the change");
    await page.screenshot({ path: ".test/handoff.png" });
    await button("Request review").click();
    await page
      .locator("[data-lane=review]")
      .getByText(demo + " work")
      .click();
    await button("Request changes").click();
    await field("Handoff note").fill("Cover the empty state");
    await button("Request changes").click();
    await page
      .locator("[data-lane=ready]")
      .getByText(demo + " work")
      .waitFor();
    await button("List").click();
    await ticket.waitFor();
    await button("Filter").click();
    await field("Filter by Agent").selectOption("atlas");
    await page.getByText("No matching issues").waitFor();
    await button("Clear").click();
    await ticket.click();
    await button("Request review").click();
    await field("Reviewer").selectOption("atlas");
    await field("Handoff note").fill("Check the viewport and keyboard navigation");
    await button("Request review").click();
    await page.getByText("Agent review started", { exact: true }).waitFor();
    await button("Board").click();
    await page
      .locator("[data-lane=review]")
      .getByText(demo + " work")
      .click();
    await page.getByRole("dialog").getByText("Reviewing", { exact: true }).waitFor();
    await button("Close").click();
    assert.equal(errors.length, 0);
    console.log("Browser checks passed");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
