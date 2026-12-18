const fs = require("node:fs");
const { build } = require("esbuild");
const common = {
  bundle: true,
  minifySyntax: true,
  legalComments: "inline",
  loader: { ".css": "text" },
  target: "es2022",
};
async function main() {
  await build({
    ...common,
    entryPoints: ["src/desktop.jsx"],
    outfile: "desktop/plugin.js",
    format: "esm",
    external: ["react", "@hermes/plugin-sdk"],
  });
  await build({
    ...common,
    entryPoints: ["src/dashboard.jsx"],
    outfile: "dashboard/dist/index.js",
    format: "iife",
    plugins: [
      {
        name: "host-react",
        setup(b) {
          b.onResolve({ filter: /^react$/ }, () => ({ path: "react", namespace: "sdk" }));
          b.onLoad({ filter: /.*/, namespace: "sdk" }, () => ({
            contents: "module.exports=window.__HERMES_PLUGIN_SDK__.React",
          }));
        },
      },
    ],
  });
  if (process.argv.includes("--preview")) {
    fs.mkdirSync(".test", { recursive: true });
    await build({ ...common, entryPoints: ["tests/host.jsx"], outfile: ".test/host.js" });
    fs.writeFileSync(
      ".test/index.html",
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#131416}</style><div id="root"></div><script src="/host.js"></script><script src="/plugin.js"></script>',
    );
    fs.copyFileSync("dashboard/dist/index.js", ".test/plugin.js");
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
