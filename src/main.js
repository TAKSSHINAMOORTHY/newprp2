import "./main.css";
import {
  a as e,
  i as t,
  n as createStore,
  s as r,
  t as i,
} from "./vendor/bridge.js";
import {
  d as portfolio,
  o as loadVisited,
  r as getStorage,
  s as saveVisited,
} from "./journey.js";
import * as scheduler from "scheduler";
import * as ReactDOM from "react-dom";
import * as client from "react-dom/client";
const u = () => scheduler;
const f = () => ReactDOM;
const m = () => client;
var React = r(t(), 1);
var ReactClient = r(m(), 1);
var progressWeights = {
  fonts: 5,
  code: 30,
  ground: 20,
  planet: 15,
  sea: 4,
  rocks: 8,
  track: 6,
  scenery: 8,
  compile: 12,
};
var v = Object.values(progressWeights).reduce((e, t) => e + t, 0);
function progress(e) {
  let t = 0;
  for (let n of new Set(e)) t += progressWeights[n];
  return Math.min(1, t / v);
}
var b = Object.keys(progressWeights);
var useLoader = createStore((e, t) => ({
  done: [],
  progress: 0,
  ready: false,
  mark: (n) => {
    if (t().done.includes(n)) return;
    let r = [...t().done, n];
    e({
      done: r,
      progress: progress(r),
      ready: b.every((e) => r.includes(e)),
    });
  },
  reset: (n) => {
    let r = t().done.filter((e) => e !== n);
    e({
      done: r,
      progress: progress(r),
      ready: false,
    });
  },
}));
var markLoaded = (e) => useLoader.getState().mark(e);
var ne = () =>
  new Promise((e) => {
    let t = false;
    let n = () => {
      t || ((t = true), e());
    };
    setTimeout(n, 100);
    typeof requestAnimationFrame < "u" &&
      requestAnimationFrame(() => setTimeout(n, 0));
  });
var jsxRuntime = i();
var icons = {
  station: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("path", {
        d: "M3 10 12 4l9 6",
      }),
      jsxRuntime.jsx("path", {
        d: "M5 10v9M19 10v9M3 19h18",
      }),
      jsxRuntime.jsx("rect", {
        x: "9",
        y: "12",
        width: "6",
        height: "7",
        rx: "1",
      }),
      jsxRuntime.jsx("circle", {
        cx: "12",
        cy: "8.5",
        r: "1",
      }),
    ],
  }),
  cottage: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("path", {
        d: "M3 12 12 5l9 7",
      }),
      jsxRuntime.jsx("path", {
        d: "M5.5 10.5V20h13v-9.5",
      }),
      jsxRuntime.jsx("path", {
        d: "M16 7.5V4.5h2.5v5",
      }),
      jsxRuntime.jsx("path", {
        d: "M10 20v-5h4v5",
      }),
    ],
  }),
  campus: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("path", {
        d: "M3 9.5 12 5l9 4.5z",
      }),
      jsxRuntime.jsx("path", {
        d: "M5 11v7M9.5 11v7M14.5 11v7M19 11v7",
      }),
      jsxRuntime.jsx("path", {
        d: "M3 20h18",
      }),
    ],
  }),
  briefcase: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("rect", {
        x: "3",
        y: "7.5",
        width: "18",
        height: "12",
        rx: "2.5",
      }),
      jsxRuntime.jsx("path", {
        d: "M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2",
      }),
      jsxRuntime.jsx("path", {
        d: "M3 12.5h18",
      }),
      jsxRuntime.jsx("path", {
        d: "M11 12.5v2h2v-2",
      }),
    ],
  }),
  gears: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("circle", {
        cx: "12",
        cy: "12",
        r: "3",
      }),
      jsxRuntime.jsx("path", {
        d: "M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2 18 18M6 18l1.8-1.8M16.2 7.8 18 6",
      }),
      jsxRuntime.jsx("circle", {
        cx: "12",
        cy: "12",
        r: "6.2",
      }),
    ],
  }),
  telescope: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("path", {
        d: "m4 13 12-6.5 2 3.6-12 6.4z",
      }),
      jsxRuntime.jsx("path", {
        d: "m16 6.5 2.6-1.4 2 3.6-2.6 1.4",
      }),
      jsxRuntime.jsx("path", {
        d: "M10 14.5 7.5 21M11 14l3 7",
      }),
      jsxRuntime.jsx("circle", {
        cx: "10.5",
        cy: "13.5",
        r: "1",
      }),
    ],
  }),
  trophy: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("path", {
        d: "M7 4h10v5a5 5 0 0 1-10 0z",
      }),
      jsxRuntime.jsx("path", {
        d: "M7 6H4.5v1.5A3 3 0 0 0 7.5 10.5M17 6h2.5v1.5a3 3 0 0 1-3 3",
      }),
      jsxRuntime.jsx("path", {
        d: "M12 14v3.5M8.5 20.5h7l-1-3h-5z",
      }),
    ],
  }),
  frame: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("rect", {
        x: "3.5",
        y: "5",
        width: "17",
        height: "14",
        rx: "2",
      }),
      jsxRuntime.jsx("path", {
        d: "m6.5 16 4-4.5 3 3 2-2 2.5 3.5",
      }),
      jsxRuntime.jsx("circle", {
        cx: "15.5",
        cy: "9",
        r: "1.3",
      }),
    ],
  }),
  envelope: jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("rect", {
        x: "3",
        y: "6",
        width: "18",
        height: "12.5",
        rx: "2",
      }),
      jsxRuntime.jsx("path", {
        d: "m3.5 7 8.5 6.5L20.5 7",
      }),
    ],
  }),
};
function StopIcon({ icon: e, size: t = 24 }) {
  return jsxRuntime.jsx("svg", {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
    children: icons[e],
  });
}
function EngineIcon({ size: e = 32 }) {
  return jsxRuntime.jsxs("svg", {
    width: e,
    height: (e * 24) / 32,
    viewBox: "0 0 32 24",
    "aria-hidden": "true",
    focusable: "false",
    children: [
      jsxRuntime.jsx("rect", {
        x: "3",
        y: "7",
        width: "10",
        height: "9",
        rx: "1.5",
        fill: "var(--roof)",
      }),
      jsxRuntime.jsx("rect", {
        x: "2",
        y: "5",
        width: "12",
        height: "2.5",
        rx: "1",
        fill: "var(--iron)",
      }),
      jsxRuntime.jsx("rect", {
        x: "12",
        y: "10",
        width: "15",
        height: "6",
        rx: "3",
        fill: "var(--deep)",
      }),
      jsxRuntime.jsx("rect", {
        x: "21",
        y: "5",
        width: "3",
        height: "5.5",
        rx: "1",
        fill: "var(--iron)",
      }),
      jsxRuntime.jsx("rect", {
        x: "5.5",
        y: "9",
        width: "5",
        height: "3.5",
        rx: "1",
        fill: "var(--lantern)",
      }),
      jsxRuntime.jsx("path", {
        d: "M27 16h3l-2-3",
        fill: "var(--brass)",
      }),
      jsxRuntime.jsx("circle", {
        cx: "8",
        cy: "18.5",
        r: "3.2",
        fill: "var(--iron)",
      }),
      jsxRuntime.jsx("circle", {
        cx: "16",
        cy: "19",
        r: "2.6",
        fill: "var(--iron)",
      }),
      jsxRuntime.jsx("circle", {
        cx: "23",
        cy: "19",
        r: "2.6",
        fill: "var(--iron)",
      }),
      jsxRuntime.jsx("circle", {
        cx: "8",
        cy: "18.5",
        r: "1.1",
        fill: "var(--brass)",
      }),
    ],
  });
}
var ae = (e) => typeof e == "string" && e.trimStart().startsWith("TODO:");
function format(e, t) {
  return e.replace(/\{(\w+)\}/g, (e, n) => (n in t ? String(t[n]) : e));
}
var se = (e) => portfolio.stops.find((t) => t.id === e);
var ce = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
function formatMonth(e) {
  let t = /^(\d{4})-(\d{2})$/.exec(e);
  return t
    ? ce.format(new Date(Date.UTC(Number(t[1]), Number(t[2]) - 1, 1)))
    : e;
}
function dateRange(e, t) {
  let n = formatMonth(t);
  if (!e) return n;
  let r = formatMonth(e);
  return r === n ? r : `${r} – ${n}`;
}
function de(e) {
  let t = portfolio.jobs.find((t) => t.id === e);
  if (t)
    return {
      kind: "job",
      job: t,
    };
  let n = portfolio.projects.find((t) => t.id === e);
  return n
    ? {
        kind: "project",
        project: n,
      }
    : null;
}
function itemName(e) {
  let t = de(e);
  return t
    ? t.kind === "job"
      ? t.job.company
      : (t.project.shortName ?? t.project.name)
    : e;
}
function parentStation(e) {
  return portfolio.stops.find((t) => t.childIds?.includes(e))?.id ?? null;
}
var me = (e) => e !== void 0 && e !== "" && !ae(e);
var he = {
  screen: "loading-screen",
  ring: "loading-ring",
  ballast: "loading-ballast",
  sleepers: "loading-sleepers",
  done: "loading-done",
  arm: "loading-arm",
  engine: "loading-engine",
  chuff: "loading-chuff",
  percent: "loading-percent",
  label: "loading-label",
};
var ge = portfolio.ui.loader;
var _e = 70;
var ve = 2 * Math.PI * _e;
var ye = 600;
function Loader() {
  let e = useLoader((e) => e.progress);
  let t = useLoader((e) => e.ready);
  let [n, r] = React.useState(false);
  let [i, a] = React.useState(t);
  if (
    (t !== i && (a(t), t || r(false)),
    React.useEffect(() => {
      if (!t) return;
      let e = setTimeout(() => r(true), ye);
      return () => clearTimeout(e);
    }, [t]),
    n)
  )
    return null;
  let o = Math.round(e * 100);
  return jsxRuntime.jsxs("div", {
    className: he.screen,
    "data-done": t || void 0,
    children: [
      jsxRuntime.jsxs("div", {
        className: he.ring,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": o,
        "aria-valuetext": format(ge.progress, {
          percent: o,
        }),
        "aria-label": ge.label,
        children: [
          jsxRuntime.jsxs("svg", {
            viewBox: "0 0 180 180",
            "aria-hidden": "true",
            children: [
              jsxRuntime.jsx("circle", {
                className: he.ballast,
                cx: "90",
                cy: "90",
                r: _e,
              }),
              jsxRuntime.jsx("circle", {
                className: he.sleepers,
                cx: "90",
                cy: "90",
                r: _e,
              }),
              jsxRuntime.jsx("circle", {
                className: he.done,
                cx: "90",
                cy: "90",
                r: _e,
                strokeDasharray: ve,
                strokeDashoffset: ve * (1 - e),
              }),
            ],
          }),
          jsxRuntime.jsx("div", {
            className: he.arm,
            style: {
              transform: `rotate(${e * 360}deg)`,
            },
            children: jsxRuntime.jsx("div", {
              className: he.engine,
              children: jsxRuntime.jsx(EngineIcon, {
                size: 34,
              }),
            }),
          }),
          jsxRuntime.jsxs("span", {
            className: he.percent,
            "aria-hidden": "true",
            children: [o, "%"],
          }),
        ],
      }),
      jsxRuntime.jsx("p", {
        className: he.label,
        children: ge.label,
      }),
    ],
  });
}
var xe = portfolio.gallery;
var Se = portfolio.stops
  .filter((e) => e.building === "galleryHouse")
  .map((e) => e.id);
