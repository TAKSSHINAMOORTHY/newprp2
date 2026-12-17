import "./Gallery.css";
import { i as e, s as t, t as n } from "./vendor/bridge.js";
import { Et as r, Y as i } from "./engine.js";
import {
  H as a,
  U as o,
  W as s,
  _ as c,
  at as l,
  ct as u,
  dt as d,
  lt as f,
  ot as p,
  rt as m,
  st as h,
  ut as g,
} from "./main.js";
import { d as _ } from "./journey.js";
import { n as v } from "./Planet.js";
var React = t(e(), 1);
var styles = {
  round: "gallery-round",
  cross: "gallery-cross",
  chevron: "gallery-chevron",
  left: "gallery-left",
  grid: "gallery-grid",
  fadeIn: "gallery-fadeIn",
  gridInner: "gallery-gridInner",
  gridHead: "gallery-gridHead",
  title: "gallery-title",
  count: "gallery-count",
  wall: "gallery-wall",
  cell: "gallery-cell",
  frame: "gallery-frame",
  cellCaption: "gallery-cellCaption",
  lightbox: "gallery-lightbox",
  bar: "gallery-bar",
  barText: "gallery-barText",
  counter: "gallery-counter",
  hint: "gallery-hint",
  stage: "gallery-stage",
  figure: "gallery-figure",
  zoomIn: "gallery-zoomIn",
  slideIn: "gallery-slideIn",
  photo: "gallery-photo",
  under: "gallery-under",
  full: "gallery-full",
  caption: "gallery-caption",
  side: "gallery-side",
  prev: "gallery-prev",
  next: "gallery-next",
};
var jsxRuntime = n();
var { gallery: photos, ui: labels } = _;
var w = _.stops.find((e) => l(e.id))?.title ?? "";
function GalleryGrid({ covered: e, onOpen: t, onClose: n }) {
  let r = a();
  let i = React.useRef(null);
  let c = React.useId();
  return (
    v(i, n),
    jsxRuntime.jsx("div", {
      ref: i,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": c,
      tabIndex: -1,
      className: styles.grid,
      "data-reduced": r || void 0,
      inert: e,
      children: jsxRuntime.jsxs("div", {
        className: styles.gridInner,
        children: [
          jsxRuntime.jsxs("header", {
            className: styles.gridHead,
            children: [
              jsxRuntime.jsxs("div", {
                children: [
                  jsxRuntime.jsx("h2", {
                    id: c,
                    className: styles.title,
                    children: w,
                  }),
                  jsxRuntime.jsx("p", {
                    className: styles.count,
                    children: d(labels.gallery.count, {
                      count: photos.length,
                    }),
                  }),
                ],
              }),
              jsxRuntime.jsx("button", {
                type: "button",
                className: styles.round,
                "aria-label": labels.gallery.close,
                onClick: n,
                children: jsxRuntime.jsx("span", {
                  className: styles.cross,
                  "aria-hidden": "true",
                }),
              }),
            ],
          }),
          jsxRuntime.jsx("ul", {
            className: styles.wall,
            children: photos.map((e) =>
              jsxRuntime.jsxs(
                "li",
                {
                  className: styles.cell,
                  style: {
                    "--ar": e.w / e.h,
                  },
                  children: [
                    jsxRuntime.jsx("button", {
                      type: "button",
                      className: styles.frame,
                      onClick: () => t(e.id),
                      children: jsxRuntime.jsx("img", {
                        src: e.thumb,
                        alt: e.alt,
                        width: e.w,
                        height: e.h,
                        loading: "lazy",
                        decoding: "async",
                        draggable: false,
                        style: {
                          backgroundColor: e.tint,
                        },
                      }),
                    }),
                    s(e.caption) &&
                      jsxRuntime.jsx("p", {
                        className: styles.cellCaption,
                        children: jsxRuntime.jsx(o, {
                          value: e.caption,
                        }),
                      }),
                  ],
                },
                e.id,
              ),
            ),
          }),
        ],
      }),
    })
  );
}
var { gallery: E, ui: D } = _;
function Lightbox({ photo: e, onShow: t, onClose: n }) {
  let r = a();
  let c = React.useRef(null);
  let l = React.useRef(null);
  let p = React.useRef(null);
  let _ = React.useRef(null);
  let [S, C] = React.useState(null);
  let [w, T] = React.useState(0);
  let [O, k] = React.useState(() => new Set());
  v(c, n);
  let A = u(e);
  let j = E[A];
  let M = E.length;
  let N = React.useCallback(
    (n) => {
      M < 2 || (T(n), t(f(e, n)));
    },
    [e, t, M],
  );
  let P = React.useCallback(
    (e) => k((t) => (t.has(e) ? t : new Set(t).add(e))),
    [],
  );
  React.useEffect(() => {
    let e = (e) => {
      e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        (e.key === "ArrowRight"
          ? (e.preventDefault(), N(1))
          : e.key === "ArrowLeft" && (e.preventDefault(), N(-1)));
    };
    return (
      document.addEventListener("keydown", e),
      () => document.removeEventListener("keydown", e)
    );
  }, [N]);
  React.useEffect(() => {
    for (let t of h(e)) {
      let e = new Image();
      e.decoding = "async";
      e.src = E[u(t)].src;
    }
  }, [e]);
  React.useEffect(() => {
    let t = p.current;
    t?.complete && t.naturalWidth > 0 && P(e);
  }, [e, P]);
  let F = (e) => {
    if (e.button !== 0 || _.current) return;
    let t = e.target instanceof Element ? e.target : null;
    _.current = {
      x: e.clientX,
      y: e.clientY,
      t: e.timeStamp,
      pointer: e.pointerId,
      onPhoto: !!t?.closest("[data-photo]"),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  let I = (e) => {
    let t = _.current;
    if (!t || t.pointer !== e.pointerId) return;
    let n = e.clientX - t.x;
    let r = e.clientY - t.y;
    C(
      Math.abs(n) >= Math.abs(r)
        ? {
            dx: M > 1 ? n : n * 0.25,
            dy: 0,
          }
        : {
            dx: 0,
            dy: Math.max(0, r),
          },
    );
  };
  let L = (e) => {
    let t = _.current;
    if (!t || t.pointer !== e.pointerId) return;
    _.current = null;
    C(null);
    let r = l.current?.getBoundingClientRect();
    let i = e.clientX - t.x;
    let a = e.clientY - t.y;
    let o = g({
      dx: i,
      dy: a,
      ms: e.timeStamp - t.t,
      width: r?.width ?? window.innerWidth,
      height: r?.height ?? window.innerHeight,
    });
    o === "next"
      ? N(1)
      : o === "previous"
        ? N(-1)
        : (o === "close" || (Math.hypot(i, a) < m.tap && !t.onPhoto)) && n();
  };
  let R = () => {
    _.current = null;
    C(null);
  };
  let z = S
    ? {
        "--dx": `${S.dx}px`,
        "--dy": `${S.dy}px`,
      }
    : void 0;
  let B = {
    "--ar": j.w / j.h,
    "--from": w,
  };
  return jsxRuntime.jsxs("div", {
    ref: c,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": D.gallery.lightbox,
    tabIndex: -1,
    className: styles.lightbox,
    "data-reduced": r || void 0,
    children: [
      jsxRuntime.jsxs("div", {
        className: styles.bar,
        children: [
          jsxRuntime.jsxs("div", {
            className: styles.barText,
            children: [
              jsxRuntime.jsx("p", {
                className: styles.counter,
                "aria-live": "polite",
                children: d(D.gallery.counter, {
                  n: A + 1,
                  total: M,
                }),
              }),
              M > 1 &&
                jsxRuntime.jsx("p", {
                  className: styles.hint,
                  children: i ? D.gallery.hintTouch : D.gallery.hint,
                }),
            ],
          }),
          jsxRuntime.jsx("button", {
            type: "button",
            className: styles.round,
            "aria-label": D.gallery.close,
            onClick: n,
            children: jsxRuntime.jsx("span", {
              className: styles.cross,
              "aria-hidden": "true",
            }),
          }),
        ],
      }),
      jsxRuntime.jsx("div", {
        ref: l,
        className: styles.stage,
        style: z,
        "data-dragging": S ? true : void 0,
        onPointerDown: F,
        onPointerMove: I,
        onPointerUp: L,
        onPointerCancel: R,
        children: jsxRuntime.jsxs(
          "figure",
          {
            className: styles.figure,
            style: B,
            "data-step": w || void 0,
            children: [
              jsxRuntime.jsxs("div", {
                className: styles.photo,
                "data-photo": true,
                style: {
                  backgroundColor: j.tint,
                },
                children: [
                  jsxRuntime.jsx("img", {
                    className: styles.under,
                    src: j.thumb,
                    alt: "",
                    "aria-hidden": "true",
                    draggable: false,
                  }),
                  jsxRuntime.jsx("img", {
                    ref: p,
                    className: styles.full,
                    src: j.src,
                    alt: j.alt,
                    width: j.w,
                    height: j.h,
                    decoding: "async",
                    draggable: false,
                    "data-loaded": O.has(j.id) || void 0,
                    onLoad: () => P(j.id),
                  }),
                ],
              }),
              s(j.caption) &&
                jsxRuntime.jsx("figcaption", {
                  className: styles.caption,
                  children: jsxRuntime.jsx(o, {
                    value: j.caption,
                  }),
                }),
            ],
          },
          j.id,
        ),
      }),
      M > 1 &&
        jsxRuntime.jsxs(jsxRuntime.Fragment, {
          children: [
            jsxRuntime.jsx("button", {
              type: "button",
              className: `${styles.round} ${styles.side} ${styles.prev}`,
              "aria-label": D.gallery.previous,
              onClick: () => N(-1),
              children: jsxRuntime.jsx("span", {
                className: `${styles.chevron} ${styles.left}`,
                "aria-hidden": "true",
              }),
            }),
            jsxRuntime.jsx("button", {
              type: "button",
              className: `${styles.round} ${styles.side} ${styles.next}`,
              "aria-label": D.gallery.next,
              onClick: () => N(1),
              children: jsxRuntime.jsx("span", {
                className: styles.chevron,
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
    ],
  });
}
function Gallery() {
  let {
    open: e,
    photo: t,
    closeGallery: n,
    setCardItem: i,
  } = c(
    r((e) => ({
      open:
        e.galleryOpen &&
        e.screen === "journey" &&
        e.destination === null &&
        e.card !== null &&
        l(e.card.stop),
      photo: e.card && p(e.card.item) ? e.card.item : null,
      closeGallery: e.closeGallery,
      setCardItem: e.setCardItem,
    })),
  );
  let a = React.useCallback(() => i(null), [i]);
  return e
    ? jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [
          jsxRuntime.jsx(GalleryGrid, {
            covered: t !== null,
            onOpen: i,
            onClose: n,
          }),
          t &&
            jsxRuntime.jsx(Lightbox, {
              photo: t,
              onShow: i,
              onClose: a,
            }),
        ],
      })
    : null;
}
export { Gallery as default };
