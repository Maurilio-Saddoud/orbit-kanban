import React from "react";
import { createRoot } from "react-dom/client";
window.__HERMES_PLUGIN_SDK__ = {
  React,
  async fetchJSON(path, options) {
    const r = await fetch(path, options),
      v = await r.json();
    if (!r.ok) throw new Error(JSON.stringify(v.detail));
    return v;
  },
};
window.__HERMES_PLUGINS__ = {
  register(id, Page) {
    createRoot(document.getElementById("root")).render(<Page />);
  },
};