var Ce = (e) => Se.includes(e);
function isPhoto(e) {
  return typeof e == "string" && xe.some((t) => t.id === e);
}
var Te = (e) => xe.findIndex((t) => t.id === e);
function Ee(e, t, n) {
  return n <= 0 ? -1 : (((e + t) % n) + n) % n;
}
function adjacentPhoto(e, t) {
  let n = Te(e);
  return n < 0 ? e : xe[Ee(n, t, xe.length)].id;
}
function C(e) {
  let t = Te(e);
  return t < 0 || xe.length < 2
    ? []
    : [...new Set([Ee(t, -1, xe.length), Ee(t, 1, xe.length)])]
        .filter((e) => e !== t)
        .map((e) => xe[e].id);
}
var w = {
  share: 0.18,
  flick: 0.45,
  minFlick: 30,
  tap: 8,
};
function swipeGesture(e) {
  let t = Math.abs(e.dx);
  let n = Math.abs(e.dy);
  if (Math.max(t, n) < w.tap) return null;
  let r = Math.max(e.ms, 1);
  if (t >= n) {
    let n = t >= w.share * e.width;
    let i = t >= w.minFlick && t / r >= w.flick;
    return !n && !i ? null : e.dx < 0 ? "next" : "previous";
  }
  if (e.dy < 0) return null;
  let i = n >= w.share * e.height;
  let a = n >= w.minFlick && n / r >= w.flick;
  return i || a ? "close" : null;
}
function coverCrop(e, t, n, r) {
  let i = Math.max(n / e, r / t);
  let a = n / i;
  let o = r / i;
  return {
    sx: (e - a) / 2,
    sy: (t - o) / 2,
    sw: a,
    sh: o,
  };
}
var Ae = ["low", "medium", "high"];
var je = {
  high: {
    dpr: 1.5,
    shadowMap: 2048,
    bloom: true,
    msaa: [4, 2],
    scatterStride: 1,
    storiesEverywhere: true,
    glass: true,
  },
  medium: {
    dpr: 1.25,
    shadowMap: 1024,
    bloom: true,
    msaa: [2, 2],
    scatterStride: 1,
    storiesEverywhere: true,
    glass: true,
  },
  low: {
    dpr: 1,
    shadowMap: 0,
    bloom: false,
    msaa: [0, 0],
    scatterStride: 2,
    storiesEverywhere: false,
    glass: false,
  },
};
function Me(e) {
  return e ? "medium" : "high";
}
function T(e, t) {
  return Math.min(t > 0 ? t : 1, je[e].dpr);
}
function Ne(e, t) {
  let [n, r] = je[e].msaa;
  return t <= 1.25 ? n : r;
}
function Pe(e) {
  return typeof e == "string" && Ae.includes(e);
}
function Fe(e, t) {
  let n = e ? 28 : 45;
  return [n, Math.max(n + 10, Math.min(55, t * 0.92))];
}
var Ie = (e) => Ae.indexOf(e);
function Le(e) {
  return {
    start: e,
    tier: e,
    lowest: e,
    flips: 0,
    settled: false,
  };
}
function Re(e) {
  if (e.settled || e.tier === "low") return e;
  let t = Ae[Ie(e.tier) - 1];
  return Be({
    ...e,
    tier: t,
    lowest: Ie(t) < Ie(e.lowest) ? t : e.lowest,
    flips: e.flips + (e.tier === e.lowest ? 0 : 1),
  });
}
function ze(e) {
  return e.settled || Ie(e.tier) >= Ie(e.start)
    ? e
    : Be({
        ...e,
        tier: Ae[Ie(e.tier) + 1],
        flips: e.flips + 1,
      });
}
function Be(e) {
  return e.flips >= 3
    ? {
        ...e,
        tier: e.lowest,
        settled: true,
      }
    : e;
}
var Ve = "planet";
var He = portfolio.stops.map((e) => e.id);
function validItem(e, t) {
  return Ce(e)
    ? isPhoto(t)
    : (portfolio.stops.find((t) => t.id === e)?.childIds?.includes(t) ?? false);
}
function We(e) {
  let t = e
    .replace(/^#/, "")
    .split("&")
    .map((e) => e.trim())
    .filter(Boolean);
  let n = (e) => {
    let t = e.toLowerCase();
    return (
      t === "debug" ||
      t === "dock" ||
      t === "awake" ||
      t === "cab" ||
      t === "nowebgl" ||
      t.startsWith("view=") ||
      t.startsWith("frame=") ||
      t.startsWith("tier=")
    );
  };
  let r = t.findIndex((e) => !n(e));
  return {
    path: r >= 0 ? t[r] : "",
    flags: t.filter((e, t) => t !== r),
  };
}
function Ge(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function parseHash(e) {
  let { path: t, flags: n } = We(e);
  let r = n.map((e) => e.toLowerCase());
  let i = r.includes("debug");
  let [a = "", o] = t
    .toLowerCase()
    .split("/")
    .map((e) => Ge(e.trim()))
    .filter(Boolean);
  let s = {
    route: Ve,
    debug: i,
  };
  if (
    (r.includes("nowebgl") && (s.noWebGL = true),
    a === "lookdev"
      ? (s.route = "lookdev")
      : a === "text"
        ? ((s.route = "text"), o && He.includes(o) && (s.section = o))
        : a === "debug" || a === "planet"
          ? a === "debug" && (s.debug = true)
          : He.includes(a) &&
            ((s.stop = a), o && validItem(s.stop, o) && (s.item = o)),
    !s.debug)
  )
    return s;
  let c = r.find((e) => e.startsWith("view="))?.slice(5);
  let l = r.find((e) => e.startsWith("frame="))?.slice(6);
  c && (s.view = c);
  l && (s.frame = l);
  r.includes("dock") && (s.dock = true);
  r.includes("awake") && (s.awake = true);
  r.includes("cab") && (s.cab = true);
  let u = r.find((e) => e.startsWith("tier="))?.slice(5);
  return (Pe(u) && (s.tier = u), s);
}
function createHash(e, t = "") {
  let { path: n, flags: r } = We(t);
  n.toLowerCase() === "debug" && r.unshift("debug");
  let i = "";
  e.kind === "stop" &&
    (i = `/${e.stop}${e.item ? `/${encodeURIComponent(e.item)}` : ""}`);
  e.kind === "text" && (i = `/text${e.section ? `/${e.section}` : ""}`);
  let a = [i, ...r].filter(Boolean);
  return a.length ? `#${a.join("&")}` : "";
}
function Je(e, t) {
  let n = createHash(e, window.location.hash);
  if (n === window.location.hash || (n === "" && window.location.hash === ""))
    return;
  let r = `${window.location.pathname}${window.location.search}${n}`;
  t === "push"
    ? window.history.pushState(null, "", r)
    : window.history.replaceState(null, "", r);
}
function Ye(e) {
  let t = createHash(e, window.location.hash);
  t === ""
    ? (window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      ),
      window.dispatchEvent(new HashChangeEvent("hashchange")))
    : (window.location.hash = t);
}
function Xe(e) {
  return (
    window.addEventListener("hashchange", e),
    window.addEventListener("popstate", e),
    () => {
      window.removeEventListener("hashchange", e);
      window.removeEventListener("popstate", e);
    }
  );
}
function useHash() {
  return React.useSyncExternalStore(Xe, () => window.location.hash);
}
function useRoute() {
  return parseHash(useHash());
}
var contentStyles = {
  body: "content-body",
  linkButton: "content-linkButton",
  name: "content-name",
  lead: "content-lead",
  hint: "content-hint",
  photo: "content-photo",
  entry: "content-entry",
  formerly: "content-formerly",
  role: "content-role",
  tagline: "content-tagline",
  meta: "content-meta",
  summary: "content-summary",
  disclosure: "content-disclosure",
  chevron: "content-chevron",
  region: "content-region",
  reveal: "content-reveal",
  caseStudy: "content-caseStudy",
  chips: "content-chips",
  related: "content-related",
  scores: "content-scores",
  skills: "content-skills",
  skillName: "content-skillName",
  skillButton: "content-skillButton",
  thumbs: "content-thumbs",
  photoRow: "content-photoRow",
  photoButton: "content-photoButton",
  linkRow: "content-linkRow",
  contactList: "content-contactList",
  todo: "content-todo",
};
var hasValue = (e) => e !== void 0 && e !== "" && (!ae(e) || false);
var values = (e) => (e ?? []).filter(hasValue);
function TextValue({ value: e }) {
  return e === void 0 || e === "" || ae(e)
    ? null
    : jsxRuntime.jsx(jsxRuntime.Fragment, {
        children: e,
      });
}
var { contact: et, ui: tt } = portfolio;
function ContactLinks({ detailed: e = false }) {
  let t = et.links.filter((e) => hasValue(e.url));
  return e
    ? jsxRuntime.jsxs("dl", {
        className: contentStyles.contactList,
        children: [
          hasValue(et.email) &&
            jsxRuntime.jsxs("div", {
              children: [
                jsxRuntime.jsx("dt", {
                  children: tt.contact.email,
                }),
                jsxRuntime.jsx("dd", {
                  children: jsxRuntime.jsx("a", {
                    href: `mailto:${et.email}`,
                    children: jsxRuntime.jsx(TextValue, {
                      value: et.email,
                    }),
                  }),
                }),
              ],
            }),
          jsxRuntime.jsxs("div", {
            children: [
              jsxRuntime.jsx("dt", {
                children: tt.contact.elsewhere,
              }),
              jsxRuntime.jsx("dd", {
                children: jsxRuntime.jsx("ul", {
                  className: contentStyles.linkRow,
                  children: t.map((e) =>
                    jsxRuntime.jsx(
                      "li",
                      {
                        children: jsxRuntime.jsx("a", {
                          href: e.url,
                          target: "_blank",
                          rel: "noreferrer",
                          children: e.label,
                        }),
                      },
                      e.id,
                    ),
                  ),
                }),
              }),
            ],
          }),
          jsxRuntime.jsxs("div", {
            children: [
              jsxRuntime.jsx("dt", {
                children: et.resume.label,
              }),
              jsxRuntime.jsx("dd", {
                children: jsxRuntime.jsx("a", {
                  href: et.resume.href,
                  download: true,
                  children: et.resume.href.split("/").pop(),
                }),
              }),
            ],
          }),
        ],
      })
    : jsxRuntime.jsxs("ul", {
        className: contentStyles.linkRow,
        children: [
          hasValue(et.email) &&
            jsxRuntime.jsx("li", {
              children: jsxRuntime.jsx("a", {
                href: `mailto:${et.email}`,
                children: tt.contact.email,
              }),
            }),
          t.map((e) =>
            jsxRuntime.jsx(
              "li",
              {
                children: jsxRuntime.jsx("a", {
                  href: e.url,
                  target: "_blank",
                  rel: "noreferrer",
                  children: e.label,
                }),
              },
              e.id,
            ),
          ),
          jsxRuntime.jsx("li", {
            children: jsxRuntime.jsx("a", {
              href: et.resume.href,
              download: true,
              children: et.resume.label,
            }),
          }),
        ],
      });
}
var rt = "(prefers-reduced-motion: reduce)";
function it(e) {
  let t = window.matchMedia(rt);
  return (
    t.addEventListener("change", e),
    () => t.removeEventListener("change", e)
  );
}
function useReducedMotion() {
  return React.useSyncExternalStore(
    it,
    () => window.matchMedia(rt).matches,
    () => false,
  );
}
import {
  limits as ot,
  validate as gt,
  isProblem as ct,
  length as ft,
} from "./validation.js";
var _t = (e) => typeof e == "string" && /^[A-Z]{2}$/.test(e);
function flagEmoji(e) {
  return _t(e)
    ? String.fromCodePoint(...[...e].map((e) => 127462 + e.charCodeAt(0) - 65))
    : "";
}
var yt = portfolio.ui.lanterns;
typeof Intl < "u" &&
  "DisplayNames" in Intl &&
  new Intl.DisplayNames(["en"], {
    type: "region",
  });
function signature(e) {
  if (e.waiting) return yt.waiting;
  let t = e.country ? flagEmoji(e.country) : "";
  return format(yt.signature, {
    name: [e.name ?? yt.anonymous, t].filter(Boolean).join(" "),
  });
}
var xt = {
  key: "tpe.lanterns",
  keep: ot.perDay,
  days: 14,
};
var St = 864e5;
function readPending(e) {
  try {
    let t = e?.getItem(xt.key);
    let n = t ? JSON.parse(t) : [];
    return Array.isArray(n)
      ? n.filter(
          (e) =>
            typeof e?.id == "string" &&
            typeof e.message == "string" &&
            typeof e.at == "string" &&
            (e.name === null || typeof e.name == "string") &&
            (e.country === null || typeof e.country == "string"),
        )
      : [];
  } catch {
    return [];
  }
}
function writePending(e, t) {
  try {
    e?.setItem(xt.key, JSON.stringify(t));
  } catch {}
}
function Tt(e, t, n) {
  let r = new Set((t ?? []).map((e) => e.id));
  return [...e]
    .filter(
      (e) =>
        !r.has(e.id) &&
        n - Date.parse(e.at) < xt.days * St &&
        Date.parse(e.at) <= n + St,
    )
    .sort((e, t) => t.at.localeCompare(e.at))
    .slice(0, xt.keep);
}
function visibleLanterns(e, t) {
  let n = new Set(e.map((e) => e.id));
  let r = t
    .filter((e) => !n.has(e.id))
    .map((e) => ({
      ...e,
      waiting: true,
    }));
  let i = [...e]
    .sort((e, t) => t.at.localeCompare(e.at))
    .map((e) => ({
      ...e,
      waiting: false,
    }));
  return [...r, ...i].slice(0, ot.shown);
}
function parseLanterns(e) {
  let t = typeof e == "object" && e ? e.lanterns : void 0;
  return Array.isArray(t)
    ? t
        .flatMap((e) =>
          typeof e?.id == "string" &&
          typeof e.message == "string" &&
          typeof e.at == "string"
            ? [
                {
                  id: e.id,
                  message: e.message,
                  name: typeof e.name == "string" && e.name ? e.name : null,
                  country: _t(e.country) ? e.country : null,
                  at: e.at,
                },
              ]
            : [],
        )
        .slice(0, ot.shown)
    : [];
}
async function fetchLanterns(e = fetch) {
  if (import.meta.env.MODE === "pages") return [];
  let t = await e("/api/lanterns", {
    headers: {
      Accept: "application/json",
    },
  });
  if (!t.ok) throw Error(`The lanterns API answered ${t.status}`);
  return parseLanterns(await t.json());
}
var LanternError = class extends Error {
  problem;
  constructor(e) {
    super(`Lantern refused: ${e}`);
    this.problem = e;
  }
};
async function postLantern(e, t = fetch) {
  if (import.meta.env.MODE === "pages") return crypto.randomUUID();
  let n;
  try {
    n = await t("/api/lanterns", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(e),
    });
  } catch {
    throw new LanternError("down");
  }
  let r = await n.json().catch(() => null);
  let i = typeof r == "object" && r ? r : {};
  if (n.status === 201 && typeof i.id == "string") return i.id;
  throw new LanternError(
    ct(i.error) ? i.error : n.status === 429 ? "rate" : "down",
  );
}
var jt = getStorage();
var useLanterns = createStore()((e, t) => ({
  lit: [],
  mine: Tt(readPending(jt), null, Date.now()),
  status: "idle",
  loadedAt: -1 / 0,
  reading: null,
  composing: false,
  load: async (n = false) => {
    let r = t();
    if (!(
      r.status === "loading" ||
      (!n && r.status === "ready" && performance.now() - r.loadedAt < 6e4)
    )) {
      e({
        status: "loading",
      });
      try {
        let n = await fetchLanterns();
        let r = Tt(t().mine, n, Date.now());
        writePending(jt, r);
        e({
          lit: n,
          mine: r,
          status: "ready",
          loadedAt: performance.now(),
        });
      } catch {
        e({
          status: "failed",
          loadedAt: performance.now(),
        });
      }
    }
  },
  addMine: (n) => {
    let r = Tt([n, ...t().mine], t().lit, Date.now());
    writePending(jt, r);
    e({
      mine: r,
    });
  },
  read: (n) => {
    t().reading !== n &&
      e({
        reading: n,
      });
  },
  askToWrite: () =>
    e({
      composing: true,
      reading: null,
    }),
  stopAsking: () => {
    t().composing &&
      e({
        composing: false,
      });
  },
  fillSample: (t) => {
    let n = Date.now();
    e({
      lit: Array.from(
        {
          length: t,
        },
        (e, t) => ({
          id: `sample-${t}`,
          message: `Sample lantern ${t + 1} (only in this browser, from #debug)`,
          name: t % 3 == 0 ? null : `Visitor ${t + 1}`,
          country: t % 4 == 0 ? "IN" : null,
          at: new Date(n - t * 6e4).toISOString(),
        }),
      ),
      status: "ready",
      loadedAt: performance.now(),
    });
  },
}));
var lanternStyles = {
  section: "lantern-section",
  intro: "lantern-intro",
  form: "lantern-form",
  sent: "lantern-sent",
  counter: "lantern-counter",
  check: "lantern-check",
  sentLine: "lantern-sentLine",
  toggle: "lantern-toggle",
  list: "lantern-list",
  message: "lantern-message",
  detail: "lantern-detail",
};
function scrollToField(e, t, n = 8) {
  let r = e.parentElement;
  for (; r && !/(auto|scroll)/.test(getComputedStyle(r).overflowY);)
    r = r.parentElement;
  if (!r) return;
  let i =
    r.scrollTop +
    e.getBoundingClientRect().top -
    r.getBoundingClientRect().top -
    n;
  r.scrollTo({
    top: Math.max(0, i),
    behavior: t ? "smooth" : "auto",
  });
}
var Rt = (load) => load();
var LanternForm = React.lazy(() => Rt(() => import("./LanternForm.js"), []));
var Bt = portfolio.ui.lanterns;
function LanternHill() {
  let e = React.useId();
  let t = useLanterns((e) => e.lit);
  let n = useLanterns((e) => e.mine);
  let r = React.useMemo(() => visibleLanterns(t, n), [t, n]);
  let [i, a] = React.useState(false);
  let [o, s] = React.useState(false);
  let [c, l] = React.useState(false);
  let u = React.useRef(null);
  let d = React.useRef(null);
  let f = React.useRef(false);
  let p = useLanterns((e) => e.composing);
  let m = useReducedMotion();
  return (
    React.useEffect(() => void useLanterns.getState().load(), []),
    React.useEffect(() => {
      if (!p) return;
      useLanterns.getState().stopAsking();
      let e = d.current?.querySelector("form");
      e
        ? (e.querySelector("textarea")?.focus({
            preventScroll: true,
          }),
          scrollToField(e, !m))
        : (s(true), a(true));
    }, [p, m]),
    React.useEffect(() => {
      !i && f.current && u.current?.focus();
      f.current = false;
    }, [i]),
    jsxRuntime.jsxs("section", {
      ref: d,
      className: lanternStyles.section,
      "aria-labelledby": `${e}-heading`,
      children: [
        jsxRuntime.jsx("h4", {
          id: `${e}-heading`,
          children: Bt.heading,
        }),
        jsxRuntime.jsx("p", {
          className: lanternStyles.intro,
          children: Bt.intro,
        }),
        i
          ? jsxRuntime.jsx(React.Suspense, {
              fallback: null,
              children: jsxRuntime.jsx(LanternForm, {
                onClose: () => {
                  f.current = true;
                  a(false);
                  s(false);
                },
                reveal: o,
              }),
            })
          : jsxRuntime.jsx("p", {
              children: jsxRuntime.jsx("button", {
                ref: u,
                type: "button",
                className: "btn btn-primary",
                onClick: () => a(true),
                children: Bt.open,
              }),
            }),
        jsxRuntime.jsx("p", {
          children: jsxRuntime.jsx("button", {
            type: "button",
            className: lanternStyles.toggle,
            "aria-expanded": c,
            "aria-controls": `${e}-list`,
            onClick: () => l(!c),
            children: c
              ? Bt.hide
              : format(Bt.read, {
                  count: r.length,
                }),
          }),
        }),
        jsxRuntime.jsx("div", {
          id: `${e}-list`,
          hidden: !c,
          children:
            r.length > 0
              ? jsxRuntime.jsx("ul", {
                  className: lanternStyles.list,
                  "aria-label": Bt.listLabel,
                  children: r.map((e) =>
                    jsxRuntime.jsxs(
                      "li",
                      {
                        "data-waiting": e.waiting || void 0,
                        children: [
                          jsxRuntime.jsx("span", {
                            className: lanternStyles.message,
                            children: e.message,
                          }),
                          jsxRuntime.jsx("span", {
                            className: lanternStyles.detail,
                            children: signature(e),
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                })
              : jsxRuntime.jsx("p", {
                  className: lanternStyles.intro,
                  children: Bt.none,
                }),
        }),
      ],
    })
  );
}
var Ht = 0.8;
var Ut = 0.78;
var Wt = 0.42000000000000004;
var Gt = 0.42;
var Kt = [
  {
    kind: "engine",
    front: 1.45,
    rear: 1.34,
    wheels: [
      {
        x: -0.55,
        r: 0.24,
        driving: true,
      },
      {
        x: 0,
        r: 0.24,
        driving: true,
      },
      {
        x: 0.5,
        r: 0.24,
        driving: true,
      },
      {
        x: 0.98,
        r: 0.13,
        driving: false,
      },
    ],
  },
  {
    kind: "goods",
    front: 0.97,
    rear: 0.97,
    wheels: [
      {
        x: -0.48,
        r: 0.19,
        driving: false,
      },
      {
        x: 0.48,
        r: 0.19,
        driving: false,
      },
    ],
  },
  {
    kind: "coach",
    front: 0.97,
    rear: 0.97,
    wheels: [
      {
        x: -0.48,
        r: 0.19,
        driving: false,
      },
      {
        x: 0.48,
        r: 0.19,
        driving: false,
      },
    ],
  },
];
var qt = {
  stack: [1.05, 1.62, 0],
  headlamp: [1.55, 1.26, 0],
  crank: 0.55,
  drivingRadius: 0.24,
};
var Jt = Kt.reduce((e, t, n) => {
  if (n === 0) return [0];
  let r = Kt[n - 1];
  return (e.push(e[n - 1] - (r.rear + Gt + t.front) * Ht), e);
}, []);
var Yt = Kt[0].front * Ht;
var Xt = Jt[Jt.length - 1] - Kt[Kt.length - 1].rear * Ht;
var Zt = -(Yt + Xt) / 2;
var Qt = 0.3 * Gt * Ht;
function $t(e, t) {
  let n = e % t;
  return n < 0 ? n + t : n;
}
function j(e, t, n) {
  let r = $t(t - e, n);
  return (r > n / 2 && (r -= n), r);
}
function en(e, t) {
  return $t(e + Zt, t);
}
function tn(e, t, n) {
  return (((e + t) % n) + n) % n;
}
var nn = portfolio.stops.map((e) => e.id);
var rn = portfolio.stops
  .filter((e) => e.building === "observatory")
  .map((e) => e.id);
function neighborStop(e, t) {
  return nn[tn(nn.indexOf(e.destination ?? e.currentStop), t, nn.length)];
}
var on = (e, t) => (e.includes(t) ? e : [...e, t]);
var sn = (e, t) => Ce(e) && isPhoto(t);
var cn = {
  currentStop: nn[0],
  destination: null,
  screen: "landing",
  card: null,
  pendingItem: null,
  visited: [],
  framingRequests: 0,
  skill: null,
  mailFlights: 0,
  galleryOpen: false,
  cab: false,
  loop: null,
};
var useJourney = createStore((e, t) => ({
  ...cn,
  visited: loadVisited(),
  travelTo: (n, r = null) => {
    let {
      currentStop: i,
      destination: a,
      screen: o,
      framingRequests: s,
      visited: c,
    } = t();
    if (n === (a ?? i)) {
      if (a) {
        e({
          pendingItem: r ?? t().pendingItem,
          screen: "journey",
          loop: null,
        });
        return;
      }
      e({
        screen: "journey",
        card: {
          stop: n,
          item: r,
        },
        visited: on(c, n),
        framingRequests: s + 1,
        galleryOpen: (t().galleryOpen && Ce(n)) || sn(n, r),
      });
    } else
      (e({
        destination: n,
        pendingItem: r,
        card: null,
        screen: "journey",
        skill: null,
        galleryOpen: false,
        loop: null,
      }),
        o === "landing" &&
          e({
            visited: on(c, i),
          }));
  },
  arrive: (t) =>
    e((e) => {
      let n = e.loop !== null;
      let r = (e.loop?.left ?? 0) - 1;
      let i = e.screen === "journey" && !n;
      return {
        currentStop: t,
        destination: null,
        visited: on(e.visited, t),
        card: i
          ? {
              stop: t,
              item: e.pendingItem,
            }
          : null,
        pendingItem: null,
        galleryOpen: i && sn(t, e.pendingItem),
        loop:
          n && r > 0
            ? {
                left: r,
              }
            : null,
      };
    }),
  next: () => t().travelTo(neighborStop(t(), 1)),
  previous: () => t().travelTo(neighborStop(t(), -1)),
  land: (t, n = null) =>
    e((e) => ({
      currentStop: t,
      destination: null,
      screen: "journey",
      card: {
        stop: t,
        item: n,
      },
      pendingItem: null,
      visited: on(e.visited, t),
      skill: null,
      galleryOpen: sn(t, n),
      loop: null,
    })),
  startJourney: () => t().travelTo(nn[0]),
  showLanding: () =>
    e({
      screen: "landing",
      card: null,
      skill: null,
      galleryOpen: false,
      cab: false,
      loop: null,
    }),
  openCard: (n = null) => {
    let { destination: r, currentStop: i } = t();
    r ||
      e({
        screen: "journey",
        card: {
          stop: i,
          item: n,
        },
      });
  },
  closeCard: () =>
    e({
      card: null,
      galleryOpen: false,
    }),
  setCardItem: (n) => {
    let { card: r } = t();
    r &&
      r.item !== n &&
      e({
        card: {
          ...r,
          item: n,
        },
        ...(sn(r.stop, n)
          ? {
              galleryOpen: true,
            }
          : {}),
      });
  },
  resetJourney: () =>
    e({
      visited: [],
      skill: null,
    }),
  showSkill: (n) => {
    let { destination: r, currentStop: i, screen: a } = t();
    (n === null || (r === null && a === "journey" && rn.includes(i))) &&
      e({
        skill: n,
      });
  },
  sendMailPlane: () =>
    e((e) => ({
      mailFlights: e.mailFlights + 1,
    })),
  openGallery: (n = null) => {
    let { destination: r, currentStop: i, screen: a } = t();
    r === null &&
      a === "journey" &&
      Ce(i) &&
      e({
        card: {
          stop: i,
          item: isPhoto(n) ? n : null,
        },
        galleryOpen: true,
      });
  },
  closeGallery: () => {
    let { card: n } = t();
    e({
      galleryOpen: false,
      card:
        n && sn(n.stop, n.item)
          ? {
              ...n,
              item: null,
            }
          : n,
    });
  },
  tapBuilding: (e, n = null) => {
    let { destination: r, currentStop: i, screen: a } = t();
    Ce(e) && r === null && i === e && a === "journey"
      ? t().openGallery()
      : t().travelTo(e, n);
  },
  enterCab: () => {
    t().screen === "journey" &&
      e({
        cab: true,
      });
  },
  leaveCab: () =>
    e({
      cab: false,
      loop: null,
    }),
  rideLoop: () => {
    let { cab: n, destination: r, loop: i } = t();
    n &&
      r === null &&
      i === null &&
      (e({
        loop: {
          left: nn.length,
        },
        card: null,
        galleryOpen: false,
        skill: null,
      }),
      t().loopLeg());
  },
  stopLoop: () =>
    e({
      loop: null,
    }),
  loopLeg: () => {
    let n = t();
    n.loop !== null &&
      n.destination === null &&
      e({
        destination: neighborStop(n, 1),
        pendingItem: null,
        card: null,
        skill: null,
        galleryOpen: false,
      });
  },
}));
useJourney.subscribe((e, t) => {
  e.visited !== t.visited && saveVisited(e.visited);
});
var un = {
  name: "",
  email: "",
  message: "",
  honeypot: "",
};
var dn = {
  name: 80,
  email: 254,
  message: 2e3,
};
function postcardEndpoint(e = import.meta.env.VITE_POSTCARD_ENDPOINT) {
  let t = e?.trim();
  return t && /^https:\/\/\S+$/.test(t) ? t : null;
}
var pn = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validatePostcard(e, t) {
  let n = {};
  return (
    e.name.trim() || (n.name = t.required),
    e.email.trim()
      ? pn.test(e.email.trim()) || (n.email = t.badEmail)
      : (n.email = t.required),
    e.message.trim() || (n.message = t.required),
    n
  );
}
function subject(e, t) {
  return format(t, {
    name: e.name.trim() || "\u2026",
  });
}
function mailTo(e, t, n) {
  let r = [e.name.trim(), e.email.trim()].filter(Boolean).join(", ");
  let i = r ? `${e.message.trim()}\r\n\r\n${r}` : e.message.trim();
  return `mailto:${t}?subject=${encodeURIComponent(subject(e, n))}&body=${encodeURIComponent(i)}`;
}
async function sendPostcard(e, t, n, r = fetch) {
  if (e.honeypot.trim()) return "dropped";
  let i = await r(t, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: e.name.trim(),
      email: e.email.trim(),
      message: e.message.trim(),
      _subject: subject(e, n),
    }),
  });
  if (!i.ok) throw Error(`Form service answered ${i.status}`);
  return "sent";
}
var postcardStyles = {
  wrap: "postcard-wrap",
  postcard: "postcard-postcard",
  flipper: "postcard-flipper",
  front: "postcard-front",
  back: "postcard-back",
  intro: "postcard-intro",
  field: "postcard-field",
  input: "postcard-input",
  error: "postcard-error",
  failed: "postcard-failed",
  honeypot: "postcard-honeypot",
  actions: "postcard-actions",
  link: "postcard-link",
  privacy: "postcard-privacy",
  sent: "postcard-sent",
  stamp: "postcard-stamp",
  slam: "postcard-slam",
};
var { contact: vn, ui: yn } = portfolio;
var postcardLabels = yn.postcard;
var bn = 1100;
var xn = un;
var Sn = (e) => {
  xn = e;
};
function Postcard() {
  let e = useReducedMotion();
  let t = postcardEndpoint();
  let n = React.useId();
  let [r, i] = React.useState(() => xn);
  let [a, o] = React.useState({});
  let [s, c] = React.useState("idle");
  let l = React.useRef(null);
  let u = React.useRef(null);
  let d = React.useRef(void 0);
  let f = s === "sent";
  React.useEffect(() => () => window.clearTimeout(d.current), []);
  React.useEffect(() => {
    f && l.current?.focus();
  }, [f]);
  let p = (e, t) => {
    let n = {
      ...r,
      [e]: t,
    };
    Sn(n);
    i(n);
    e !== "honeypot" &&
      a[e] &&
      o({
        ...a,
        [e]: void 0,
      });
  };
  let m = async (i) => {
    if ((i.preventDefault(), s === "sending")) return;
    let a = validatePostcard(r, postcardLabels);
    o(a);
    let l = ["name", "email", "message"].find((e) => a[e]);
    if (l) document.getElementById(`${n}-${l}`)?.focus();
    else {
      c("sending");
      try {
        if (t) {
          await sendPostcard(r, t, postcardLabels.subject);
          Sn(un);
        } else {
          window.location.href = mailTo(r, vn.email, postcardLabels.subject);
        }
        c("sent");
        d.current = window.setTimeout(
          () => useJourney.getState().sendMailPlane(),
          e ? 0 : bn,
        );
      } catch {
        c("error");
      }
    }
  };
  let g = () => {
    i(un);
    o({});
    c("idle");
    requestAnimationFrame(() => u.current?.focus());
  };
  let _ = (e, t, i, o = "text", c) => {
    let l = `${n}-${e}`;
    let d = `${l}-error`;
    let f = {
      id: l,
      name: e,
      value: r[e],
      maxLength: dn[e],
      required: true,
      "aria-invalid": a[e] ? true : void 0,
      "aria-describedby": a[e] ? d : void 0,
      className: postcardStyles.input,
      disabled: s === "sending",
    };
    return jsxRuntime.jsxs("div", {
      className: postcardStyles.field,
      children: [
        jsxRuntime.jsx("label", {
          htmlFor: l,
          children: t,
        }),
        i === "textarea"
          ? jsxRuntime.jsx("textarea", {
              ...f,
              rows: 4,
              onChange: (t) => p(e, t.target.value),
            })
          : jsxRuntime.jsx("input", {
              ...f,
              ref: e === "name" ? u : void 0,
              type: o,
              autoComplete: c,
              onChange: (t) => p(e, t.target.value),
            }),
        a[e] &&
          jsxRuntime.jsx("p", {
            id: d,
            className: postcardStyles.error,
            children: a[e],
          }),
      ],
    });
  };
  let v = mailTo(r, vn.email, postcardLabels.subject);
  return jsxRuntime.jsxs("section", {
    className: postcardStyles.wrap,
    "aria-labelledby": `${n}-heading`,
    "data-reduced": e || void 0,
    children: [
      jsxRuntime.jsx("h4", {
        id: `${n}-heading`,
        children: postcardLabels.heading,
      }),
      jsxRuntime.jsx("div", {
        className: postcardStyles.postcard,
        children: jsxRuntime.jsxs("div", {
          className: postcardStyles.flipper,
          "data-flipped": f || void 0,
          children: [
            jsxRuntime.jsxs("form", {
              className: postcardStyles.front,
              onSubmit: m,
              noValidate: true,
              inert: f,
              "aria-busy": s === "sending" || void 0,
              children: [
                jsxRuntime.jsx("p", {
                  className: postcardStyles.intro,
                  children: t
                    ? postcardLabels.intro
                    : "Write a few lines, then send the postcard from your email app.",
                }),
                _("name", postcardLabels.name, "input", "text", "name"),
                _("email", postcardLabels.email, "input", "email", "email"),
                _("message", postcardLabels.message, "textarea"),
                jsxRuntime.jsxs("div", {
                  className: postcardStyles.honeypot,
                  "aria-hidden": "true",
                  children: [
                    jsxRuntime.jsx("label", {
                      htmlFor: `${n}-gotcha`,
                      children: "_gotcha",
                    }),
                    jsxRuntime.jsx("input", {
                      id: `${n}-gotcha`,
                      name: "_gotcha",
                      tabIndex: -1,
                      autoComplete: "off",
                      value: r.honeypot,
                      onChange: (e) => p("honeypot", e.target.value),
                    }),
                  ],
                }),
                s === "error" &&
                  jsxRuntime.jsx("p", {
                    role: "alert",
                    className: postcardStyles.failed,
                    children: postcardLabels.error,
                  }),
                jsxRuntime.jsxs("div", {
                  className: postcardStyles.actions,
                  children: [
                    jsxRuntime.jsx("button", {
                      type: "submit",
                      className: "btn btn-primary",
                      disabled: s === "sending",
                      children: !t
                        ? postcardLabels.byEmailOnly
                        : s === "sending"
                          ? postcardLabels.sending
                          : s === "error"
                            ? postcardLabels.retry
                            : postcardLabels.send,
                    }),
                    t &&
                      s === "error" &&
                      jsxRuntime.jsx("a", {
                        className: postcardStyles.link,
                        href: v,
                        children: postcardLabels.emailInstead,
                      }),
                  ],
                }),
                jsxRuntime.jsx("p", {
                  className: postcardStyles.privacy,
                  children: postcardLabels.privacy,
                }),
              ],
            }),
            jsxRuntime.jsxs("div", {
              className: postcardStyles.back,
              inert: !f,
              children: [
                jsxRuntime.jsxs("div", {
                  className: postcardStyles.stamp,
                  "aria-hidden": "true",
                  children: [
                    jsxRuntime.jsx(StopIcon, {
                      icon: "envelope",
                      size: 26,
                    }),
                    jsxRuntime.jsx("span", {
                      children: t ? postcardLabels.stamp : "Draft",
                    }),
                  ],
                }),
                jsxRuntime.jsx("p", {
                  ref: l,
                  tabIndex: -1,
                  className: postcardStyles.sent,
                  role: "status",
                  children: f
                    ? t
                      ? postcardLabels.sent
                      : "Finish sending in your email app. If it didn’t open, email " +
                        vn.email +
                        "."
                    : "",
                }),
                jsxRuntime.jsx("button", {
                  type: "button",
                  className: "btn btn-ghost",
                  onClick: t ? g : () => c("idle"),
                  children: t ? postcardLabels.again : "Edit postcard",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
var wn = portfolio.ui.caseStudy;
function CaseStudy({ study: e }) {
  let t = values(e.whatIDid);
  let n = values(e.results);
  let r = values(e.stack);
  let i = (e.links ?? []).filter((e) => hasValue(e.url));
  return jsxRuntime.jsxs("div", {
    className: contentStyles.caseStudy,
    children: [
      hasValue(e.context) &&
        jsxRuntime.jsxs("section", {
          children: [
            jsxRuntime.jsx("h4", {
              children: wn.context,
            }),
            jsxRuntime.jsx("p", {
              children: jsxRuntime.jsx(TextValue, {
                value: e.context,
              }),
            }),
          ],
        }),
      hasValue(e.users) &&
        jsxRuntime.jsxs("section", {
          children: [
            jsxRuntime.jsx("h4", {
              children: wn.users,
            }),
            jsxRuntime.jsx("p", {
              children: jsxRuntime.jsx(TextValue, {
                value: e.users,
              }),
            }),
          ],
        }),
      t.length > 0 &&
        jsxRuntime.jsxs("section", {
          children: [
            jsxRuntime.jsx("h4", {
              children: wn.whatIDid,
            }),
            jsxRuntime.jsx("ul", {
              children: t.map((e) =>
                jsxRuntime.jsx(
                  "li",
                  {
                    children: jsxRuntime.jsx(TextValue, {
                      value: e,
                    }),
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
      n.length > 0 &&
        jsxRuntime.jsxs("section", {
          children: [
            jsxRuntime.jsx("h4", {
              children: wn.results,
            }),
            jsxRuntime.jsx("ul", {
              children: n.map((e) =>
                jsxRuntime.jsx(
                  "li",
                  {
                    children: jsxRuntime.jsx(TextValue, {
                      value: e,
                    }),
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
      r.length > 0 &&
        jsxRuntime.jsxs("section", {
          children: [
            jsxRuntime.jsx("h4", {
              children: wn.stack,
            }),
            jsxRuntime.jsx("ul", {
              className: contentStyles.chips,
              children: r.map((e) =>
                jsxRuntime.jsx(
                  "li",
                  {
                    children: jsxRuntime.jsx(TextValue, {
                      value: e,
                    }),
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
      (i.length > 0 || hasValue(e.linksNote)) &&
        jsxRuntime.jsxs("section", {
          children: [
            jsxRuntime.jsx("h4", {
              children: wn.links,
            }),
            i.length > 0
              ? jsxRuntime.jsx("ul", {
                  children: i.map((e) =>
                    jsxRuntime.jsx(
                      "li",
                      {
                        children: jsxRuntime.jsx("a", {
                          href: e.url,
                          target: "_blank",
                          rel: "noreferrer",
                          children: jsxRuntime.jsx(TextValue, {
                            value: e.label,
                          }),
                        }),
                      },
                      e.url,
                    ),
                  ),
                })
              : jsxRuntime.jsx("p", {
                  children: jsxRuntime.jsx(TextValue, {
                    value: e.linksNote,
                  }),
                }),
          ],
        }),
    ],
  });
}
var En = portfolio.ui.card;
function Entry({
  id: e,
  collapsible: t,
  expanded: n,
  onToggle: r,
  onRelated: i,
  anchorId: a,
}) {
  let o = React.useId();
  let s = de(e);
  if (!s) return null;
  let c = s.kind === "job" ? s.job.caseStudy : s.project.caseStudy;
  let l = (s.kind === "job" ? s.job.relatedIds : s.project.relatedIds) ?? [];
  let u = !t || n;
  return jsxRuntime.jsxs("article", {
    className: contentStyles.entry,
    id: a,
    "data-open": u || void 0,
    children: [
      s.kind === "job"
        ? jsxRuntime.jsxs("header", {
            children: [
              jsxRuntime.jsxs("h3", {
                children: [
                  s.job.company,
                  s.job.formerly &&
                    jsxRuntime.jsxs("span", {
                      className: contentStyles.formerly,
                      children: [" (", s.job.formerly, ")"],
                    }),
                  s.job.tag &&
                    jsxRuntime.jsxs("span", {
                      className: contentStyles.formerly,
                      children: [" (", s.job.tag, ")"],
                    }),
                ],
              }),
              jsxRuntime.jsx("p", {
                className: contentStyles.role,
                children: jsxRuntime.jsx(TextValue, {
                  value: s.job.role,
                }),
              }),
              jsxRuntime.jsxs("p", {
                className: contentStyles.meta,
                children: [
                  dateRange(s.job.start, s.job.end),
                  hasValue(s.job.location) &&
                    jsxRuntime.jsxs(jsxRuntime.Fragment, {
                      children: [
                        " \xB7 ",
                        jsxRuntime.jsx(TextValue, {
                          value: s.job.location,
                        }),
                      ],
                    }),
                  hasValue(s.job.team) &&
                    jsxRuntime.jsxs(jsxRuntime.Fragment, {
                      children: [
                        " \xB7 ",
                        jsxRuntime.jsx(TextValue, {
                          value: s.job.team,
                        }),
                      ],
                    }),
                ],
              }),
            ],
          })
        : jsxRuntime.jsxs("header", {
            children: [
              jsxRuntime.jsx("h3", {
                children: s.project.name,
              }),
              hasValue(s.project.tagline) &&
                jsxRuntime.jsx("p", {
                  className: contentStyles.tagline,
                  children: jsxRuntime.jsx(TextValue, {
                    value: s.project.tagline,
                  }),
                }),
              jsxRuntime.jsx("p", {
                className: contentStyles.meta,
                children: jsxRuntime.jsx(TextValue, {
                  value: s.project.role,
                }),
              }),
            ],
          }),
      hasValue(s.kind === "job" ? s.job.summary : s.project.summary) &&
        jsxRuntime.jsx("p", {
          className: contentStyles.summary,
          children: jsxRuntime.jsx(TextValue, {
            value: s.kind === "job" ? s.job.summary : s.project.summary,
          }),
        }),
      c &&
        t &&
        jsxRuntime.jsxs("button", {
          type: "button",
          className: contentStyles.disclosure,
          "aria-expanded": u,
          "aria-controls": o,
          onClick: () => r?.(e),
          children: [
            jsxRuntime.jsx("span", {
              "aria-hidden": "true",
              className: contentStyles.chevron,
            }),
            u ? En.hideCaseStudy : En.readCaseStudy,
          ],
        }),
      c &&
        jsxRuntime.jsx("div", {
          id: o,
          hidden: !u,
          className: contentStyles.region,
          children:
            u &&
            jsxRuntime.jsx(CaseStudy, {
              study: c,
            }),
        }),
      l.length > 0 &&
        jsxRuntime.jsxs("p", {
          className: contentStyles.related,
          children: [
            En.related,
            ":",
            " ",
            l.map((e, t) =>
              jsxRuntime.jsxs(
                "span",
                {
                  children: [
                    t > 0 && ", ",
                    jsxRuntime.jsx("button", {
                      type: "button",
                      className: contentStyles.linkButton,
                      onClick: () => i?.(e),
                      children: itemName(e),
                    }),
                  ],
                },
                e,
              ),
            ),
          ],
        }),
    ],
  });
}
var {
  profile: On,
  education: kn,
  skills: An,
  achievements: jn,
  gallery: Mn,
  ui: Nn,
} = portfolio;
function StopContent({
  stop: e,
  mode: t,
  openItem: n = null,
  onToggleItem: r,
  onRelated: i,
  homeActions: a,
  anchorPrefix: o,
  selectedSkill: s = null,
  onSkill: c,
  onGallery: l,
}) {
  switch (e.building) {
    case "homeStation":
      return jsxRuntime.jsxs("div", {
        className: contentStyles.body,
        children: [
          jsxRuntime.jsx("h3", {
            className: contentStyles.name,
            children: On.name,
          }),
          jsxRuntime.jsx("p", {
            className: contentStyles.lead,
            children: jsxRuntime.jsx(TextValue, {
              value: On.intro,
            }),
          }),
          jsxRuntime.jsx("p", {
            className: contentStyles.hint,
            children: Nn.home.hint,
          }),
          a,
          jsxRuntime.jsx(ContactLinks, {}),
        ],
      });
    case "cottage":
      return jsxRuntime.jsxs("div", {
        className: contentStyles.body,
        children: [
          hasValue(On.photo.src) &&
            jsxRuntime.jsx("img", {
              className: contentStyles.photo,
              src: On.photo.src,
              alt: On.photo.alt,
              loading: "lazy",
            }),
          hasValue(On.bio) &&
            jsxRuntime.jsx("p", {
              className: contentStyles.lead,
              children: jsxRuntime.jsx(TextValue, {
                value: On.bio,
              }),
            }),
          values(On.interests).length > 0 &&
            jsxRuntime.jsxs("section", {
              children: [
                jsxRuntime.jsx("h3", {
                  children: Nn.about.interests,
                }),
                jsxRuntime.jsx("ul", {
                  className: contentStyles.chips,
                  children: values(On.interests).map((e) =>
                    jsxRuntime.jsx(
                      "li",
                      {
                        children: jsxRuntime.jsx(TextValue, {
                          value: e,
                        }),
                      },
                      e,
                    ),
                  ),
                }),
              ],
            }),
        ],
      });
    case "campusHall":
      return jsxRuntime.jsx("div", {
        className: contentStyles.body,
        children: kn.map((e) =>
          jsxRuntime.jsxs(
            "article",
            {
              className: contentStyles.entry,
              "data-open": true,
              children: [
                jsxRuntime.jsxs("header", {
                  children: [
                    jsxRuntime.jsx("h3", {
                      children: e.school,
                    }),
                    (e.qualification || e.field) &&
                      jsxRuntime.jsx("p", {
                        className: contentStyles.role,
                        children: [e.qualification, e.field]
                          .filter(me)
                          .join(", "),
                      }),
                    jsxRuntime.jsxs("p", {
                      className: contentStyles.meta,
                      children: [
                        dateRange(e.start, e.end),
                        hasValue(e.location) &&
                          jsxRuntime.jsxs(jsxRuntime.Fragment, {
                            children: [
                              " \xB7 ",
                              jsxRuntime.jsx(TextValue, {
                                value: e.location,
                              }),
                            ],
                          }),
                      ],
                    }),
                  ],
                }),
                hasValue(e.minor) &&
                  jsxRuntime.jsxs("p", {
                    children: [
                      Nn.education.minor,
                      ": ",
                      jsxRuntime.jsx(TextValue, {
                        value: e.minor,
                      }),
                    ],
                  }),
                e.scores.length > 0 &&
                  jsxRuntime.jsx("dl", {
                    className: contentStyles.scores,
                    "aria-label": Nn.education.scores,
                    children: e.scores.map((e) =>
                      jsxRuntime.jsxs(
                        "div",
                        {
                          children: [
                            jsxRuntime.jsx("dt", {
                              children: e.label,
                            }),
                            jsxRuntime.jsx("dd", {
                              children: jsxRuntime.jsx(TextValue, {
                                value: e.value,
                              }),
                            }),
                          ],
                        },
                        e.label,
                      ),
                    ),
                  }),
                values(e.coursework).length > 0 &&
                  jsxRuntime.jsxs("section", {
                    children: [
                      jsxRuntime.jsx("h4", {
                        children: Nn.education.coursework,
                      }),
                      jsxRuntime.jsx("ul", {
                        className: contentStyles.chips,
                        children: values(e.coursework).map((e) =>
                          jsxRuntime.jsx(
                            "li",
                            {
                              children: jsxRuntime.jsx(TextValue, {
                                value: e,
                              }),
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
              ],
            },
            e.id,
          ),
        ),
      });
    case "cluster":
      return jsxRuntime.jsx("div", {
        className: contentStyles.body,
        children: (e.childIds ?? []).map((e) =>
          jsxRuntime.jsx(
            Entry,
            {
              id: e,
              collapsible: t === "card",
              expanded: n === e,
              onToggle: r,
              onRelated: i,
              anchorId: o ? `${o}${e}` : void 0,
            },
            e,
          ),
        ),
      });
    case "observatory":
      return jsxRuntime.jsxs("div", {
        className: contentStyles.body,
        children: [
          c &&
            jsxRuntime.jsx("p", {
              className: contentStyles.hint,
              children: Nn.skills.showInGarden,
            }),
          An.map((e) =>
            jsxRuntime.jsxs(
              "section",
              {
                className: contentStyles.entry,
                "data-open": true,
                children: [
                  jsxRuntime.jsx("h3", {
                    children: e.name,
                  }),
                  jsxRuntime.jsx("ul", {
                    className: contentStyles.skills,
                    children: e.skills.map((e) => {
                      let t = values(e.usedIn);
                      return jsxRuntime.jsxs(
                        "li",
                        {
                          children: [
                            c
                              ? jsxRuntime.jsx("button", {
                                  type: "button",
                                  className: contentStyles.skillButton,
                                  "aria-pressed": s === e.id,
                                  onClick: () => c(e.id),
                                  children: e.name,
                                })
                              : jsxRuntime.jsx("span", {
                                  className: contentStyles.skillName,
                                  children: e.name,
                                }),
                            t.length > 0 &&
                              jsxRuntime.jsxs("span", {
                                className: contentStyles.meta,
                                children: [
                                  " ",
                                  Nn.skills.usedIn,
                                  ":",
                                  " ",
                                  t.map((e, t) =>
                                    jsxRuntime.jsxs(
                                      "span",
                                      {
                                        children: [
                                          t > 0 && ", ",
                                          jsxRuntime.jsx(TextValue, {
                                            value: ae(e) ? e : itemName(e),
                                          }),
                                        ],
                                      },
                                      e,
                                    ),
                                  ),
                                ],
                              }),
                          ],
                        },
                        e.id,
                      );
                    }),
                  }),
                ],
              },
              e.id,
            ),
          ),
        ],
      });
    case "trophyHall":
      return jsxRuntime.jsx("div", {
        className: contentStyles.body,
        children: jn.map((e) =>
          jsxRuntime.jsxs(
            "article",
            {
              className: contentStyles.entry,
              "data-open": true,
              children: [
                jsxRuntime.jsxs("header", {
                  children: [
                    jsxRuntime.jsx("h3", {
                      children: e.title,
                    }),
                    hasValue(e.year) &&
                      jsxRuntime.jsx("p", {
                        className: contentStyles.meta,
                        children: jsxRuntime.jsx(TextValue, {
                          value: e.year,
                        }),
                      }),
                  ],
                }),
                jsxRuntime.jsx("ul", {
                  children: values(e.results).map((e) =>
                    jsxRuntime.jsx(
                      "li",
                      {
                        children: jsxRuntime.jsx(TextValue, {
                          value: e,
                        }),
                      },
                      e,
                    ),
                  ),
                }),
                hasValue(e.details) &&
                  jsxRuntime.jsx("p", {
                    children: jsxRuntime.jsx(TextValue, {
                      value: e.details,
                    }),
                  }),
              ],
            },
            e.id,
          ),
        ),
      });
    case "galleryHouse":
      return Mn.length === 0
        ? jsxRuntime.jsx("div", {
            className: contentStyles.body,
            children: jsxRuntime.jsx("p", {
              className: contentStyles.lead,
              children: Nn.gallery.placeholder,
            }),
          })
        : t === "card"
          ? jsxRuntime.jsxs("div", {
              className: contentStyles.body,
              children: [
                jsxRuntime.jsx("ul", {
                  className: contentStyles.photoRow,
                  children: Mn.map((e) =>
                    jsxRuntime.jsx(
                      "li",
                      {
                        children: jsxRuntime.jsx("button", {
                          type: "button",
                          className: contentStyles.photoButton,
                          onClick: () => l?.(e.id),
                          children: jsxRuntime.jsx("img", {
                            src: e.thumb,
                            alt: e.alt,
                            width: e.w,
                            height: e.h,
                            loading: "lazy",
                            decoding: "async",
                            style: {
                              backgroundColor: e.tint,
                            },
                          }),
                        }),
                      },
                      e.id,
                    ),
                  ),
                }),
                jsxRuntime.jsx("p", {
                  children: jsxRuntime.jsx("button", {
                    type: "button",
                    className: "btn btn-ghost",
                    onClick: () => l?.(null),
                    children: Nn.gallery.open,
                  }),
                }),
              ],
            })
          : jsxRuntime.jsx("div", {
              className: contentStyles.body,
              children: jsxRuntime.jsx("ul", {
                className: contentStyles.thumbs,
                children: Mn.map((e) =>
                  jsxRuntime.jsx(
                    "li",
                    {
                      children: jsxRuntime.jsxs("figure", {
                        children: [
                          jsxRuntime.jsx("a", {
                            href: e.src,
                            children: jsxRuntime.jsx("img", {
                              src: e.thumb,
                              alt: e.alt,
                              width: e.w,
                              height: e.h,
                              loading: "lazy",
                              decoding: "async",
                              style: {
                                backgroundColor: e.tint,
                              },
                            }),
                          }),
                          hasValue(e.caption) &&
                            jsxRuntime.jsx("figcaption", {
                              children: jsxRuntime.jsx(TextValue, {
                                value: e.caption,
                              }),
                            }),
                        ],
                      }),
                    },
                    e.id,
                  ),
                ),
              }),
            });
    case "postOffice":
      return jsxRuntime.jsxs("div", {
        className: contentStyles.body,
        children: [
          jsxRuntime.jsx(ContactLinks, {
            detailed: true,
          }),
          t === "card" && jsxRuntime.jsx(Postcard, {}),
          t === "card" && jsxRuntime.jsx(LanternHill, {}),
        ],
      });
  }
}
var Fn = {
  corner: "corner-corner",
  left: "corner-left",
  right: "corner-right",
  label: "corner-label",
};
var { contact: In, ui: Ln } = portfolio;
function CornerLinks({ onContact: e }) {
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsxs("a", {
        className: `glass ${Fn.corner} ${Fn.left}`,
        href: In.resume.href,
        download: true,
        "data-hud-panel": true,
        children: [
          jsxRuntime.jsx("svg", {
            viewBox: "0 0 24 24",
            width: "20",
            height: "20",
            "aria-hidden": "true",
            focusable: "false",
            children: jsxRuntime.jsx("path", {
              d: "M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5A.5.5 0 0 1 6.5 20V4a.5.5 0 0 1 .5-.5z M14 3.5V8h4 M12 11v6 M9.5 14.5 12 17l2.5-2.5",
            }),
          }),
          jsxRuntime.jsx("span", {
            className: Fn.label,
            children: Ln.corner.resume,
          }),
        ],
      }),
      jsxRuntime.jsxs("button", {
        type: "button",
        className: `glass ${Fn.corner} ${Fn.right}`,
        onClick: e,
        "data-hud-panel": true,
        children: [
          jsxRuntime.jsx(StopIcon, {
            icon: "envelope",
            size: 20,
          }),
          jsxRuntime.jsx("span", {
            className: Fn.label,
            children: Ln.corner.contact,
          }),
        ],
      }),
    ],
  });
}
var zn = {
  scrollRoot: "express-scrollRoot",
  page: "express-page",
  header: "express-header",
  intro: "express-intro",
  notice: "express-notice",
  tools: "express-tools",
  toc: "express-toc",
  main: "express-main",
  footer: "express-footer",
  section: "express-section",
};
var { profile: Bn, stops: Vn, ui: Hn } = portfolio;
var Un = Vn.filter((e) => e.building !== "homeStation");
var Wn = (e) => `text-${e}`;
var Gn = (e) => `text-item-${e}`;
function Kn(e) {
  let t = document.getElementById(e);
  t &&
    (t.scrollIntoView({
      block: "start",
    }),
    t.focus({
      preventScroll: true,
    }));
}
function Express({ section: e, noWebGL: t = false, onBack: n }) {
  React.useEffect(
    () => (
      document.documentElement.classList.add(zn.scrollRoot),
      () => document.documentElement.classList.remove(zn.scrollRoot)
    ),
    [],
  );
  React.useEffect(() => {
    e ? Kn(Wn(e)) : window.scrollTo(0, 0);
  }, [e]);
  let r = (e) => {
    Je(
      {
        kind: "text",
        section: e,
      },
      "replace",
    );
    Kn(Wn(e));
  };
  let i = (e) => {
    let t = parentStation(e);
    t &&
      Je(
        {
          kind: "text",
          section: t,
        },
        "replace",
      );
    Kn(Gn(e));
  };
  return jsxRuntime.jsxs("div", {
    className: zn.page,
    children: [
      jsxRuntime.jsx(CornerLinks, {
        onContact: () => r("contact"),
      }),
      jsxRuntime.jsxs("header", {
        className: zn.header,
        children: [
          jsxRuntime.jsx("h1", {
            children: Bn.name,
          }),
          jsxRuntime.jsx("p", {
            className: zn.intro,
            children: jsxRuntime.jsx(TextValue, {
              value: Bn.intro,
            }),
          }),
          t &&
            jsxRuntime.jsx("p", {
              className: zn.notice,
              role: "note",
              children: Hn.text.webglNotice,
            }),
          jsxRuntime.jsx(ContactLinks, {}),
          jsxRuntime.jsxs("div", {
            className: zn.tools,
            children: [
              !t &&
                n &&
                jsxRuntime.jsx("button", {
                  type: "button",
                  className: "btn btn-primary",
                  onClick: n,
                  children: Hn.text.back,
                }),
              jsxRuntime.jsx("button", {
                type: "button",
                className: "btn btn-ghost",
                onClick: () => window.print(),
                children: Hn.text.print,
              }),
            ],
          }),
        ],
      }),
      jsxRuntime.jsxs("nav", {
        className: zn.toc,
        "aria-labelledby": "text-contents",
        children: [
          jsxRuntime.jsx("h2", {
            id: "text-contents",
            children: Hn.text.contents,
          }),
          jsxRuntime.jsx("ol", {
            children: Un.map((e) =>
              jsxRuntime.jsx(
                "li",
                {
                  children: jsxRuntime.jsx("a", {
                    href: `#/text/${e.id}`,
                    onClick: (t) => {
                      t.preventDefault();
                      r(e.id);
                    },
                    children: e.title,
                  }),
                },
                e.id,
              ),
            ),
          }),
        ],
      }),
      jsxRuntime.jsx("main", {
        className: zn.main,
        children: Un.map((e) =>
          jsxRuntime.jsxs(
            "section",
            {
              id: Wn(e.id),
              className: zn.section,
              "aria-labelledby": `${Wn(e.id)}-title`,
              tabIndex: -1,
              children: [
                jsxRuntime.jsx("h2", {
                  id: `${Wn(e.id)}-title`,
                  children: e.title,
                }),
                jsxRuntime.jsx(StopContent, {
                  stop: e,
                  mode: "text",
                  onRelated: i,
                  anchorPrefix: "text-item-",
                }),
              ],
            },
            e.id,
          ),
        ),
      }),
      !t &&
        n &&
        jsxRuntime.jsx("footer", {
          className: zn.footer,
          children: jsxRuntime.jsx("button", {
            type: "button",
            className: "btn btn-primary",
            onClick: n,
            children: Hn.text.back,
          }),
        }),
    ],
  });
}
var Jn = class extends React.Component {
  state = {
    failed: false,
  };
  static getDerivedStateFromError() {
    return {
      failed: true,
    };
  }
  componentDidCatch(e) {
    console.error("The 3D view failed; showing the text version instead.", e);
    this.props.onError(e);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
};
var Yn;
function supportsWebGL() {
  if (Yn !== void 0) return Yn;
  try {
    let e = document.createElement("canvas");
    let t = e.getContext("webgl2") ?? e.getContext("webgl");
    Yn = t !== null;
    t?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    Yn = false;
  }
  return Yn;
}
var Planet = React.lazy(() =>
  Rt(
    () =>
      import("./Planet.js")
        .then((e) => e.t)
        .then((e) => (markLoaded("code"), e)),
    [],
  ),
);
var LookDev = React.lazy(() =>
  Rt(
    () =>
      import("./LookDev.js").then((e) => ({
        default: e.LookDev,
      })),
    [],
  ),
);
function App() {
  let {
    route: e,
    debug: t,
    view: n,
    frame: r,
    section: i,
    noWebGL: a,
  } = useRoute();
  let [o, s] = React.useState(false);
  let c = !a && !o && supportsWebGL();
  let l = React.useRef(e);
  let u = React.useRef(false);
  return (
    React.useEffect(() => {
      e === "text"
        ? (u.current ||= l.current === "planet")
        : (u.current = false);
      l.current = e;
    }, [e]),
    e === "lookdev"
      ? jsxRuntime.jsx(React.Suspense, {
          fallback: null,
          children: jsxRuntime.jsx(LookDev, {
            debug: t,
          }),
        })
      : e === "text" || !c
        ? jsxRuntime.jsx(Express, {
            section: i,
            noWebGL: !c,
            onBack: () => {
              u.current
                ? window.history.back()
                : Ye({
                    kind: "landing",
                  });
            },
          })
        : jsxRuntime.jsxs(jsxRuntime.Fragment, {
            children: [
              jsxRuntime.jsx(Jn, {
                onError: () => s(true),
                children: jsxRuntime.jsx(React.Suspense, {
                  fallback: null,
                  children: jsxRuntime.jsx(Planet, {
                    debug: t,
                    view: n,
                    frame: r,
                  }),
                }),
              }),
              jsxRuntime.jsx(Loader, {}),
            ],
          })
  );
}
function or() {}
var cr = [
  "meadow",
  "moss",
  "leaf",
  "pine",
  "wood",
  "wood-dark",
  "cream",
  "sand",
  "soil",
  "stone",
  "iron",
  "brass",
  "roof",
  "teal",
  "deep",
  "snow",
  "petal",
  "sunflower",
  "lantern",
  "shadow-tint",
  "sky-indigo",
  "sky-plum",
  "dusk-magenta",
];
var lr = ["light", "base", "dark"];
var ur = ["evening", "night"];
var dr = {
  meadow: "#9CC45A",
  moss: "#6A9A3E",
  leaf: "#4F8F3A",
  pine: "#2E6B50",
  wood: "#C47B45",
  "wood-dark": "#7A4A2E",
  cream: "#F1DDB5",
  sand: "#EBCB8B",
  soil: "#8C5A3B",
  stone: "#A99D92",
  iron: "#3F3D56",
  brass: "#E3B04B",
  roof: "#D2563E",
  teal: "#3FA39C",
  deep: "#23606E",
  snow: "#EEF1F5",
  petal: "#EE8AA8",
  sunflower: "#F4CF57",
  lantern: "#FFB347",
  "shadow-tint": "#4B3F72",
  "sky-indigo": "#1C1A3D",
  "sky-plum": "#4A2547",
  "dusk-magenta": "#C2577A",
};
var fr = {
  sun: "#FFD8A8",
  hemiSky: "#8E9BD6",
  hemiGround: "#C99A6B",
};
var pr = {
  lightMix: 0.22,
  lightTarget: "#FFFAF0",
  darkMix: 0.32,
  darkMaxBrightness: 0.8,
  nightMix: 0.55,
};
var mr = ["lantern"];
var hr = cr.length;
var gr = ur.length * lr.length;
var _r = lr.length / gr;
function parseHex(e) {
  let t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t || !t[1]) throw Error(`Bad hex colour: ${e}`);
  let n = parseInt(t[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function toHex([e, t, n]) {
  return (
    "#" +
    [e, t, n]
      .map((e) => Math.round(e).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}
var br = (e) => e[0] + e[1] + e[2];
function mixRGB(e, t, n) {
  return [
    e[0] + (t[0] - e[0]) * n,
    e[1] + (t[1] - e[1]) * n,
    e[2] + (t[2] - e[2]) * n,
  ];
}
function Sr(e, t, n, r = {}) {
  let i = (e) => r[e] ?? dr[e];
  let a = parseHex(i(e));
  let o = a;
  if (
    (t === "light" && (o = mixRGB(a, parseHex(pr.lightTarget), pr.lightMix)),
    t === "dark")
  ) {
    o = mixRGB(a, parseHex(i("shadow-tint")), pr.darkMix);
    let e = Math.min(1, (pr.darkMaxBrightness * br(a)) / Math.max(br(o), 1));
    o = [o[0] * e, o[1] * e, o[2] * e];
  }
  return (
    n === "night" &&
      !mr.includes(e) &&
      (o = mixRGB(o, parseHex(i("sky-indigo")), pr.nightMix)),
    [Math.round(o[0]), Math.round(o[1]), Math.round(o[2])]
  );
}
function skyColors(e = {}) {
  return {
    top: toHex(Sr("sky-indigo", "dark", "evening", e)),
    bottom: toHex(Sr("sky-plum", "dark", "night", e)),
    horizon: toHex(Sr("dusk-magenta", "dark", "evening", e)),
  };
}
function cssVariables() {
  let e = {};
  for (let t of cr)
    for (let n of lr) {
      let r = Sr(t, n, "evening");
      let i = n === "base" ? `--${t}` : `--${t}-${n}`;
      e[i] = toHex(r);
      n !== "light" && (e[`${i}-rgb`] = r.join(" "));
    }
  return e;
}
function applyPalette(e = document.documentElement) {
  for (let [t, n] of Object.entries(cssVariables())) e.style.setProperty(t, n);
}
var rootElement = document.getElementById("root");
if (!rootElement) throw Error("#root missing");
applyPalette();
Promise.all(
  [
    '600 1em "Sora Variable"',
    '400 1em "Plus Jakarta Sans Variable"',
    '600 1em "Plus Jakarta Sans Variable"',
    '400 1em "JetBrains Mono Variable"',
    '600 1em "Space Grotesk Variable"',
  ].map((e) => document.fonts.load(e)),
)
  .catch(() => void 0)
  .finally(() => markLoaded("fonts"));
ReactClient.createRoot(rootElement).render(
  jsxRuntime.jsx(React.StrictMode, {
    children: jsxRuntime.jsx(App, {}),
  }),
);
export {
  Fe as $,
  Wt as A,
  ft as B,
  Zt as C,
  Xt as D,
  Yt as E,
  LanternError as F,
  Ye as G,
  useReducedMotion as H,
  postLantern as I,
  Ae as J,
  parseHash as K,
  visibleLanterns as L,
  scrollToField as M,
  lanternStyles as N,
  Ht as O,
  useLanterns as P,
  Le as Q,
  signature as R,
  qt as S,
  u as St,
  Jt as T,
  TextValue as U,
  gt as V,
  hasValue as W,
  Re as X,
  je as Y,
  ze as Z,
  useJourney as _,
  markLoaded as _t,
  lr as a,
  Ce as at,
  $t as b,
  m as bt,
  hr as c,
  Te as ct,
  skyColors as d,
  format as dt,
  Ne as et,
  or as f,
  itemName as ft,
  neighborStop as g,
  StopIcon as gt,
  postcardStyles as h,
  ae as ht,
  _r as i,
  coverCrop as it,
  Rt as j,
  Kt as k,
  Sr as l,
  adjacentPhoto as lt,
  StopContent as m,
  parentStation as mt,
  fr as n,
  Me as nt,
  cr as o,
  isPhoto as ot,
  CornerLinks as p,
  se as pt,
  Je as q,
  ur as r,
  w as rt,
  gr as s,
  C as st,
  dr as t,
  T as tt,
  toHex as u,
  swipeGesture as ut,
  en as v,
  ne as vt,
  Ut as w,
  Qt as x,
  f as xt,
  j as y,
  useLoader as yt,
  ot as z,
};
