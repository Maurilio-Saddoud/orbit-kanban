import React from "react";
import { host, useValue } from "@hermes/plugin-sdk";
import { OrbitApp } from "./workspace.jsx";

function Page({ ctx }) {
  const connection = useValue(host.state.connectionId);
  const profile = useValue(host.state.profile);
  const scope = JSON.stringify([connection, profile]);
  const rest = (path, opts) => {
    if (scope !== JSON.stringify([host.state.connectionId.get(), host.state.profile.get()])) {
      throw Error("Hermes connection changed. Reopen Orbit.");
    }
    return ctx.rest(path, opts);
  };
  return <OrbitApp key={scope} rest={rest} openRepo={(url) => ctx.os.openExternal(url)} />;
}
export default {
  id: "orbit-kanban",
  name: "Orbit",
  description: "Plan project issues and hand off work to Hermes agents.",
  register(ctx) {
    const path = "/orbit";
    ctx.register({ area: "routes", id: "page", data: { path }, render: () => <Page ctx={ctx} /> });
    ctx.register({
      area: "sidebar.nav",
      id: "nav",
      order: 51,
      data: { path, label: "Orbit", codicon: "layout-panel-justify" },
    });
    ctx.register({
      area: "palette",
      id: "open",
      data: {
        id: "orbit.open",
        label: "Open Orbit",
        keywords: ["issues", "kanban", "board", "projects"],
        run: () => host.navigate(path),
      },
    });
  },
};
