import React, { useLayoutEffect, useState } from "react";
import { OrbitApp } from "./workspace.jsx";

function rest(path, opts = {}) {
  return window.__HERMES_PLUGIN_SDK__.fetchJSON("/api/plugins/orbit-kanban" + path, {
    method: opts.method || "GET",
    ...(opts.body
      ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(opts.body) }
      : {}),
  });
}

// Dashboard publishes its theme as opaque hex layers, without Desktop's
// explicit color-scheme. Resolve native controls from the same background.
function dashboardScheme() {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  if (["dark", "light"].includes(root.dataset.hermesMode)) return root.dataset.hermesMode;
  const hex = style.getPropertyValue("--background-base").trim();
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return "inherit";
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((pair) => parseInt(pair, 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128 ? "dark" : "light";
}

function Dashboard() {
  const [colorScheme, setColorScheme] = useState(dashboardScheme);
  useLayoutEffect(() => {
    const sync = () => setColorScheme(dashboardScheme());
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "class", "data-hermes-mode"],
    });
    sync();
    return () => observer.disconnect();
  }, []);
  return (
    <div style={{ display: "contents", colorScheme }}>
      <OrbitApp rest={rest} web />
    </div>
  );
}
window.__HERMES_PLUGINS__.register("orbit-kanban", Dashboard);
