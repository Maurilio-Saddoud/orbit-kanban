(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
    mod
  ));

  // sdk:react
  var require_react = __commonJS({
    "sdk:react"(exports, module) {
      module.exports = window.__HERMES_PLUGIN_SDK__.React;
    }
  });

  // src/dashboard.jsx
  var import_react6 = __toESM(require_react(), 1);

  // src/workspace.jsx
  var import_react5 = __toESM(require_react(), 1);

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var mergeClasses = (...classes) => classes.filter((className, index, array) => !!className && className.trim() !== "" && array.indexOf(className) === index).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );

  // node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var toPascalCase = (string) => {
    let camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var hasA11yProp = (props) => {
    for (let prop in props)
      if (prop.startsWith("aria-") || prop === "role" || prop === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Icon = (0, import_react.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest2
    }, ref) => (0, import_react.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...!children && !hasA11yProp(rest2) && { "aria-hidden": "true" },
        ...rest2
      },
      [
        ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    )
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var createLucideIcon = (iconName, iconNode) => {
    let Component = (0, import_react2.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(
          `lucide-${toKebabCase(toPascalCase(iconName))}`,
          `lucide-${iconName}`,
          className
        ),
        ...props
      })
    );
    return Component.displayName = toPascalCase(iconName), Component;
  };

  // node_modules/lucide-react/dist/esm/icons/activity.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode = [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
      }
    ]
  ], Activity = createLucideIcon("activity", __iconNode);

  // node_modules/lucide-react/dist/esm/icons/arrow-down-wide-narrow.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode2 = [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "M11 4h10", key: "1w87gc" }],
    ["path", { d: "M11 8h7", key: "djye34" }],
    ["path", { d: "M11 12h4", key: "q8tih4" }]
  ], ArrowDownWideNarrow = createLucideIcon("arrow-down-wide-narrow", __iconNode2);

  // node_modules/lucide-react/dist/esm/icons/box.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode3 = [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ], Box = createLucideIcon("box", __iconNode3);

  // node_modules/lucide-react/dist/esm/icons/calendar-clock.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode4 = [
    ["path", { d: "M16 14v2.2l1.6 1", key: "fo4ql5" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
    ["path", { d: "M3 10h5", key: "r794hk" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
  ], CalendarClock = createLucideIcon("calendar-clock", __iconNode4);

  // node_modules/lucide-react/dist/esm/icons/calendar-days.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode5 = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 14h.01", key: "6423bh" }],
    ["path", { d: "M12 14h.01", key: "1etili" }],
    ["path", { d: "M16 14h.01", key: "1gbofw" }],
    ["path", { d: "M8 18h.01", key: "lrp35t" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
    ["path", { d: "M16 18h.01", key: "kzsmim" }]
  ], CalendarDays = createLucideIcon("calendar-days", __iconNode5);

  // node_modules/lucide-react/dist/esm/icons/check.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode6 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Check = createLucideIcon("check", __iconNode6);

  // node_modules/lucide-react/dist/esm/icons/chevron-down.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode7 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], ChevronDown = createLucideIcon("chevron-down", __iconNode7);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode8 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], ChevronRight = createLucideIcon("chevron-right", __iconNode8);

  // node_modules/lucide-react/dist/esm/icons/circle-alert.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode9 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ], CircleAlert = createLucideIcon("circle-alert", __iconNode9);

  // node_modules/lucide-react/dist/esm/icons/circle-check.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode10 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ], CircleCheck = createLucideIcon("circle-check", __iconNode10);

  // node_modules/lucide-react/dist/esm/icons/circle-dashed.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode11 = [
    ["path", { d: "M10.1 2.182a10 10 0 0 1 3.8 0", key: "5ilxe3" }],
    ["path", { d: "M13.9 21.818a10 10 0 0 1-3.8 0", key: "11zvb9" }],
    ["path", { d: "M17.609 3.721a10 10 0 0 1 2.69 2.7", key: "1iw5b2" }],
    ["path", { d: "M2.182 13.9a10 10 0 0 1 0-3.8", key: "c0bmvh" }],
    ["path", { d: "M20.279 17.609a10 10 0 0 1-2.7 2.69", key: "1ruxm7" }],
    ["path", { d: "M21.818 10.1a10 10 0 0 1 0 3.8", key: "qkgqxc" }],
    ["path", { d: "M3.721 6.391a10 10 0 0 1 2.7-2.69", key: "1mcia2" }],
    ["path", { d: "M6.391 20.279a10 10 0 0 1-2.69-2.7", key: "1fvljs" }]
  ], CircleDashed = createLucideIcon("circle-dashed", __iconNode11);

  // node_modules/lucide-react/dist/esm/icons/circle-dot.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode12 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
  ], CircleDot = createLucideIcon("circle-dot", __iconNode12);

  // node_modules/lucide-react/dist/esm/icons/circle-pause.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode13 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "10", x2: "10", y1: "15", y2: "9", key: "c1nkhi" }],
    ["line", { x1: "14", x2: "14", y1: "15", y2: "9", key: "h65svq" }]
  ], CirclePause = createLucideIcon("circle-pause", __iconNode13);

  // node_modules/lucide-react/dist/esm/icons/circle-user-round.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode14 = [
    ["path", { d: "M18 20a6 6 0 0 0-12 0", key: "1qehca" }],
    ["circle", { cx: "12", cy: "10", r: "4", key: "1h16sb" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ], CircleUserRound = createLucideIcon("circle-user-round", __iconNode14);

  // node_modules/lucide-react/dist/esm/icons/circle.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode15 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Circle = createLucideIcon("circle", __iconNode15);

  // node_modules/lucide-react/dist/esm/icons/clock-3.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode16 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6h4", key: "135r8i" }]
  ], Clock3 = createLucideIcon("clock-3", __iconNode16);

  // node_modules/lucide-react/dist/esm/icons/columns-3.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode17 = [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ], Columns3 = createLucideIcon("columns-3", __iconNode17);

  // node_modules/lucide-react/dist/esm/icons/copy.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode18 = [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ], Copy = createLucideIcon("copy", __iconNode18);

  // node_modules/lucide-react/dist/esm/icons/ellipsis.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode19 = [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ], Ellipsis = createLucideIcon("ellipsis", __iconNode19);

  // node_modules/lucide-react/dist/esm/icons/file-text.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode20 = [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6"
      }
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ], FileText = createLucideIcon("file-text", __iconNode20);

  // node_modules/lucide-react/dist/esm/icons/gallery-vertical-end.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode21 = [
    ["path", { d: "M7 2h10", key: "nczekb" }],
    ["path", { d: "M5 6h14", key: "u2x4p" }],
    ["rect", { width: "18", height: "12", x: "3", y: "10", rx: "2", key: "l0tzu3" }]
  ], GalleryVerticalEnd = createLucideIcon("gallery-vertical-end", __iconNode21);

  // node_modules/lucide-react/dist/esm/icons/git-branch.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode22 = [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ], GitBranch = createLucideIcon("git-branch", __iconNode22);

  // node_modules/lucide-react/dist/esm/icons/inbox.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode23 = [
    ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
        key: "oot6mr"
      }
    ]
  ], Inbox = createLucideIcon("inbox", __iconNode23);

  // node_modules/lucide-react/dist/esm/icons/layers.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode24 = [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ], Layers = createLucideIcon("layers", __iconNode24);

  // node_modules/lucide-react/dist/esm/icons/list.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode25 = [
    ["path", { d: "M3 5h.01", key: "18ugdj" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 19h.01", key: "noohij" }],
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 19h13", key: "m83p4d" }]
  ], List = createLucideIcon("list", __iconNode25);

  // node_modules/lucide-react/dist/esm/icons/loader-circle.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode26 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], LoaderCircle = createLucideIcon("loader-circle", __iconNode26);

  // node_modules/lucide-react/dist/esm/icons/message-square.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode27 = [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ], MessageSquare = createLucideIcon("message-square", __iconNode27);

  // node_modules/lucide-react/dist/esm/icons/orbit.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode28 = [
    ["path", { d: "M20.341 6.484A10 10 0 0 1 10.266 21.85", key: "1enhxb" }],
    ["path", { d: "M3.659 17.516A10 10 0 0 1 13.74 2.152", key: "1crzgf" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
    ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }]
  ], Orbit = createLucideIcon("orbit", __iconNode28);

  // node_modules/lucide-react/dist/esm/icons/panel-left.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode29 = [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ], PanelLeft = createLucideIcon("panel-left", __iconNode29);

  // node_modules/lucide-react/dist/esm/icons/pen-line.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode30 = [
    ["path", { d: "M13 21h8", key: "1jsn5i" }],
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ], PenLine = createLucideIcon("pen-line", __iconNode30);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode31 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ], Plus = createLucideIcon("plus", __iconNode31);

  // node_modules/lucide-react/dist/esm/icons/refresh-cw.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode32 = [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ], RefreshCw = createLucideIcon("refresh-cw", __iconNode32);

  // node_modules/lucide-react/dist/esm/icons/search.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode33 = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ], Search = createLucideIcon("search", __iconNode33);

  // node_modules/lucide-react/dist/esm/icons/send.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode34 = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ], Send = createLucideIcon("send", __iconNode34);

  // node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode35 = [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }]
  ], SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode35);

  // node_modules/lucide-react/dist/esm/icons/square-check.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode36 = [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ], SquareCheck = createLucideIcon("square-check", __iconNode36);

  // node_modules/lucide-react/dist/esm/icons/tag.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode37 = [
    [
      "path",
      {
        d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
        key: "vktsd0"
      }
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
  ], Tag = createLucideIcon("tag", __iconNode37);

  // node_modules/lucide-react/dist/esm/icons/user-round-minus.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode38 = [
    ["path", { d: "M2 21a8 8 0 0 1 13.292-6", key: "bjp14o" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "M22 19h-6", key: "vcuq98" }]
  ], UserRoundMinus = createLucideIcon("user-round-minus", __iconNode38);

  // node_modules/lucide-react/dist/esm/icons/user-round.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode39 = [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ], UserRound = createLucideIcon("user-round", __iconNode39);

  // node_modules/lucide-react/dist/esm/icons/x.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var __iconNode40 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ], X = createLucideIcon("x", __iconNode40);

  // node_modules/lucide-react/dist/esm/lucide-react.js
  /**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */

  // src/ui.jsx
  var import_react3 = __toESM(require_react(), 1);

  // src/model.mjs
  var states = {
    triage: "Backlog",
    todo: "Waiting",
    ready: "Ready",
    running: "In progress",
    blocked: "Blocked",
    scheduled: "Scheduled",
    review: "In review",
    done: "Done"
  }, transitions = {
    triage: ["ready"],
    todo: ["triage"],
    ready: ["triage", "blocked", "review", "done"],
    running: [],
    blocked: ["ready", "triage", "done"],
    scheduled: ["ready"],
    review: ["ready", "triage", "done"],
    done: ["triage"]
  }, priorities = ["No priority", "Low", "Medium", "High", "Urgent"], colors = ["#a290ff", "#63b6ff", "#56caae", "#f1ac63", "#e17dba", "#ef8382", "#8c9cab"], start = `<!-- orbit:v1 -->
`, end = `
<!-- /orbit -->`;
  function unpack(body = "") {
    body = body ?? "";
    let index = body.lastIndexOf(start), raw = { brief: body, due: "", labels: "", checks: [] };
    if (index < 0 || !body.endsWith(end)) return raw;
    let lines = body.slice(index + start.length, -end.length).split(`
`), out = { ...raw, brief: body.slice(0, index).replace(/\n\n$/, "") };
    for (let line of lines)
      if (/^Due: \d{4}-\d{2}-\d{2}$/.test(line)) out.due = line.slice(5);
      else if (line.startsWith("Labels: ")) out.labels = line.slice(8);
      else if (/^- \[[ xX]\] /.test(line))
        out.checks.push({ text: line.slice(6), done: line[3] !== " " });
      else if (line !== "Acceptance criteria:") return raw;
    return out;
  }
  function labels(text) {
    return Array.from(
      new Set(
        text.split(",").map((l) => l.trim()).filter(Boolean)
      )
    );
  }
  function pack({ brief, due, labels: tags, checks }) {
    let list = checks.filter((i) => i.text.trim()), names = labels(tags).join(", "), lines = [
      due && "Due: " + due,
      names && "Labels: " + names,
      list.length ? "Acceptance criteria:" : "",
      ...list.map((i) => "- [" + (i.done ? "x" : " ") + "] " + i.text.trim())
    ].filter(Boolean);
    return lines.length ? (brief ? brief + `

` : "") + start + lines.join(`
`) + end : brief;
  }
  function day(offset = 0) {
    let d = /* @__PURE__ */ new Date();
    return d.setDate(d.getDate() + offset), [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
  }
  function dateLabel(date) {
    if (date === day()) return "Today";
    if (date === day(1)) return "Tomorrow";
    let d = /* @__PURE__ */ new Date(date + "T12:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: d.getFullYear() !== (/* @__PURE__ */ new Date()).getFullYear() ? "numeric" : void 0
    });
  }
  var shortId = (id) => id.replace(/^t_/, "#").toUpperCase(), tone = (str) => colors[Array.from(str || "").reduce((n, c) => n + c.codePointAt(0), 0) % colors.length];
  function priorityOptions(tasks) {
    let values = [
      ...new Set(tasks.map((t) => t.priority).filter((n) => Number.isInteger(n) && !priorities[n]))
    ];
    return [
      ...priorities.map((p, i) => [String(i), p]),
      ...values.sort((a, b) => b - a).map((n) => [String(n), "Priority " + n])
    ];
  }

  // src/ui.jsx
  function IconButton({ icon: Icon2, label, ...props }) {
    return /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "ob-icon", "aria-label": label, title: label, ...props }, /* @__PURE__ */ import_react3.default.createElement(Icon2, { size: 15 }));
  }
  function Status({ status }) {
    let Icon2 = {
      triage: CircleDashed,
      ready: Circle,
      running: LoaderCircle,
      review: CircleDot,
      blocked: CircleAlert,
      todo: CirclePause,
      scheduled: Clock3,
      done: CircleCheck
    }[status] || Circle;
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "ob-state ob-" + status, title: states[status] }, /* @__PURE__ */ import_react3.default.createElement(Icon2, { size: 15, strokeWidth: 2.4 }));
  }
  function Avatar({ name }) {
    return name ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "ob-avatar", style: { "--tone": tone(name) }, title: name }, (name.match(/[^ _-]+/g)?.length > 1 ? name.match(/[^ _-]+/g).slice(0, 2).map((word) => word[0]).join("") : name.slice(0, 2)).toUpperCase()) : /* @__PURE__ */ import_react3.default.createElement(CircleUserRound, { size: 18, className: "ob-muted", "aria-label": "Unassigned" });
  }
  function Priority({ value }) {
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "ob-pri", title: priorities[value] || "Priority " + value }, priorities[value] ? value === 4 ? /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { size: 15, color: "var(--ob-danger)" }) : value > 0 ? [1, 2, 3].map((n) => /* @__PURE__ */ import_react3.default.createElement("i", { key: n, style: { height: n * 3 + 2, opacity: n <= value ? 1 : 0.24 } })) : /* @__PURE__ */ import_react3.default.createElement(Ellipsis, { size: 14 }) : /* @__PURE__ */ import_react3.default.createElement("b", { className: "ob-rank" }, value));
  }
  function Modal({ children, label, close, wide = !1 }) {
    let ref = (0, import_react3.useRef)();
    return (0, import_react3.useEffect)(() => {
      let el = ref.current;
      return el.showModal(), el.querySelector("[data-focus]")?.focus(), () => el.close();
    }, []), /* @__PURE__ */ import_react3.default.createElement(
      "dialog",
      {
        ref,
        className: "ob-modal" + (wide ? " ob-wide" : ""),
        "aria-label": label,
        onCancel: (e) => {
          e.preventDefault(), close();
        },
        onClick: (e) => {
          if (e.target === ref.current) {
            let r = ref.current.getBoundingClientRect();
            (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) && close();
          }
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "ob-modal-head" }, label, /* @__PURE__ */ import_react3.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Close", icon: X, onClick: close })),
      children
    );
  }
  function ErrorLine({ error }) {
    return error ? /* @__PURE__ */ import_react3.default.createElement("div", { role: "alert", className: "ob-error" }, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { size: 15 }), error) : null;
  }
  function AgentOptions({ agents, current }) {
    return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "Unassigned"), current && !agents.includes(current) && /* @__PURE__ */ import_react3.default.createElement("option", { value: current }, current, " (offline)"), agents.map((a) => /* @__PURE__ */ import_react3.default.createElement("option", { key: a }, a)));
  }
  function ColorPicker({ color, colors: colors2, select }) {
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "ob-palette" }, colors2.map((c) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        "aria-label": "Use " + c,
        key: c,
        style: { backgroundColor: c },
        onClick: () => select(c)
      },
      color === c && /* @__PURE__ */ import_react3.default.createElement(Check, { size: 14 })
    )));
  }

  // src/forms.jsx
  var import_react4 = __toESM(require_react(), 1);
  function useAction() {
    let [busy, setBusy] = (0, import_react4.useState)(!1), [error, fail] = (0, import_react4.useState)("");
    return { busy, error, run: async (fn) => {
      if (!busy) {
        setBusy(!0), fail("");
        try {
          await fn();
        } catch (e) {
          fail(e.message || String(e));
        } finally {
          setBusy(!1);
        }
      }
    } };
  }
  function Footer({ error, busy, close, action, disabled = !1, children }) {
    return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(ErrorLine, { error }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-footer" }, children, /* @__PURE__ */ import_react4.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", disabled: busy, onClick: close }, "Cancel"), /* @__PURE__ */ import_react4.default.createElement("button", { type: "submit", className: "ob-primary", disabled: busy || disabled }, busy ? "Saving\u2026" : action)));
  }
  function Project({ project, api, close, finish, go }) {
    let [name, rename] = (0, import_react4.useState)(project?.name || ""), [description, describe] = (0, import_react4.useState)(project?.description || ""), [color, choose] = (0, import_react4.useState)(
      /^#[a-f0-9]{6}$/i.test(project?.color) ? project.color : colors[0]
    ), action = useAction();
    return /* @__PURE__ */ import_react4.default.createElement(Modal, { label: project ? "Edit project" : "New project", close }, /* @__PURE__ */ import_react4.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault(), action.run(async () => {
            let result = await api("/projects" + (project ? "/" + project.id : ""), {
              name,
              description,
              color
            });
            go(result.id), finish();
          });
        }
      },
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-content" }, /* @__PURE__ */ import_react4.default.createElement(
        "input",
        {
          className: "ob-big",
          required: !0,
          "data-focus": !0,
          "aria-label": "Project name",
          placeholder: "Project name",
          value: name,
          onChange: (e) => rename(e.target.value)
        }
      ), /* @__PURE__ */ import_react4.default.createElement(
        "textarea",
        {
          rows: 3,
          placeholder: "What is this project for?",
          "aria-label": "Project description",
          value: description,
          onChange: (e) => describe(e.target.value)
        }
      ), /* @__PURE__ */ import_react4.default.createElement(ColorPicker, { color, colors, select: choose })),
      /* @__PURE__ */ import_react4.default.createElement(
        Footer,
        {
          ...action,
          close,
          disabled: !name.trim(),
          action: project ? "Save changes" : "Create project"
        }
      )
    ));
  }
  function Move({ task, status, api, data, close, finish }) {
    let [note, write] = (0, import_react4.useState)(""), [reviewer, assign] = (0, import_react4.useState)(""), action = useAction(), required = status === "blocked" || status === "done" && task.status !== "review", hint = {
      ready: "Hermes can dispatch this issue as soon as its dependencies are complete.",
      review: "Hermes may dispatch the assigned reviewer automatically.",
      triage: task.status === "done" ? "Reopening may invalidate dependent work and stop its workers." : "Work stays paused until it is ready.",
      done: "Completing this issue can release dependent work.",
      blocked: "Work pauses until the issue is unblocked."
    }[status], label = {
      ready: "Move to Ready",
      review: "Request review",
      blocked: "Block issue",
      done: "Mark as done",
      triage: "Move to Backlog"
    }[status];
    return /* @__PURE__ */ import_react4.default.createElement(Modal, { label, close }, /* @__PURE__ */ import_react4.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault(), action.run(async () => {
            await api("/issues/" + task.id + "/move", {
              revision: task.revision,
              status,
              note,
              reviewer
            }), finish();
          });
        }
      },
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-content" }, /* @__PURE__ */ import_react4.default.createElement("h2", null, task.title), /* @__PURE__ */ import_react4.default.createElement("p", null, hint), status === "review" && /* @__PURE__ */ import_react4.default.createElement("select", { "aria-label": "Reviewer", value: reviewer, onChange: (e) => assign(e.target.value) }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "" }, "Keep current assignee"), data.agents.map((a) => /* @__PURE__ */ import_react4.default.createElement("option", { key: a }, a))), ["done", "review", "blocked"].includes(status) && /* @__PURE__ */ import_react4.default.createElement(
        "textarea",
        {
          "data-focus": !0,
          rows: 4,
          required,
          "aria-label": "Handoff note",
          placeholder: status === "blocked" ? "What is blocking this issue?" : status === "review" ? "What should the reviewer check?" : "Summarize the result and evidence\u2026",
          value: note,
          onChange: (e) => write(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react4.default.createElement(Footer, { ...action, action: label, close, disabled: required && !note.trim() })
    ));
  }
  function time(epoch) {
    return new Date(epoch * 1e3).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }
  function Thread({ detail, api, refresh, load }) {
    let [limit, expand] = (0, import_react4.useState)(5), [tab, select] = (0, import_react4.useState)("Comments"), [message, write] = (0, import_react4.useState)(""), { busy, error, run } = useAction(), send = () => run(async () => {
      await api("/issues/" + detail.id + "/comments", { body: message }), write(""), load(), refresh();
    });
    return /* @__PURE__ */ import_react4.default.createElement("section", { className: "ob-thread" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-tabs" }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", "aria-pressed": tab === "Comments", onClick: () => select("Comments") }, /* @__PURE__ */ import_react4.default.createElement(MessageSquare, { size: 14 }), "Comments ", detail.comments.length || ""), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", "aria-pressed": tab === "Activity", onClick: () => select("Activity") }, /* @__PURE__ */ import_react4.default.createElement(Activity, { size: 14 }), "Activity")), tab === "Comments" ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, detail.comments.length > limit && /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "ob-accent", onClick: () => expand(limit + 20) }, "Show earlier comments (", detail.comments.length - limit, ")"), detail.comments.slice(-limit).map((c) => /* @__PURE__ */ import_react4.default.createElement("div", { key: c.id, className: "ob-comment" }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement(Avatar, { name: c.author }), /* @__PURE__ */ import_react4.default.createElement("b", null, c.author), /* @__PURE__ */ import_react4.default.createElement("small", null, time(c.created_at))), /* @__PURE__ */ import_react4.default.createElement("p", null, c.body))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-compose" }, /* @__PURE__ */ import_react4.default.createElement(
      "textarea",
      {
        rows: 2,
        placeholder: "Leave a comment for the agent\u2026",
        "aria-label": "Comment",
        value: message,
        onChange: (e) => write(e.target.value),
        onKeyDown: (e) => {
          e.key === "Enter" && (e.metaKey || e.ctrlKey) && message.trim() && (e.preventDefault(), e.stopPropagation(), send());
        }
      }
    ), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        "aria-label": "Send comment",
        onClick: send,
        disabled: busy || !message.trim()
      },
      /* @__PURE__ */ import_react4.default.createElement(Send, { size: 15 })
    )), /* @__PURE__ */ import_react4.default.createElement(ErrorLine, { error })) : detail.events.slice(-100).reverse().map((event) => /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-event", key: event.id }, /* @__PURE__ */ import_react4.default.createElement("small", null, time(event.created_at)), /* @__PURE__ */ import_react4.default.createElement("span", null, event.kind.replaceAll("_", " "), " ", event.note && " \xB7 " + event.note))));
  }
  function Prop({ name, icon, children }) {
    return /* @__PURE__ */ import_react4.default.createElement("label", { className: "ob-prop" }, /* @__PURE__ */ import_react4.default.createElement("span", null, icon, name), import_react4.default.cloneElement(children, { "aria-label": name }));
  }
  function CheckList({ items, change, locked }) {
    let [draft, set] = (0, import_react4.useState)(""), add = () => {
      draft.trim() && (change([...items, { text: draft.trim(), done: !1 }]), set(""));
    };
    return /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-checks" }, /* @__PURE__ */ import_react4.default.createElement("h3", null, /* @__PURE__ */ import_react4.default.createElement(CircleCheck, { size: 15 }), "Acceptance criteria", " ", items.length > 0 && /* @__PURE__ */ import_react4.default.createElement("small", null, items.filter((i) => i.done).length, "/", items.length)), items.map((item, i) => /* @__PURE__ */ import_react4.default.createElement("div", { key: i, className: item.done ? "ob-checked" : "" }, /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        type: "checkbox",
        "aria-label": "Complete " + item.text,
        disabled: locked,
        checked: item.done,
        onChange: () => change(items.map((c, j) => j === i ? { ...c, done: !c.done } : c))
      }
    ), /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        "aria-label": "Criterion " + (i + 1),
        readOnly: locked,
        value: item.text,
        onChange: (e) => change(items.map((c, j) => j === i ? { ...c, text: e.target.value } : c))
      }
    ), !locked && /* @__PURE__ */ import_react4.default.createElement(
      IconButton,
      {
        label: "Remove criterion",
        icon: X,
        onClick: () => change(items.filter((_, j) => i !== j))
      }
    ))), locked ? !items.length && /* @__PURE__ */ import_react4.default.createElement("p", null, "No criteria specified.") : /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-new-check" }, /* @__PURE__ */ import_react4.default.createElement(Plus, { size: 15 }), /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        placeholder: "Add a criterion",
        "aria-label": "Add a criterion",
        value: draft,
        onChange: (e) => set(e.target.value),
        onKeyDown: (e) => {
          e.key === "Enter" && (e.preventDefault(), add());
        },
        onBlur: add
      }
    )));
  }
  function Issue({ init, api, refresh, move, finish, close, data }) {
    let id = init.id, path = "/issues/" + id, locked = init.status === "running" || !!init.current_run_id, [draft, edit] = (0, import_react4.useState)(() => ({
      title: "",
      brief: "",
      checks: [],
      due: "",
      labels: "",
      parents: [],
      ...init,
      priority: init.priority ?? 0,
      project_id: init.project_id || "",
      assignee: init.assignee || ""
    })), [detail, details] = (0, import_react4.useState)(null), [readError, readFail] = (0, import_react4.useState)(""), [copy, copied] = (0, import_react4.useState)(""), [discard, confirm] = (0, import_react4.useState)(!1), action = useAction(), sequence = (0, import_react4.useRef)(0), load = async () => {
      let n = ++sequence.current;
      try {
        let t = await api(path);
        n === sequence.current && (details(t), readFail(""));
      } catch (e) {
        n === sequence.current && readFail(e.message || String(e));
      }
    };
    (0, import_react4.useEffect)(() => {
      if (!id) return;
      load();
      let timer = setInterval(load, 12e3);
      return () => {
        sequence.current++, clearInterval(timer);
      };
    }, []);
    let change = (key, v) => {
      edit((d) => ({ ...d, [key]: v })), confirm(!1);
    }, field = (k) => ({ value: draft[k], onChange: (e) => change(k, e.target.value) }), changed = id ? ["title", "brief", "due", "labels", "assignee", "priority", "project_id"].some(
      (k) => (init[k] ?? "") !== draft[k]
    ) || JSON.stringify(init.checks) !== JSON.stringify(draft.checks) : !!(draft.title || draft.brief || draft.checks.length || draft.due || draft.labels), stale = detail && detail.revision !== init.revision, cancel = () => {
      action.busy || (changed && !discard ? confirm(!0) : close());
    }, project = data.projects.find((p) => p.id === draft.project_id), parents = detail?.parents ?? draft.parents, connect = (parent, remove = !1) => {
      if (!id) {
        change("parents", remove ? parents.filter((p) => p !== parent) : [...parents, parent]);
        return;
      }
      action.run(async () => {
        await api(path + "/links", { parent, remove }), await load(), refresh();
      });
    }, body = pack(draft), save = (e) => {
      e.preventDefault(), !(locked || stale || !draft.title.trim()) && action.run(async () => {
        let { title, priority, assignee, project_id, status } = draft;
        await api(id ? path : "/issues", {
          title,
          priority,
          assignee,
          project_id,
          body,
          ...id ? { revision: init.revision } : { status, parents }
        }), finish();
      });
    }, handoff = async () => {
      try {
        let dep = parents.map(
          (pid) => pid + " " + (data.tasks.find((t) => t.id === pid)?.title || "")
        ), text = [
          draft.title,
          id,
          project?.name,
          body.replace(/<!-- \/?orbit:v1 -->|<!-- \/orbit -->/g, "").trim(),
          dep.length ? "Depends on " + dep.join(", ") : "",
          detail?.result || detail?.summary
        ].filter(Boolean).join(`

`);
        await navigator.clipboard.writeText(text), copied("Copied");
      } catch {
        copied("Clipboard unavailable");
      }
      setTimeout(() => copied(""), 2e3);
    };
    return /* @__PURE__ */ import_react4.default.createElement(Modal, { label: id ? shortId(id) : "New issue", wide: !0, close: cancel }, /* @__PURE__ */ import_react4.default.createElement(
      "form",
      {
        onSubmit: save,
        onKeyDown: (e) => {
          e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.defaultPrevented && (e.preventDefault(), e.currentTarget.requestSubmit());
        }
      },
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-issue" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-body" }, /* @__PURE__ */ import_react4.default.createElement(
        "textarea",
        {
          "data-focus": !id || void 0,
          rows: 1,
          required: !0,
          className: "ob-big",
          placeholder: "Issue title",
          "aria-label": "Issue title",
          readOnly: locked,
          ...field("title")
        }
      ), /* @__PURE__ */ import_react4.default.createElement("h3", null, /* @__PURE__ */ import_react4.default.createElement(FileText, { size: 15 }), "Agent brief", /* @__PURE__ */ import_react4.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", onClick: handoff }, /* @__PURE__ */ import_react4.default.createElement(Copy, { size: 13 }), copy || "Copy brief")), /* @__PURE__ */ import_react4.default.createElement(
        "textarea",
        {
          className: "ob-brief",
          rows: 5,
          readOnly: locked,
          "aria-label": "Agent brief",
          placeholder: "Describe the outcome, relevant files or links, and constraints for the agent\u2026",
          ...field("brief")
        }
      ), /* @__PURE__ */ import_react4.default.createElement(CheckList, { items: draft.checks, change: (v) => change("checks", v), locked }), detail && (detail.result || detail.summary || detail.last_failure_error) && /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-result" }, /* @__PURE__ */ import_react4.default.createElement("h3", null, detail.result ? "Result" : detail.summary ? "Latest update" : "Last error"), /* @__PURE__ */ import_react4.default.createElement("p", null, detail.result || detail.summary || detail.last_failure_error)), detail && /* @__PURE__ */ import_react4.default.createElement(Thread, { detail, api, refresh, load }), /* @__PURE__ */ import_react4.default.createElement(ErrorLine, { error: readError })), /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-props" }, /* @__PURE__ */ import_react4.default.createElement("h3", null, "Properties"), /* @__PURE__ */ import_react4.default.createElement(Prop, { name: "Status", icon: /* @__PURE__ */ import_react4.default.createElement(Status, { status: draft.status }) }, /* @__PURE__ */ import_react4.default.createElement(
        "select",
        {
          disabled: locked || !!(id && (changed || stale)),
          value: draft.status,
          onChange: (e) => id ? move(init, e.target.value) : change("status", e.target.value)
        },
        (id ? [init.status, ...transitions[init.status] || []] : ["triage", "ready"]).map((s) => /* @__PURE__ */ import_react4.default.createElement("option", { key: s, value: s }, states[s]))
      )), /* @__PURE__ */ import_react4.default.createElement(Prop, { name: "Assignee", icon: /* @__PURE__ */ import_react4.default.createElement(UserRound, null) }, /* @__PURE__ */ import_react4.default.createElement("select", { disabled: locked, ...field("assignee") }, /* @__PURE__ */ import_react4.default.createElement(AgentOptions, { agents: data.agents, current: draft.assignee }))), /* @__PURE__ */ import_react4.default.createElement(Prop, { name: "Priority", icon: /* @__PURE__ */ import_react4.default.createElement(Priority, { value: draft.priority }) }, /* @__PURE__ */ import_react4.default.createElement(
        "select",
        {
          disabled: locked,
          value: draft.priority,
          onChange: (e) => change("priority", Number(e.target.value))
        },
        priorityOptions([...data.tasks, draft]).map(([i, p]) => /* @__PURE__ */ import_react4.default.createElement("option", { key: p, value: i }, p))
      )), /* @__PURE__ */ import_react4.default.createElement(Prop, { name: "Project", icon: /* @__PURE__ */ import_react4.default.createElement(Box, null) }, /* @__PURE__ */ import_react4.default.createElement(
        "select",
        {
          disabled: locked || !!(id && init.project_id && data.projects.find((p) => p.id === init.project_id)?.primary_path),
          ...field("project_id")
        },
        /* @__PURE__ */ import_react4.default.createElement("option", { value: "" }, "No project"),
        draft.project_id && !project && /* @__PURE__ */ import_react4.default.createElement("option", { value: draft.project_id }, draft.project_id),
        data.projects.map((p) => /* @__PURE__ */ import_react4.default.createElement(
          "option",
          {
            key: p.id,
            disabled: !!(id && p.primary_path && p.id !== init.project_id),
            value: p.id
          },
          p.name
        ))
      )), /* @__PURE__ */ import_react4.default.createElement(Prop, { name: "Due date", icon: /* @__PURE__ */ import_react4.default.createElement(CalendarDays, null) }, /* @__PURE__ */ import_react4.default.createElement("input", { type: "date", disabled: locked, ...field("due") })), /* @__PURE__ */ import_react4.default.createElement(Prop, { name: "Labels", icon: /* @__PURE__ */ import_react4.default.createElement(Tag, null) }, /* @__PURE__ */ import_react4.default.createElement(
        "input",
        {
          readOnly: locked,
          placeholder: "Add labels\u2026",
          title: "Separate labels with commas",
          ...field("labels")
        }
      )), locked ? /* @__PURE__ */ import_react4.default.createElement("p", null, "Agent working. Leave a comment while the brief is locked.") : changed && id ? /* @__PURE__ */ import_react4.default.createElement("p", null, "Save edits before changing status.") : ["ready", "review"].includes(draft.status) && /* @__PURE__ */ import_react4.default.createElement("p", null, "Hermes can dispatch assigned work automatically."), project?.primary_path ? /* @__PURE__ */ import_react4.default.createElement("p", null, "Project repository \xB7 ", project.primary_path) : id && init.workspace_kind !== "scratch" && /* @__PURE__ */ import_react4.default.createElement("p", null, "Changing the project keeps the current agent workspace."), /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-deps" }, /* @__PURE__ */ import_react4.default.createElement("h3", null, /* @__PURE__ */ import_react4.default.createElement(GitBranch, { size: 14 }), "Depends on"), parents.map((pid) => {
        let t = data.tasks.find((t2) => t2.id === pid);
        return /* @__PURE__ */ import_react4.default.createElement("div", { key: pid }, /* @__PURE__ */ import_react4.default.createElement(Status, { status: t?.status }), /* @__PURE__ */ import_react4.default.createElement("span", { title: pid }, t?.title || pid), draft.status === "triage" && !locked && /* @__PURE__ */ import_react4.default.createElement(
          IconButton,
          {
            icon: X,
            label: "Remove dependency",
            onClick: () => connect(pid, !0)
          }
        ));
      }), (!id || draft.status === "triage") && !locked ? /* @__PURE__ */ import_react4.default.createElement(
        "select",
        {
          disabled: action.busy,
          value: "",
          "aria-label": "Add dependency",
          onChange: (e) => connect(e.target.value)
        },
        /* @__PURE__ */ import_react4.default.createElement("option", { value: "", disabled: !0 }, "+ Add dependency"),
        data.tasks.filter((t) => t.id !== id && !parents.includes(t.id)).map((t) => /* @__PURE__ */ import_react4.default.createElement("option", { key: t.id, value: t.id }, shortId(t.id), " \xB7 ", t.title))
      ) : !parents.length && /* @__PURE__ */ import_react4.default.createElement("p", null, "None"), id && draft.status === "triage" && /* @__PURE__ */ import_react4.default.createElement("p", null, "Dependency edits save immediately.")), detail && /* @__PURE__ */ import_react4.default.createElement("details", null, /* @__PURE__ */ import_react4.default.createElement("summary", null, "Agent workspace"), /* @__PURE__ */ import_react4.default.createElement("p", null, detail.workspace_path || detail.workspace_kind), /* @__PURE__ */ import_react4.default.createElement("p", null, detail.id, " \xB7 ", time(detail.created_at))))),
      stale && /* @__PURE__ */ import_react4.default.createElement(ErrorLine, { error: "Updated in Hermes. Copy any unsaved text and reopen the issue." }),
      discard ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-footer" }, "Discard unsaved edits?", /* @__PURE__ */ import_react4.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", onClick: () => confirm(!1) }, "Keep editing"), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", onClick: close }, "Discard")) : locked ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "ob-footer" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", onClick: close }, "Close")) : /* @__PURE__ */ import_react4.default.createElement(
        Footer,
        {
          ...action,
          close: cancel,
          action: id ? "Save changes" : draft.status === "ready" ? "Create ready issue" : "Create issue",
          disabled: !draft.title.trim() || stale || !!(id && !changed)
        },
        id && !changed && !stale && transitions[init.status]?.includes("ready") && /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "ob-accent", onClick: () => move(init, "ready") }, "Move to Ready")
      )
    ));
  }

  // src/style.css
  var style_default = `/* Hermes resolves manual, system and custom themes on the document root.
   Inherit the rendered scheme, including for native form controls. */
.ob-root {
  color-scheme: inherit;
  --ob-base: var(
    --portal-page-background,
    var(--theme-background-seed, var(--background-base, light-dark(#f6f7fa, #131418)))
  );
  --ob-side: var(
    --portal-page-sidebar-background,
    var(--theme-sidebar-seed, color-mix(in srgb, var(--ob-base) 97%, var(--ob-bright)))
  );
  --ob-card: var(
    --theme-card-seed,
    light-dark(
      color-mix(in srgb, var(--ob-base) 24%, white),
      color-mix(in srgb, var(--ob-base) 94%, var(--ob-bright))
    )
  );
  --ob-dialog: var(--portal-surface-elevated, var(--theme-elevated-seed, var(--ob-card)));
  --ob-bright: var(--ui-base, var(--foreground-base, light-dark(#171719, #f2f2f6)));
  --ob-text: var(--ui-text-primary, color-mix(in srgb, var(--ob-bright) 91%, var(--ob-base)));
  --ob-dim: color-mix(in srgb, var(--ob-bright) 76%, var(--ob-base));
  --ob-muted: color-mix(in srgb, var(--ob-bright) 67%, var(--ob-base));
  --ob-field: color-mix(in srgb, var(--ob-bright) 3%, var(--ob-base));
  --ob-lift: color-mix(in srgb, var(--ob-bright) 8%, var(--ob-base));
  --ob-line: var(--ui-stroke-secondary, color-mix(in srgb, var(--ob-bright) 14%, transparent));
  --ob-edge: color-mix(in srgb, var(--ob-bright) 23%, transparent);
  --ob-faint: color-mix(in srgb, var(--ob-bright) 3%, transparent);
  --ob-soft: color-mix(in srgb, var(--ob-bright) 6%, transparent);
  --ob-button: var(--theme-primary, var(--midground-base, light-dark(#5945ca, #a99df9)));
  --ob-button-text: var(--dt-primary-foreground, var(--ob-base));
  --ob-accent: color-mix(in srgb, var(--ob-button) 76%, var(--ob-bright));
  --ob-active: color-mix(in srgb, var(--ob-accent) 12%, var(--ob-card));
  --ob-danger: light-dark(#b63439, #fb928f);
  font:
    13px/1.5 -apple-system,
    BlinkMacSystemFont,
    "Inter",
    "Segoe UI",
    sans-serif;
  letter-spacing: -0.008em;
  color: var(--ob-text);
  background: var(--ob-base);
  isolation: isolate;
  position: relative;
  display: flex;
  height: 100%;
  width: 100%;
  overflow: hidden;
  container: orbit / inline-size;
  text-align: left;
  -webkit-app-region: no-drag;
}
.ob-root[data-web="true"] {
  height: calc(100dvh - 100px);
  min-height: 450px;
  border: 1px solid var(--ob-line);
  border-radius: 12px;
}
.ob-root * {
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--ob-bright) 22%, transparent) transparent;
}
.ob-root :is(button, input, select, textarea) {
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  background: transparent;
  min-width: 0;
  outline: none;
  box-shadow: none;
  text-transform: none;
  border: 1px solid transparent;
  margin: 0;
}
.ob-root button,
.ob-sort,
.ob-board-picker,
.ob-search,
.ob-quiet {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  white-space: nowrap;
  border-radius: 7px;
  cursor: pointer;
  padding: 6px 10px;
  transition:
    background 0.12s,
    border-color 0.12s;
}
.ob-root button:disabled,
.ob-root select:disabled {
  opacity: 0.55;
  cursor: default;
}
.ob-root button:enabled:hover,
.ob-sort:hover,
.ob-board-picker:hover {
  background: var(--ob-lift);
  color: var(--ob-bright);
}
.ob-root :is(button, summary):focus-visible,
.ob-root :is(input, select, textarea):focus,
.ob-root label:focus-within:is(.ob-search, .ob-sort, .ob-board-picker) {
  outline: 1px solid var(--ob-accent);
  outline-offset: 1px;
}
.ob-root :is(select, input, textarea) {
  border-radius: 6px;
  padding: 7px 9px;
  background: var(--ob-field);
  border-color: var(--ob-line);
}
.ob-root input::placeholder,
.ob-root textarea::placeholder {
  color: var(--ob-muted);
}
.ob-root select {
  cursor: pointer;
  appearance: auto;
}
.ob-root option {
  background: var(--ob-card);
  color: var(--ob-text);
}
.ob-root svg {
  flex: none;
  display: block;
}
.ob-root :is(h1, h2, h3, p) {
  margin: 0;
  line-height: 1.45;
  letter-spacing: -0.01em;
}
.ob-root h1 {
  font-size: 15px;
  font-weight: 600;
  color: var(--ob-bright);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ob-root h2 {
  font-size: 18px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.ob-root small {
  font-size: 12px;
  font-weight: 400;
  color: var(--ob-muted);
  font-variant-numeric: tabular-nums;
}
.ob-root kbd {
  border: 1px solid var(--ob-line);
  border-radius: 4px;
  line-height: 16px;
  min-width: 16px;
  font-family: inherit;
  font-size: 11px;
  padding: 0 4px;
  text-align: center;
  opacity: 0.8;
}
.ob-grow {
  flex: 1;
}
.ob-root .ob-primary {
  background: var(--ob-button);
  color: var(--ob-button-text);
  border-color: #ffffff20;
  font-weight: 550;
  box-shadow:
    inset 0 1px #ffffff17,
    0 1px 3px #0003;
}
.ob-root .ob-primary:enabled:hover {
  color: var(--ob-button-text);
  background: color-mix(in srgb, var(--ob-button) 92%, black);
}
.ob-root .ob-icon {
  height: 25px;
  width: 25px;
  padding: 0;
  color: var(--ob-dim);
  flex: none;
}
.ob-root .ob-accent {
  color: var(--ob-accent);
}
.ob-muted {
  color: var(--ob-muted);
}
.ob-side {
  background: var(--ob-side);
  width: 205px;
  border-right: 1px solid var(--ob-line);
  display: flex;
  flex: none;
  flex-direction: column;
  padding: 0 11px 12px;
}
.ob-brand,
.ob-section,
.ob-top,
.ob-toolbar,
.ob-lane-head,
.ob-meta,
.ob-key,
.ob-filters,
.ob-modal-head,
.ob-footer,
.ob-tabs,
.ob-root h3,
.ob-checks > div,
.ob-deps > div,
.ob-comment > div,
.ob-event,
.ob-palette,
.ob-error {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ob-brand {
  height: 64px;
  padding: 0 5px 0 9px;
  flex: none;
}
.ob-brand > svg {
  color: var(--ob-accent);
}
.ob-brand strong {
  font-size: 17px;
  letter-spacing: -0.035em;
  color: var(--ob-bright);
  font-weight: 650;
}
.ob-scroll {
  flex: 1;
  overflow-y: auto;
}
.ob-root .ob-link {
  display: flex;
  width: 100%;
  gap: 10px;
  justify-content: start;
  padding: 7px 9px;
  margin: 2px 0;
  color: var(--ob-text);
  font-weight: 475;
}
.ob-root .ob-link.ob-selected {
  background: var(--ob-lift);
  color: var(--ob-bright);
}
.ob-link > span:not(.ob-avatar),
.ob-board-picker > span,
.ob-project-name span,
.ob-tag,
.ob-deps > div > span:nth-child(2) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  flex: 1;
}
.ob-link > svg {
  width: 16px;
  height: 16px;
}
.ob-link small {
  margin-left: auto;
  font-size: 11px;
}
.ob-section {
  margin: 22px 0 5px;
  padding: 0 4px 0 10px;
  font-size: 11px;
  height: 24px;
  font-weight: 550;
  color: var(--ob-muted);
  letter-spacing: 0.02em;
}
.ob-root .ob-quiet {
  font-size: 12px;
  color: var(--ob-dim);
}
.ob-board-picker,
.ob-sort {
  position: relative;
  color: var(--ob-dim);
}
.ob-board-picker {
  border: 1px solid var(--ob-line);
  font-size: 12px;
  min-height: 34px;
  margin-top: 12px;
}
.ob-root :is(.ob-sort, .ob-board-picker) select {
  position: absolute;
  inset: 0;
  opacity: 0;
  width: 100%;
}
.ob-main {
  flex: 1;
  min-width: 0;
  background: var(--ob-base);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ob-top {
  min-height: 64px;
  padding: 0 22px;
  gap: 12px;
  border-bottom: 1px solid var(--ob-line);
}
.ob-crumb {
  display: flex;
  align-items: center;
  color: var(--ob-muted);
  gap: 10px;
}
.ob-search {
  border: 1px solid var(--ob-line);
  padding: 0 8px;
  color: var(--ob-muted);
  background: var(--ob-side);
  height: 32px;
  cursor: text;
}
.ob-root .ob-search input {
  width: 118px;
  padding: 0;
  outline: none;
  border: none;
  background: none;
  color: var(--ob-text);
  font-size: 12px;
}
.ob-toolbar {
  padding: 0 20px;
  min-height: 50px;
  gap: 4px;
  color: var(--ob-dim);
  font-size: 12px;
  border-bottom: 1px solid var(--ob-line);
}
.ob-toolbar button,
.ob-tabs button {
  padding: 4px 9px;
  min-height: 28px;
}
.ob-root button[aria-pressed="true"],
.ob-root button[aria-expanded="true"] {
  color: var(--ob-bright);
  background: var(--ob-lift);
  border-color: var(--ob-line);
}
.ob-filters,
.ob-hint {
  padding: 9px 22px;
  color: var(--ob-dim);
  font-size: 12px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--ob-line);
}
.ob-filters select {
  max-width: 150px;
  padding: 4px 6px;
}
.ob-board {
  display: flex;
  gap: 14px;
  padding: 12px 20px 20px;
  flex: 1;
  min-height: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
}
.ob-column {
  flex: 1 0 222px;
  min-width: 0;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
}
.ob-over {
  background: var(--ob-active);
  box-shadow: 0 0 0 1px var(--ob-accent);
}
.ob-lane-head {
  font-size: 13px;
  font-weight: 550;
  min-height: 41px;
  padding: 0 4px 0 5px;
  margin-bottom: 4px;
}
.ob-lane-head small {
  font-size: 11px;
  line-height: 18px;
  color: var(--ob-dim);
  background: var(--ob-soft);
  border-radius: 5px;
  padding: 0 6px;
}
.ob-state {
  color: var(--ob-dim);
  display: inline-flex;
}
.ob-ready {
  color: light-dark(#2163be, #6ea9ff);
}
.ob-running,
.ob-today {
  color: light-dark(#8b5404, #efb958);
}
.ob-review {
  color: light-dark(#7845be, #bc96ff);
}
.ob-done {
  color: light-dark(#14775a, #62cfab);
}
.ob-blocked,
.ob-late {
  color: var(--ob-danger);
}
.ob-stack,
.ob-list {
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 2px;
}
.ob-root .ob-card {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: none;
  text-align: left;
  padding: 13px 14px 12px;
  align-items: stretch;
  justify-content: start;
  gap: 8px;
  background: var(--ob-card);
  border: 1px solid var(--ob-line);
  box-shadow: 0 2px 3px #0001;
  border-radius: 10px;
  white-space: normal;
}
.ob-root .ob-card:hover {
  background: var(--ob-lift);
  border-color: var(--ob-edge);
}
.ob-key {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--ob-dim);
  height: 18px;
  gap: 7px;
}
.ob-pri {
  display: inline-flex;
  align-items: end;
  justify-content: center;
  width: 15px;
  gap: 2px;
  color: var(--ob-dim);
}
.ob-pri i {
  display: block;
  width: 3px;
  border-radius: 1px;
  background: currentColor;
}
.ob-who {
  position: absolute;
  top: 12px;
  right: 13px;
}
.ob-avatar,
.ob-tag {
  --ob-tone-text: light-dark(
    color-mix(in srgb, var(--tone) 48%, black),
    color-mix(in srgb, var(--tone) 66%, white)
  );
}
.ob-avatar {
  width: 20px;
  height: 20px;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: var(--ob-tone-text);
  background: color-mix(in srgb, var(--tone) 18%, var(--ob-card));
  border: 1px solid color-mix(in srgb, var(--tone) 25%, transparent);
  font-size: 9px;
  line-height: 1;
  font-weight: 650;
  letter-spacing: 0;
}
.ob-title {
  font-size: 14px;
  font-weight: 525;
  line-height: 1.42;
  letter-spacing: -0.01em;
  color: var(--ob-bright);
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.ob-tags {
  display: flex;
  gap: 5px;
  align-items: center;
  min-width: 0;
  color: var(--ob-dim);
  font-size: 11px;
}
.ob-tag {
  width: fit-content;
  flex: initial;
  font-size: 11px;
  color: var(--ob-tone-text);
  border-radius: 5px;
  background: color-mix(in srgb, var(--tone) 12%, transparent);
  padding: 2px 6px;
}
.ob-meta {
  color: var(--ob-dim);
  gap: 8px;
  font-size: 11px;
  flex-wrap: wrap;
  margin-top: 3px;
  min-width: 0;
}
.ob-meta:not(:has(> span:not(.ob-grow))) {
  display: none;
}
.ob-meta > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.ob-meta svg {
  width: 13px;
  height: 13px;
}
.ob-project-name {
  max-width: 55%;
  min-width: 0;
  flex: 1 1 36px;
}
.ob-project-name + .ob-grow {
  display: none;
}
.ob-root .ob-add,
.ob-none {
  padding: 12px;
  color: var(--ob-muted);
  border-radius: 9px;
  font-size: 12px;
  line-height: 18px;
  background: var(--ob-faint);
  border: 1px dashed var(--ob-edge);
  text-align: center;
}
.ob-none {
  border: 1px solid var(--ob-line);
  color: var(--ob-muted);
}
.ob-list {
  gap: 0;
  padding: 0;
  flex: 1;
  overflow: auto;
}
.ob-root .ob-row {
  flex-direction: row;
  align-items: center;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--ob-line);
  padding: 12px 24px;
  gap: 14px;
  border-radius: 0;
}
.ob-row .ob-who {
  position: static;
  order: 5;
}
.ob-row .ob-title {
  font-size: 13px;
  flex: 1;
  -webkit-line-clamp: 1;
}
.ob-row .ob-tags {
  max-width: 20%;
}
.ob-row .ob-meta {
  width: 26%;
  margin: 0;
}
.ob-row .ob-key {
  width: 92px;
}
.ob-reveal,
.ob-root[data-nav="false"] .ob-side,
.ob-root .ob-scrim {
  display: none;
}
.ob-root[data-nav="false"] .ob-reveal {
  display: flex;
}
.ob-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin: auto;
  gap: 14px;
  color: var(--ob-dim);
  padding: 24px;
}
.ob-empty > svg {
  color: var(--ob-accent);
}
.ob-empty button {
  border: 1px solid var(--ob-line);
}
.ob-error {
  font-size: 12px;
  padding: 9px 18px;
  color: var(--ob-danger);
  background: color-mix(in srgb, var(--ob-danger) 8%, transparent);
  overflow-wrap: anywhere;
}
.ob-modal {
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 0;
  width: min(465px, 94vw);
  max-height: 92dvh;
  border: 1px solid var(--ob-edge);
  border-radius: 15px;
  color: var(--ob-text);
  background: var(--ob-dialog);
  box-shadow:
    0 35px 95px #0008,
    0 5px 15px #0003;
  overflow: hidden;
  font: inherit;
}
.ob-modal[open] {
  display: flex;
  flex-direction: column;
}
.ob-modal::backdrop {
  background: light-dark(#10152a42, #08090dc4);
  backdrop-filter: blur(3px);
}
.ob-modal.ob-wide {
  width: min(940px, 95vw);
}
.ob-modal form {
  display: flex;
  flex-direction: column;
  min-height: 0;
  margin: 0;
}
.ob-modal-head,
.ob-footer {
  flex: none;
  min-height: 50px;
  border-bottom: 1px solid var(--ob-line);
  padding: 9px 19px;
  color: var(--ob-dim);
  font-weight: 500;
}
.ob-footer {
  border-top: 1px solid var(--ob-line);
  border-bottom: 0;
  font-size: 13px;
  min-height: 60px;
  background: var(--ob-field);
}
.ob-content,
.ob-body,
.ob-props {
  padding: 24px;
  display: flex;
  gap: 15px;
  flex-direction: column;
  min-width: 0;
  overflow: auto;
}
.ob-content p,
.ob-props p,
.ob-props details {
  font-size: 12px;
  color: var(--ob-dim);
  overflow-wrap: anywhere;
}
.ob-root textarea {
  resize: vertical;
  line-height: 1.6;
  field-sizing: content;
  min-height: 60px;
}
.ob-root .ob-big {
  color: var(--ob-bright);
  font-size: 23px;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.35;
  background: none;
  border: none;
  outline: 0;
  padding: 1px 0;
  min-height: 34px;
  max-height: 180px;
  resize: none;
  border-radius: 0;
  flex: none;
  width: 100%;
}
.ob-palette button {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  color: #15161a;
  padding: 0;
}
.ob-issue {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 285px;
  min-height: 0;
  overflow: hidden;
}
.ob-body {
  padding: 24px 30px;
  gap: 16px;
  min-height: 0;
}
.ob-body > * {
  flex: none;
}
.ob-root h3 {
  font-weight: 550;
  font-size: 13px;
  color: var(--ob-text);
}
.ob-root h3 > svg {
  color: var(--ob-dim);
}
.ob-root h3 button {
  font-size: 12px;
  font-weight: 450;
  padding: 4px 7px;
  color: var(--ob-dim);
}
.ob-root .ob-brief {
  padding: 12px 13px;
  min-height: 116px;
  background: var(--ob-base);
  margin-top: -9px;
  max-height: 42vh;
  line-height: 1.65;
  font-size: 14px;
  border-radius: 9px;
}
.ob-checks h3,
.ob-deps h3 {
  margin-bottom: 8px;
}
.ob-checks > div {
  gap: 6px;
  min-height: 30px;
}
.ob-checks input[type="checkbox"] {
  appearance: auto;
  accent-color: var(--ob-button);
  width: 15px;
  height: 15px;
  cursor: pointer;
  padding: 0;
}
.ob-checks input:not([type="checkbox"]) {
  flex: 1;
  background: none;
  padding: 3px 4px;
  border: none;
}
.ob-checked input {
  text-decoration: line-through;
  color: var(--ob-dim);
}
.ob-new-check {
  color: var(--ob-dim);
}
.ob-props {
  gap: 9px;
  background: var(--ob-field);
  border-left: 1px solid var(--ob-line);
  padding: 24px 18px;
}
.ob-props h3 {
  margin-bottom: 7px;
}
.ob-prop {
  display: grid;
  grid-template-columns: 91px minmax(0, 1fr);
  align-items: center;
  gap: 4px;
  font-size: 12px;
}
.ob-prop > span {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--ob-dim);
}
.ob-prop svg {
  width: 15px;
  height: 15px;
}
.ob-prop :is(select, input),
.ob-deps select {
  width: 100%;
  border-color: transparent;
  padding: 6px 5px;
  background: var(--ob-faint);
  color: var(--ob-bright);
  text-overflow: ellipsis;
}
.ob-prop :is(select, input):hover,
.ob-deps select:hover {
  background: var(--ob-lift);
}
.ob-deps,
.ob-thread,
.ob-props details {
  border-top: 1px solid var(--ob-line);
  padding-top: 16px;
  margin-top: 9px;
}
.ob-deps > div {
  margin-bottom: 6px;
  font-size: 12px;
}
.ob-deps select {
  font-size: 12px;
  color: var(--ob-dim);
}
.ob-deps p,
.ob-props details p {
  margin-top: 7px;
}
.ob-props summary {
  cursor: pointer;
}
.ob-tabs {
  gap: 4px;
  color: var(--ob-dim);
  margin-bottom: 14px;
  font-size: 12px;
}
.ob-comment {
  margin-bottom: 14px;
}
.ob-comment p,
.ob-result p {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin-top: 6px;
  line-height: 1.6;
}
.ob-result {
  padding: 14px;
  border-radius: 9px;
  background: var(--ob-active);
  border: 1px solid var(--ob-line);
}
.ob-result p {
  max-height: 220px;
  overflow: auto;
}
.ob-compose {
  position: relative;
  display: flex;
}
.ob-compose textarea {
  width: 100%;
  padding-right: 44px;
  background: var(--ob-base);
}
.ob-compose button {
  position: absolute;
  bottom: 6px;
  right: 6px;
  padding: 6px;
  background: var(--ob-active);
  color: var(--ob-accent);
}
.ob-event {
  align-items: baseline;
  font-size: 12px;
  margin: 8px 0;
  overflow-wrap: anywhere;
}
.ob-event small {
  flex: none;
  min-width: 100px;
}
.ob-event span:first-letter {
  text-transform: uppercase;
}
@container orbit (max-width:1050px) {
  .ob-root[data-nav="auto"] .ob-side {
    display: none;
  }
  .ob-reveal {
    display: flex;
  }
  .ob-side {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 3;
    box-shadow: 5px 0 24px #0004;
  }
  .ob-root .ob-scrim {
    display: block;
    position: absolute;
    inset: 0;
    background: #0008;
    z-index: 2;
  }
  .ob-column {
    flex-basis: 245px;
  }
}
@container orbit (max-width:740px) {
  .ob-crumb,
  .ob-top kbd,
  .ob-row .ob-tags,
  .ob-row .ob-project-name,
  .ob-row .ob-key {
    display: none;
  }
  .ob-top,
  .ob-toolbar,
  .ob-board {
    padding-inline: 10px;
    gap: 6px;
  }
  .ob-root .ob-search input {
    width: 85px;
  }
  .ob-row .ob-meta {
    width: auto;
  }
  .ob-toolbar {
    gap: 1px;
  }
  .ob-toolbar button,
  .ob-sort {
    gap: 4px;
    padding: 4px 6px;
  }
}
@container orbit (max-width:490px) {
  .ob-top {
    flex-wrap: wrap;
    padding-block: 10px;
  }
  .ob-top h1 {
    max-width: 37%;
  }
  .ob-top .ob-search {
    order: 4;
    width: 100%;
  }
  .ob-root .ob-search input {
    flex: 1;
  }
  .ob-toolbar {
    overflow-x: auto;
    flex: none;
  }
  .ob-root .ob-row {
    gap: 6px;
    padding: 12px;
  }
  .ob-column {
    flex-basis: 80cqw;
  }
}
@media (max-width: 740px) {
  .ob-issue {
    display: flex;
    flex-direction: column;
    overflow: auto;
  }
  .ob-body,
  .ob-props {
    overflow: visible;
    flex: none;
    padding: 18px;
  }
  .ob-props {
    border: none;
  }
  .ob-footer {
    padding: 8px;
    font-size: 12px;
    gap: 3px;
    flex-wrap: wrap;
  }
}

.ob-welcome {
  margin: 20px 22px 0;
  display: flex;
  align-items: center;
  gap: 16px;
  border-radius: 12px;
  border: 1px solid var(--ob-line);
  padding: 20px 22px;
  background: linear-gradient(120deg, var(--ob-active), var(--ob-card) 75%);
}
.ob-welcome > svg {
  color: var(--ob-accent);
}
.ob-welcome p {
  color: var(--ob-dim);
  margin: 4px 0 0;
}
.ob-welcome button {
  border-color: var(--ob-edge);
  background: var(--ob-soft);
}
@container orbit (max-width:740px) {
  .ob-welcome {
    margin: 12px;
    flex-wrap: wrap;
    gap: 10px;
    padding: 16px;
  }
  .ob-welcome > svg {
    display: none;
  }
}
.ob-pri:has(.ob-rank) {
  width: auto;
}
.ob-rank {
  font-weight: 550;
  font-size: 10px;
  padding: 1px 4px;
  background: var(--ob-soft);
  border-radius: 4px;
}
.ob-comment p {
  max-height: 230px;
  overflow: auto;
}
.ob-comment > div {
  margin-top: 10px;
}
.ob-row .ob-key {
  width: 110px;
}
`;

  // src/workspace.jsx
  function Badge({ text }) {
    return /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-tag", style: { "--tone": tone(text) } }, text);
  }
  function Card({ t, project, list, open, drag }) {
    let tags = labels(t.labels), locked = t.status === "running" || !!t.current_run_id;
    return /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        className: "ob-card" + (list ? " ob-row" : ""),
        draggable: !locked,
        onDragStart: (e) => {
          e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", t.id), drag(t);
        },
        onDragEnd: () => drag(null),
        onClick: () => open(t)
      },
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-key", title: t.id }, /* @__PURE__ */ import_react5.default.createElement(Priority, { value: t.priority }), shortId(t.id)),
      list && /* @__PURE__ */ import_react5.default.createElement(Status, { status: t.status }),
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-who" }, /* @__PURE__ */ import_react5.default.createElement(Avatar, { name: t.assignee })),
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-title" }, t.title),
      !!tags.length && /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-tags" }, tags.slice(0, 2).map((l) => /* @__PURE__ */ import_react5.default.createElement(Badge, { key: l, text: l })), tags.length > 2 && "+" + (tags.length - 2)),
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-meta" }, project && /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-project-name", title: project.name }, /* @__PURE__ */ import_react5.default.createElement(Box, { size: 13, color: project.color || tone(project.name) }), /* @__PURE__ */ import_react5.default.createElement("span", null, project.name)), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), t.parents.length > 0 && /* @__PURE__ */ import_react5.default.createElement("span", { title: "Dependencies" }, /* @__PURE__ */ import_react5.default.createElement(GitBranch, null), t.parents.length), t.comments > 0 && /* @__PURE__ */ import_react5.default.createElement("span", { title: "Comments" }, /* @__PURE__ */ import_react5.default.createElement(MessageSquare, null), t.comments), t.checks.length > 0 && /* @__PURE__ */ import_react5.default.createElement("span", { title: "Acceptance criteria" }, /* @__PURE__ */ import_react5.default.createElement(SquareCheck, null), t.checks.filter((i) => i.done).length, "/", t.checks.length), t.due && /* @__PURE__ */ import_react5.default.createElement(
        "span",
        {
          title: t.due,
          className: t.status === "done" ? "" : t.due < day() ? "ob-late" : t.due === day() ? "ob-today" : ""
        },
        /* @__PURE__ */ import_react5.default.createElement(CalendarDays, null),
        dateLabel(t.due)
      ))
    );
  }
  var blank = { agent: "", priority: "", label: "", status: "" }, views = { all: "All issues", soon: "Due soon", unassigned: "Unassigned" };
  function OrbitApp({ rest: rest2, web = !1 }) {
    let [data, setData] = (0, import_react5.useState)(null), [board, setBoard] = (0, import_react5.useState)(""), [error, setError] = (0, import_react5.useState)(""), [modal, show] = (0, import_react5.useState)(null), [view, setView] = (0, import_react5.useState)("all"), [filters, filter] = (0, import_react5.useState)(blank), [menu, setMenu] = (0, import_react5.useState)(!1), [q, search] = (0, import_react5.useState)(""), [sort, sortBy] = (0, import_react5.useState)("Priority"), [list, setList] = (0, import_react5.useState)(!1), [nav, toggleNav] = (0, import_react5.useState)(null), [dragged, drag] = (0, import_react5.useState)(null), [over, hover] = (0, import_react5.useState)(""), input = (0, import_react5.useRef)(), seq = (0, import_react5.useRef)(0), refresh = async () => {
      let n = ++seq.current;
      try {
        let value = await rest2("/workspace?board=" + encodeURIComponent(board));
        n === seq.current && (setData({ ...value, tasks: value.tasks.map((t) => ({ ...t, ...unpack(t.body) })) }), setError(""), board || setBoard(value.board));
      } catch (e) {
        n === seq.current && setError(e.message || String(e));
      }
    };
    (0, import_react5.useEffect)(() => {
      refresh();
      let tick = () => {
        document.hidden || refresh();
      }, timer = setInterval(tick, 12e3);
      return window.addEventListener("focus", tick), () => {
        seq.current++, clearInterval(timer), window.removeEventListener("focus", tick);
      };
    }, [board]);
    let reset = () => {
      search(""), filter(blank), setMenu(!1);
    }, navigate = (v) => {
      setView(v), reset(), toggleNav(null);
    }, active = data?.projects.find((p) => p.id === view), boardMeta = data?.boards.find((b) => b.slug === board), create = (status = "triage") => show({
      kind: "issue",
      init: {
        status,
        project_id: active?.id ?? boardMeta?.project_id ?? "",
        assignee: filters.agent,
        priority: Number(filters.priority || 0),
        labels: filters.label
      }
    });
    if ((0, import_react5.useEffect)(() => {
      let keys = (e) => {
        modal || !data || e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input,select,textarea,[contenteditable=true]") || document.querySelector("dialog[open]") || ((e.key === "c" || e.key === "/") && (e.preventDefault(), e.stopPropagation(), e.key === "c" ? create() : input.current?.focus()), e.key === "Escape" && (setMenu(!1), toggleNav(null)));
      };
      return window.addEventListener("keydown", keys, !0), () => window.removeEventListener("keydown", keys, !0);
    }), !data)
      return /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-root", "data-web": web }, /* @__PURE__ */ import_react5.default.createElement("style", null, style_default), /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-empty" }, /* @__PURE__ */ import_react5.default.createElement(Orbit, { size: 32 }), /* @__PURE__ */ import_react5.default.createElement("h2", null, error ? "Couldn\u2019t connect to Orbit" : "Opening Orbit\u2026"), error && /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(ErrorLine, { error }), /* @__PURE__ */ import_react5.default.createElement("p", null, "Check that orbit-kanban is enabled on this Hermes host."), /* @__PURE__ */ import_react5.default.createElement(
        "button",
        {
          onClick: () => {
            setBoard(""), refresh();
          }
        },
        "Retry"
      ))));
    let { projects, tasks, agents } = data, byId = Object.fromEntries(projects.map((p) => [p.id, p])), inView = (t, v) => v === "all" || v === "unassigned" && !t.assignee && t.status !== "done" || v === "soon" && t.due && t.due <= day(7) && t.status !== "done" || t.project_id === v, count = (v) => tasks.filter((t) => inView(t, v)).length, indicators = Object.values(filters).filter(Boolean).length, shown = tasks.filter(
      (t) => inView(t, view) && (!filters.agent || t.assignee === filters.agent) && (!filters.priority || String(t.priority) === filters.priority) && (!filters.status || filters.status === t.status) && (!filters.label || labels(t.labels).includes(filters.label)) && [t.title, t.body, t.id, shortId(t.id), byId[t.project_id]?.name, t.assignee].join(" ").toLowerCase().includes(q.trim().toLowerCase())
    ).sort(
      (a, b) => (sort === "Priority" ? b.priority - a.priority : sort === "Due date" ? (a.due || "z").localeCompare(b.due || "z") : 0) || b.created_at - a.created_at || a.id.localeCompare(b.id)
    ), move = (t, status) => show({ kind: "move", t, status }), card = (t) => /* @__PURE__ */ import_react5.default.createElement(
      Card,
      {
        key: t.id,
        t,
        list,
        project: byId[t.project_id],
        drag: (t2) => {
          drag(t2), hover("");
        },
        open: () => show({ kind: "issue", init: t })
      }
    ), main = ["todo", "blocked", "scheduled"].some(
      (status) => shown.some((t) => t.status === status)
    ) ? ["triage", "ready", "done"] : ["triage", "ready", "running", "review", "done"], columns = Object.keys(states).filter(
      (s) => filters.status ? s === filters.status : main.includes(s) || shown.some((t) => t.status === s) || dragged && transitions[dragged.status]?.includes(s)
    ), navItem = (key, name, icon, number, onClick, selected) => /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        key,
        className: "ob-link" + (selected ? " ob-selected" : ""),
        onClick,
        title: name
      },
      icon,
      /* @__PURE__ */ import_react5.default.createElement("span", null, name),
      /* @__PURE__ */ import_react5.default.createElement("small", null, number)
    ), props = {
      data,
      api: (path, body) => rest2(
        path + "?board=" + encodeURIComponent(data.board),
        body ? { method: "POST", body } : void 0
      ),
      refresh,
      close: () => show(null),
      finish: () => {
        show(null), refresh();
      }
    }, switchBoard = (slug) => {
      setData(null), setBoard(slug), navigate("all");
    }, filtersUI = [
      ["agent", "Agent", agents],
      ["priority", "Priority", priorityOptions(tasks)],
      ["label", "Label", [...new Set(tasks.flatMap((t) => labels(t.labels)))]],
      ["status", "Status", Object.entries(states)]
    ];
    return /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-root", "data-web": web, "data-nav": nav ?? "auto" }, /* @__PURE__ */ import_react5.default.createElement("style", null, style_default), nav && /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        className: "ob-scrim",
        "aria-label": "Close navigation",
        onClick: () => toggleNav(!1)
      }
    ), /* @__PURE__ */ import_react5.default.createElement("aside", { className: "ob-side" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-brand" }, /* @__PURE__ */ import_react5.default.createElement(Orbit, { size: 22 }), /* @__PURE__ */ import_react5.default.createElement("strong", null, "Orbit"), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react5.default.createElement(IconButton, { label: "Hide sidebar", icon: PanelLeft, onClick: () => toggleNav(!1) })), /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-scroll" }, Object.entries(views).map(
      ([key, name], i) => navItem(
        key,
        name,
        [/* @__PURE__ */ import_react5.default.createElement(Layers, null), /* @__PURE__ */ import_react5.default.createElement(CalendarClock, null), /* @__PURE__ */ import_react5.default.createElement(UserRoundMinus, null)][i],
        count(key),
        () => navigate(key),
        view === key
      )
    ), /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-section" }, "Projects", /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react5.default.createElement(IconButton, { label: "Add project", icon: Plus, onClick: () => show({ kind: "project" }) })), projects.map(
      (p) => navItem(
        p.id,
        p.name,
        /* @__PURE__ */ import_react5.default.createElement(Box, { color: p.color || tone(p.name) }),
        count(p.id),
        () => navigate(p.id),
        view === p.id
      )
    ), !projects.length && /* @__PURE__ */ import_react5.default.createElement("button", { className: "ob-quiet", onClick: () => show({ kind: "project" }) }, /* @__PURE__ */ import_react5.default.createElement(Plus, { size: 14 }), "Create project"), /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-section" }, "Agents"), agents.map(
      (a) => navItem(
        a,
        a,
        /* @__PURE__ */ import_react5.default.createElement(Avatar, { name: a }),
        tasks.filter((t) => t.assignee === a && t.status !== "done").length,
        () => {
          setView("all"), filter({ ...blank, agent: filters.agent === a ? "" : a }), search(""), toggleNav(null);
        },
        filters.agent === a
      )
    )), /* @__PURE__ */ import_react5.default.createElement("label", { className: "ob-board-picker" }, /* @__PURE__ */ import_react5.default.createElement(GalleryVerticalEnd, { size: 15 }), /* @__PURE__ */ import_react5.default.createElement("span", null, boardMeta?.name || data.board), /* @__PURE__ */ import_react5.default.createElement(ChevronDown, { size: 13 }), /* @__PURE__ */ import_react5.default.createElement(
      "select",
      {
        "aria-label": "Hermes board",
        value: data.board,
        onChange: (e) => switchBoard(e.target.value)
      },
      data.boards.map((b) => /* @__PURE__ */ import_react5.default.createElement("option", { key: b.slug, value: b.slug }, b.name || b.slug))
    ))), /* @__PURE__ */ import_react5.default.createElement("main", { className: "ob-main" }, /* @__PURE__ */ import_react5.default.createElement("header", { className: "ob-top" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-reveal" }, /* @__PURE__ */ import_react5.default.createElement(IconButton, { icon: PanelLeft, label: "Show sidebar", onClick: () => toggleNav(!0) })), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-crumb" }, "Workspace", /* @__PURE__ */ import_react5.default.createElement(ChevronRight, { size: 13 })), /* @__PURE__ */ import_react5.default.createElement("h1", { title: active?.description || "" }, active?.name || views[view]), active && /* @__PURE__ */ import_react5.default.createElement(
      IconButton,
      {
        label: "Edit project",
        icon: PenLine,
        onClick: () => show({ kind: "project", project: active })
      }
    ), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react5.default.createElement("label", { className: "ob-search" }, /* @__PURE__ */ import_react5.default.createElement(Search, { size: 15 }), /* @__PURE__ */ import_react5.default.createElement(
      "input",
      {
        ref: input,
        placeholder: "Search issues",
        "aria-label": "Search issues",
        value: q,
        onChange: (e) => search(e.target.value)
      }
    ), q ? /* @__PURE__ */ import_react5.default.createElement(IconButton, { label: "Clear search", icon: X, onClick: () => search("") }) : /* @__PURE__ */ import_react5.default.createElement("kbd", null, "/")), /* @__PURE__ */ import_react5.default.createElement("button", { className: "ob-primary", onClick: () => create() }, /* @__PURE__ */ import_react5.default.createElement(Plus, { size: 16 }), "New issue", /* @__PURE__ */ import_react5.default.createElement("kbd", { "aria-hidden": "true" }, "C"))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-toolbar" }, /* @__PURE__ */ import_react5.default.createElement("button", { "aria-pressed": !list, onClick: () => setList(!1) }, /* @__PURE__ */ import_react5.default.createElement(Columns3, { size: 15 }), "Board"), /* @__PURE__ */ import_react5.default.createElement("button", { "aria-pressed": list, onClick: () => setList(!0) }, /* @__PURE__ */ import_react5.default.createElement(List, { size: 16 }), "List"), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        "aria-expanded": menu,
        className: indicators ? "ob-accent" : "",
        onClick: () => setMenu(!menu)
      },
      /* @__PURE__ */ import_react5.default.createElement(SlidersHorizontal, { size: 14 }),
      "Filter",
      indicators ? " \xB7 " + indicators : ""
    ), /* @__PURE__ */ import_react5.default.createElement("label", { className: "ob-sort" }, /* @__PURE__ */ import_react5.default.createElement(ArrowDownWideNarrow, { size: 15 }), sort, /* @__PURE__ */ import_react5.default.createElement(ChevronDown, { size: 12 }), /* @__PURE__ */ import_react5.default.createElement("select", { "aria-label": "Sort by", value: sort, onChange: (e) => sortBy(e.target.value) }, ["Priority", "Due date", "Newest"].map((s) => /* @__PURE__ */ import_react5.default.createElement("option", { key: s }, s)))), /* @__PURE__ */ import_react5.default.createElement(IconButton, { icon: RefreshCw, label: "Refresh", onClick: refresh })), (menu || indicators > 0) && /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-filters" }, filtersUI.map(
      ([key, name, options]) => (menu || filters[key]) && /* @__PURE__ */ import_react5.default.createElement(
        "select",
        {
          key,
          "aria-label": "Filter by " + name,
          value: filters[key],
          onChange: (e) => filter({ ...filters, [key]: e.target.value })
        },
        /* @__PURE__ */ import_react5.default.createElement("option", { value: "" }, name),
        options.map((o) => {
          let [v, n] = Array.isArray(o) ? o : [o, o];
          return /* @__PURE__ */ import_react5.default.createElement("option", { key: v, value: v }, n);
        })
      )
    ), /* @__PURE__ */ import_react5.default.createElement("button", { onClick: reset }, "Clear")), /* @__PURE__ */ import_react5.default.createElement(ErrorLine, { error }), !tasks.length && !projects.length && view === "all" && !q && !indicators && /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-welcome" }, /* @__PURE__ */ import_react5.default.createElement(Orbit, { size: 32 }), /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("h2", null, "Plan your first project"), /* @__PURE__ */ import_react5.default.createElement("p", null, "Group related issues, then move them from Backlog to Ready when an agent can start.")), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => show({ kind: "project" }) }, /* @__PURE__ */ import_react5.default.createElement(Plus, { size: 15 }), "New project")), view === "soon" && /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-hint" }, "Overdue and due in the next 7 days"), !shown.length && (q || indicators || view === "soon" || view === "unassigned") ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-empty" }, /* @__PURE__ */ import_react5.default.createElement(Inbox, { size: 28 }), /* @__PURE__ */ import_react5.default.createElement("h2", null, "No matching issues"), /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => navigate("all") }, "Show all issues")) : list ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-list" }, shown.length ? shown.map(card) : /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => create() }, /* @__PURE__ */ import_react5.default.createElement(Plus, { size: 15 }), "Create your first issue")) : /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-board" }, columns.map((s) => {
      let items = shown.filter((t) => t.status === s), allowed = dragged && transitions[dragged.status]?.includes(s);
      return /* @__PURE__ */ import_react5.default.createElement(
        "section",
        {
          key: s,
          className: "ob-column" + (allowed && over === s ? " ob-over" : ""),
          "data-lane": s,
          onDragOver: (e) => {
            allowed && (e.preventDefault(), e.dataTransfer.dropEffect = "move"), hover(s);
          },
          onDrop: (e) => {
            e.preventDefault(), allowed && move(dragged, s), drag(null), hover("");
          }
        },
        /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-lane-head" }, /* @__PURE__ */ import_react5.default.createElement(Status, { status: s }), states[s], /* @__PURE__ */ import_react5.default.createElement("small", null, items.length), /* @__PURE__ */ import_react5.default.createElement("span", { className: "ob-grow" }), ["triage", "ready"].includes(s) && /* @__PURE__ */ import_react5.default.createElement(
          IconButton,
          {
            icon: Plus,
            label: "Add to " + states[s],
            onClick: () => create(s)
          }
        )),
        /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-stack" }, items.map(card), !items.length && (s === "triage" || s === "ready" ? /* @__PURE__ */ import_react5.default.createElement("button", { className: "ob-add", onClick: () => create(s) }, /* @__PURE__ */ import_react5.default.createElement(Plus, { size: 14 }), "Add issue") : /* @__PURE__ */ import_react5.default.createElement("div", { className: "ob-none" }, s === "running" ? "No agents working" : "No issues")))
      );
    }))), modal?.kind === "project" && /* @__PURE__ */ import_react5.default.createElement(Project, { ...props, project: modal.project, go: navigate }), modal?.kind === "issue" && /* @__PURE__ */ import_react5.default.createElement(Issue, { ...props, init: modal.init, move }), modal?.kind === "move" && /* @__PURE__ */ import_react5.default.createElement(Move, { ...props, task: modal.t, status: modal.status }));
  }

  // src/dashboard.jsx
  function rest(path, opts = {}) {
    return window.__HERMES_PLUGIN_SDK__.fetchJSON("/api/plugins/orbit-kanban" + path, {
      method: opts.method || "GET",
      ...opts.body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(opts.body) } : {}
    });
  }
  function dashboardScheme() {
    let root = document.documentElement, style = getComputedStyle(root);
    if (["dark", "light"].includes(root.dataset.hermesMode)) return root.dataset.hermesMode;
    let hex = style.getPropertyValue("--background-base").trim();
    if (!/^#[0-9a-f]{6}$/i.test(hex)) return "inherit";
    let [r, g, b] = hex.slice(1).match(/../g).map((pair) => parseInt(pair, 16));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128 ? "dark" : "light";
  }
  function Dashboard() {
    let [colorScheme, setColorScheme] = (0, import_react6.useState)(dashboardScheme);
    return (0, import_react6.useLayoutEffect)(() => {
      let sync = () => setColorScheme(dashboardScheme()), observer = new MutationObserver(sync);
      return observer.observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["style", "class", "data-hermes-mode"]
      }), sync(), () => observer.disconnect();
    }, []), /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "contents", colorScheme } }, /* @__PURE__ */ import_react6.default.createElement(OrbitApp, { rest, web: !0 }));
  }
  window.__HERMES_PLUGINS__.register("orbit-kanban", Dashboard);
})();
