// Exercise both packaged entries against the isolated test host and real Hermes API.
const { chromium } = require("playwright");
const { readFileSync } = require("node:fs");
const assert = require("node:assert/strict");
const desktop = readFileSync("desktop/plugin.js", "utf8");

async function loadDesktop(page) {
  // Mirrors Hermes Desktop's two external ESM imports using the preview host's React.
  await page.route("**/plugin.js", (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
  await page.route("**/react.mjs", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `
    const React=window.__HERMES_PLUGIN_SDK__.React;
    export default React;
    export const {useLayoutEffect,useState,useRef,useEffect,createElement,forwardRef}=React;
  `,
    }),
  );
  await page.route("**/sdk.mjs", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `
    export const host={state:{profile:{get:()=>"default"},connectionId:{get:()=>"local"}}}
    export const useValue=atom=>atom.get()
  `,
    }),
  );
  await page.route("**/desktop.mjs", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: desktop
        .replaceAll('"@hermes/plugin-sdk"', '"./sdk.mjs"')
        .replaceAll('from "react"', 'from "./react.mjs"'),
    }),
  );
}

async function applyTheme(page, web, mode) {
  await page.evaluate(
    ({ web, mode }) => {
      const root = document.documentElement;
      const dark = mode === "dark";
      if (web) {
        // Hermes Teal and Nous Blue dashboard layers
        root.style.setProperty("--background-base", dark ? "#041c1c" : "#E8F2FD");
        root.style.setProperty("--midground-base", dark ? "#ffe6cb" : "#0053FD");
        root.style.setProperty("--foreground-base", dark ? "#ffffff" : "#170d02");
      } else {
        root.dataset.hermesMode = mode;
        root.classList.toggle("dark", dark);
        root.style.colorScheme = mode;
        root.style.setProperty("--theme-background-seed", dark ? "#07071a" : "#f2f2f2");
        root.style.setProperty("--ui-base", dark ? "#f2f2f2" : "#171719");
        root.style.setProperty("--theme-card-seed", dark ? "#131325" : "#fafafa");
        root.style.setProperty("--theme-elevated-seed", dark ? "#0d0d1e" : "#fafafa");
        root.style.setProperty("--theme-sidebar-seed", dark ? "#0a0a1a" : "#eeeeee");
        root.style.setProperty("--theme-primary", dark ? "#8585ff" : "#0000f2");
        root.style.setProperty("--dt-primary-foreground", dark ? "#0e0e10" : "#f2f2f2");
      }
    },
    { web, mode },
  );
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    for (const web of [false, true]) {
      const page = await browser.newPage({
        viewport: { width: 1510, height: 900 },
        colorScheme: "dark",
      });
      const label = web ? "web" : "desktop";
      page.on("pageerror", (error) => console.error(error));
      page.setDefaultTimeout(4500);
      if (!web) await loadDesktop(page);
      await page.goto("http://127.0.0.1:5389/");
      await page.addStyleTag({
        content: "html,body,#root{height:100%}body{background:var(--background-base)}",
      });
      if (!web)
        await page.evaluate(async () => {
          const { default: plugin } = await import("/desktop.mjs");
          plugin.register({
            register(c) {
              if (c.area === "routes") window.__HERMES_PLUGINS__.register("orbit", c.render);
            },
            rest: (path) =>
              window.__HERMES_PLUGIN_SDK__.fetchJSON("/api/plugins/orbit-kanban" + path),
          });
        });
      await applyTheme(page, web, "light");
      const issue = page.getByText("Fix expired invite links", { exact: true });
      await issue.waitFor();
      await page.locator(".ob-root").screenshot({ path: ".test/" + label + "-light.png" });
      await issue.click();
      const comment = page.getByLabel("Comment", { exact: true });
      await comment.fill("Unsaved draft");
      for (const mode of ["light", "dark", "light"]) {
        await page.emulateMedia({ colorScheme: mode === "light" ? "dark" : "light" });
        await applyTheme(page, web, mode);
        await page.waitForFunction(
          (mode) => getComputedStyle(document.querySelector(".ob-root")).colorScheme === mode,
          mode,
        );
        const colors = await page.evaluate(async () => {
          // Cards animate hover fills; read the final frame of a theme transition.
          await Promise.all(
            document
              .querySelector(".ob-card")
              .getAnimations()
              .map((a) => a.finished),
          );
          const style = (selector) => getComputedStyle(document.querySelector(selector));
          return {
            base: style(".ob-root").backgroundColor,
            card: style(".ob-card").backgroundColor,
            dialog: style("dialog").backgroundColor,
            date: style('input[type="date"]').colorScheme,
          };
        });
        assert.equal(colors.date, mode);
        const light = mode === "light";
        for (const key of ["base", "card", "dialog"]) {
          const text = colors[key];
          const v = Number.parseFloat(text.match(/[\d.]+/)[0]);
          assert.equal(v > (text.startsWith("color(") ? 0.5 : 128), light, key + " " + text);
        }
        assert.equal(await comment.inputValue(), "Unsaved draft");
        await page.screenshot({ path: ".test/" + label + "-" + mode + "-issue.png" });
      }
      console.log(label + " live theme and draft preservation passed");
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
