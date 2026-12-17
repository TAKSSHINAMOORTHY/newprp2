import "./Planet.css";
import { i as e, o as t, s as n, t as r } from "./vendor/bridge.js";
import {
  $ as i,
  $t as a,
  A as o,
  At as s,
  B as c,
  Bt as l,
  C as u,
  Ct as d,
  D as f,
  Dt as p,
  E as m,
  Et as h,
  F as g,
  Ft as _,
  G as v,
  Gt as y,
  H as b,
  Ht as ee,
  I as te,
  It as ne,
  J as x,
  K as re,
  L as ie,
  Lt as S,
  M as ae,
  Mt as C,
  N as w,
  Nt as oe,
  O as se,
  P as ce,
  Pt as le,
  R as ue,
  Rt as de,
  S as fe,
  St as pe,
  T as me,
  Tt as he,
  U as ge,
  Ut as _e,
  V as ve,
  Vt as ye,
  W as be,
  Wt as xe,
  X as Se,
  Xt as Ce,
  Y as we,
  Yt as T,
  Zt as Te,
  _ as Ee,
  _t as E,
  an as De,
  b as Oe,
  bt as ke,
  cn as Ae,
  ct as je,
  d as Me,
  dn as Ne,
  dt as Pe,
  en as Fe,
  ft as D,
  g as Ie,
  gt as O,
  h as Le,
  ht as Re,
  in as ze,
  j as Be,
  jt as k,
  k as Ve,
  kt as A,
  ln as He,
  lt as Ue,
  m as We,
  mt as j,
  nn as Ge,
  nt as Ke,
  on as qe,
  ot as Je,
  pt as Ye,
  q as Xe,
  rn as Ze,
  rt as Qe,
  s as $e,
  sn as et,
  t as tt,
  tn as M,
  tt as nt,
  u as rt,
  un as N,
  ut as it,
  v as at,
  vt as ot,
  w as st,
  x as ct,
  xt as lt,
  y as ut,
  yt as dt,
  z as ft,
  zt as P,
} from "./engine.js";
import {
  $ as pt,
  A as mt,
  G as ht,
  H as useReducedMotion,
  K as _t,
  L as vt,
  O as yt,
  P as bt,
  R as xt,
  S as St,
  W as Ct,
  Y as wt,
  _ as useJourney,
  _t as Tt,
  a as Et,
  at as Dt,
  dt as Ot,
  f as kt,
  ft as At,
  g as jt,
  gt as Mt,
  ht as Nt,
  it as Pt,
  j as Ft,
  k as It,
  l as Lt,
  m as Rt,
  mt as zt,
  p as Bt,
  pt as Vt,
  q as Ht,
  t as Ut,
  u as Wt,
  ut as Gt,
  vt as Kt,
  y as qt,
  yt as useLoader,
} from "./main.js";
import {
  $ as Yt,
  A as Xt,
  At as Zt,
  B as Qt,
  C as $t,
  Ct as en,
  D as I,
  Dt as tn,
  E as nn,
  Et as rn,
  F as an,
  Ft as on,
  G as sn,
  H as cn,
  I as ln,
  It as un,
  J as dn,
  K as fn,
  L as pn,
  M as mn,
  Mt as hn,
  N as gn,
  Nt as _n,
  O as vn,
  Ot as yn,
  P as bn,
  Pt as xn,
  Q as Sn,
  R as Cn,
  S as wn,
  St as Tn,
  T as En,
  Tt as Dn,
  U as On,
  V as kn,
  W as An,
  X as L,
  Y as jn,
  _ as Mn,
  _t as Nn,
  a as Pn,
  bt as Fn,
  c as In,
  ct as Ln,
  d as Rn,
  dt as zn,
  et as Bn,
  f as Vn,
  ft as Hn,
  g as Un,
  gt as Wn,
  ht as Gn,
  i as Kn,
  it as qn,
  j as Jn,
  jt as Yn,
  k as Xn,
  kt as Zn,
  l as Qn,
  lt as $n,
  m as er,
  mt as tr,
  n as nr,
  nt as rr,
  o as ir,
  ot as ar,
  p as or,
  pt as sr,
  q as cr,
  r as lr,
  rt as ur,
  s as dr,
  st as fr,
  t as pr,
  tt as mr,
  u as hr,
  ut as gr,
  v as _r,
  vt as vr,
  w as yr,
  wt as br,
  xt as xr,
  y as Sr,
  yt as Cr,
  z as wr,
} from "./world.js";
import {
  a as Tr,
  c as Er,
  d as portfolio,
  i as Or,
  l as kr,
  u as Ar,
} from "./journey.js";
var React = n(e(), 1);
function jr(e) {
  return (
    document.addEventListener("visibilitychange", e),
    () => document.removeEventListener("visibilitychange", e)
  );
}
function Mr() {
  return React.useSyncExternalStore(
    jr,
    () => document.hidden,
    () => false,
  );
}
var jsxRuntime = r();
var Nr = `#${d("sky-plum", "dark").getHexString()}`;
var Pr = {
  dark: null,
  snap: null,
};
var Fr = [];
var Ir = null;
var Lr = 0;
function Rr(e) {
  let t = Pr.dark;
  t &&
    e !== Lr &&
    ((Lr = e),
    (t.style.opacity = String(e)),
    (t.style.visibility = e > 0.001 ? "visible" : "hidden"));
}
function zr(e) {
  Ir ? (Fr.push(e), Ir()) : e();
}
function Br() {
  let e = s((e) => e.gl);
  let t = s((e) => e.invalidate);
  return (
    React.useEffect(() => {
      Ir = () => t();
      let n = p(() => {
        if (Fr.length === 0) return;
        let n = Fr;
        Fr = [];
        let r = Pr.snap;
        if (r) {
          let t = e.domElement;
          r.width = t.width;
          r.height = t.height;
          r.getContext("2d")?.drawImage(t, 0, 0);
          un.killTweensOf(r);
          let { duration: n, ease: i } = Ar.crossfade;
          un.fromTo(
            r,
            {
              autoAlpha: 1,
            },
            {
              autoAlpha: 0,
              duration: n,
              ease: i,
            },
          );
        }
        for (let e of n) e();
        queueMicrotask(() => t());
      });
      return () => {
        n();
        Ir = null;
        for (let e of Fr.splice(0)) e();
      };
    }, [e, t]),
    null
  );
}
var Vr = {
  position: "fixed",
  inset: 0,
  width: "100%",
  height: "100%",
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",
  zIndex: 30,
};
function Hr() {
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx("div", {
        "aria-hidden": "true",
        ref: (e) => {
          Pr.dark = e;
          Lr = 0;
        },
        style: {
          ...Vr,
          background: Nr,
        },
      }),
      jsxRuntime.jsx("canvas", {
        "aria-hidden": "true",
        ref: (e) => {
          Pr.snap = e;
        },
        style: Vr,
      }),
    ],
  });
}
var Ur = {
  hollow: 0.09,
  crest: 0.09,
};
var Wr = [
  {
    from: -1 / 0,
    paint: ["meadow", "light"],
  },
  {
    from: -0.32,
    paint: ["meadow", "base"],
  },
  {
    from: 0.22,
    paint: ["moss", "base"],
  },
  {
    from: 0.58,
    paint: ["leaf", "base"],
  },
];
var Gr = 0.07;
var Kr = [
  ["stone", "base"],
  ["sand", "dark"],
];
function qr(e) {
  return e < kn.deep
    ? ["deep", "base"]
    : e < kn.shallow
      ? ["teal", "base"]
      : ["teal", "light"];
}
function Jr([e, t = "base"], n) {
  let r = Math.min(Et.length - 1, Math.max(0, Et.indexOf(t) + n));
  return [e, Et[r]];
}
var Yr = (e, t) => j(e, t, 2.9) - 0.5;
function Xr(e, t) {
  let n = On(e) + Yr(t, 7.3) * 2 * Gr;
  let r = Wr[0].paint;
  for (let e of Wr) n >= e.from && (r = e.paint);
  return r;
}
var Zr = ["moss", "base"];
function Qr(e, t, n, r) {
  return t === "meadow"
    ? e.mountain >= 0.35
      ? Zr
      : Xr(e.dir, e.face)
    : sn(e.dir) + Yr(e.face, 3.7) * 0.12 > 0.3
      ? r
      : n;
}
function $r(e, t, n, r) {
  let i = e.elevation;
  if (e.terraces > 0.3) {
    let t = fn(e.dir, i) % Kr.length;
    return Kr[t < 0 ? t + Kr.length : t];
  }
  return e.mountain >= 0.35
    ? i > 1.5 + r * 0.25
      ? ["stone", "base"]
      : Jr(n, 1)
    : e.cliff > 0.4 && i < kn.cliffTop
      ? i > kn.cliffLip
        ? t
        : i > kn.cliffSoil
          ? ["soil", "base"]
          : ["stone", "base"]
      : i < kn.shore + 0.22
        ? ["sand", "base"]
        : Jr(t, 1);
}
function ei(e) {
  let t = e.elevation;
  if (t < 0) return qr(t);
  let { id: n, cells: r } = cn(e.weights, j(e.face, 4.1, 2.9));
  let i = e.flatness < kn.steep;
  let a = r.high[0] === "snow";
  let o = cr(e.dir);
  if (
    (t > (a ? kn.snow : kn.peakSnow) + o * 0.15 && e.flatness > kn.snowSteep) ||
    (a && t > kn.snowyLedge && !i)
  )
    return ["snow", "base"];
  let s = t < kn.shore && !i ? r.shore : Qr(e, n, r.main, r.accent);
  let c;
  if (
    ((c = i
      ? $r(e, s, n === "meadow" ? jn.accent : r.accent, o)
      : t < kn.shore
        ? r.shore
        : t > kn.high + o * 0.2
          ? r.high
          : s),
    e.mountain < 0.3)
  )
    return c;
  let l = e.curvature > Ur.hollow ? 1 : e.curvature < -Ur.crest ? -1 : 0;
  return l === 0 ? c : Jr(c, l);
}
var ti = (1 + Math.sqrt(5)) / 2;
var ni = [
  -1,
  ti,
  0,
  1,
  ti,
  0,
  -1,
  -ti,
  0,
  1,
  -ti,
  0,
  0,
  -1,
  ti,
  0,
  1,
  ti,
  0,
  -1,
  -ti,
  0,
  1,
  -ti,
  ti,
  0,
  -1,
  ti,
  0,
  1,
  -ti,
  0,
  -1,
  -ti,
  0,
  1,
];
var ri = [
  0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2,
  10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4,
  11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
];
function ii(e) {
  let t = ni;
  let n = ri;
  let r = e + 1;
  let i = [];
  let a = (e, t, n) => {
    let r = Math.hypot(e, t, n);
    return (i.push(e / r, t / r, n / r), i.length / 3 - 1);
  };
  for (let e = 0; e < t.length; e += 3) a(t[e], t[e + 1], t[e + 2]);
  let o = (e, n) => t[e * 3 + n];
  let s = new Map();
  let c = (e, t, n) => {
    if (n === 0) return e;
    if (n === r) return t;
    let [c, l] = e < t ? [e, t] : [t, e];
    let u = c * 12 + l;
    let d = s.get(u);
    if (d === void 0) {
      d = i.length / 3;
      for (let e = 1; e < r; e++) {
        let t = e / r;
        a(...[0, 1, 2].map((e) => o(c, e) + (o(l, e) - o(c, e)) * t));
      }
      s.set(u, d);
    }
    return d + (e < t ? n - 1 : r - n - 1);
  };
  let l = [];
  for (let e = 0; e < n.length; e += 3) {
    let [t, i, s] = [n[e], n[e + 1], n[e + 2]];
    let u = [];
    for (let e = 0; e <= r; e++) {
      u[e] = [];
      for (let n = 0; n <= r - e; n++) {
        let l;
        l =
          n === 0
            ? c(t, i, e)
            : e === 0
              ? c(t, s, n)
              : e + n === r
                ? c(i, s, n)
                : a(
                    ...[0, 1, 2].map(
                      (a) =>
                        o(t, a) +
                        ((o(i, a) - o(t, a)) * e + (o(s, a) - o(t, a)) * n) / r,
                    ),
                  );
        u[e][n] = l;
      }
    }
    for (let e = 0; e < r; e++)
      for (let t = 0; t < r - e; t++)
        (l.push(u[e][t], u[e + 1][t], u[e][t + 1]),
          e + t < r - 1 && l.push(u[e + 1][t], u[e + 1][t + 1], u[e][t + 1]));
  }
  return {
    dirs: i,
    faces: l,
  };
}
function ai(e, t) {
  let n = e.dirs.slice();
  let r = e.dirs.length / 3;
  let i = new Map();
  let a = (e, a) => {
    let o = Math.min(e, a);
    let s = Math.max(e, a);
    let c = o * r + s;
    let l = i.get(c);
    if (l === void 0) {
      if (((l = -1), t(o, s))) {
        let e = n[o * 3] + n[s * 3];
        let t = n[o * 3 + 1] + n[s * 3 + 1];
        let r = n[o * 3 + 2] + n[s * 3 + 2];
        let i = Math.hypot(e, t, r);
        l = n.length / 3;
        n.push(e / i, t / i, r / i);
      }
      i.set(c, l);
    }
    return l;
  };
  let o = (e, t) =>
    (n[e * 3] - n[t * 3]) ** 2 +
    (n[e * 3 + 1] - n[t * 3 + 1]) ** 2 +
    (n[e * 3 + 2] - n[t * 3 + 2]) ** 2;
  let s = [];
  let c = (...e) => s.push(...e);
  for (let t = 0; t < e.faces.length; t += 3) {
    let n = [e.faces[t], e.faces[t + 1], e.faces[t + 2]];
    let r = [a(n[0], n[1]), a(n[1], n[2]), a(n[2], n[0])];
    let i = r.filter((e) => e >= 0).length;
    if (i === 0) {
      c(n[0], n[1], n[2]);
      continue;
    }
    if (i === 3) {
      let [e, t, i] = r;
      c(n[0], e, i, e, n[1], t, i, t, n[2], e, t, i);
      continue;
    }
    let s = 0;
    for (; i === 1 ? r[s] < 0 : r[(s + 2) % 3] >= 0;) s++;
    let [l, u, d] = [n[s], n[(s + 1) % 3], n[(s + 2) % 3]];
    let f = r[s];
    if (i === 1) {
      c(l, f, d, f, u, d);
      continue;
    }
    let p = r[(s + 1) % 3];
    c(f, u, p);
    o(l, p) < o(f, d) ? c(l, f, p, l, p, d) : c(l, f, d, f, p, d);
  }
  return {
    dirs: n,
    faces: s,
  };
}
function oi(e, t, n) {
  let r = dn.length;
  let i = new N();
  let a = An();
  for (let o = t; o < e.length / 3; o++) {
    Xn(i.fromArray(e, o * 3), a);
    n.elevation[o] = a.elevation;
    n.mountain[o] = a.mountain;
    n.terraces[o] = a.terraces;
    n.cliff[o] = a.cliff;
    n.flat[o] = a.flat;
    for (let e = 0; e < r; e++) n.weights[o * r + e] = a.weights[e];
  }
}
var si;
function ci() {
  if (!si) {
    let e = ii(L.detail);
    let t = {
      elevation: [],
      mountain: [],
      terraces: [],
      cliff: [],
      flat: [],
      weights: [],
    };
    oi(e.dirs, 0, t);
    si = {
      mesh: e,
      samples: t,
    };
  }
  return si;
}
function li() {
  let { mesh: e, samples: t } = ci();
  return {
    dirs: e.dirs,
    faces: e.faces,
    ...t,
  };
}
function ui() {
  let e = L.radius;
  let t = dn.length;
  let { mesh: n, samples: r } = ci();
  let i = {
    elevation: r.elevation.slice(),
    mountain: r.mountain.slice(),
    terraces: r.terraces.slice(),
    cliff: r.cliff.slice(),
    flat: r.flat.slice(),
    weights: r.weights.slice(),
  };
  let {
    elevation: a,
    mountain: o,
    terraces: s,
    cliff: c,
    flat: l,
    weights: u,
  } = i;
  let d = new Uint8Array(n.dirs.length / 3);
  let f = new N();
  for (let t of $t) {
    if (t.spec.id !== "pond") continue;
    let r = Math.cos((pn.shelfRadius + pn.falloff) / e);
    for (let e = 0; e < d.length; e++)
      f.fromArray(n.dirs, e * 3).dot(t.centre) > r && (d[e] = 1);
  }
  let p = ai(n, (e, t) => {
    let n = a[e];
    let r = a[t];
    return (
      d[e] === 1 ||
      d[t] === 1 ||
      Math.max(o[e], o[t]) >= L.refineMountain ||
      Math.abs(n - r) >= L.refineDrop ||
      n < L.refineCoast != r < L.refineCoast
    );
  });
  oi(p.dirs, n.dirs.length / 3, i);
  let { dirs: m, faces: h } = p;
  let g = m.length / 3;
  let _ = new Float64Array(g);
  let v = new Float64Array(g);
  for (let e = 0; e < h.length; e += 3)
    for (let t = 0; t < 3; t++) {
      let n = h[e + t];
      _[n] = _[n] + a[h[e + ((t + 1) % 3)]] + a[h[e + ((t + 2) % 3)]];
      v[n] = v[n] + 2;
    }
  let y = new Float64Array(g);
  for (let e = 0; e < g; e++) y[e] = _[e] / v[e] - a[e];
  let b = new Float64Array(g);
  for (let t = 0; t < g; t++) {
    let n = (j(m[t * 3] * e, m[t * 3 + 1] * e, m[t * 3 + 2] * e) - 0.5) * 2;
    b[t] = e + a[t] + n * (L.facetJitter + L.rockJitter * o[t]) * (1 - l[t]);
  }
  let ee = new Float32Array(h.length * 3);
  for (let e = 0; e < h.length; e++) {
    let t = h[e];
    for (let n = 0; n < 3; n++) ee[e * 3 + n] = m[t * 3 + n] * b[t];
  }
  let te = new oe();
  te.setAttribute("position", new C(ee, 3));
  te.computeVertexNormals();
  let ne = new N();
  let x = new N();
  let re = new N();
  let ie = new N();
  let S = new N();
  let ae = (t, n) => n.fromArray(m, t * 3).multiplyScalar(e + a[t]);
  let w = new Float64Array(t);
  return (
    pe(te, (n) => {
      let [r, i, a] = [h[n * 3], h[n * 3 + 1], h[n * 3 + 2]];
      ae(r, ne);
      ae(i, x);
      ae(a, re);
      ie.copy(ne)
        .add(x)
        .add(re)
        .multiplyScalar(1 / 3);
      let l = ie.length() - e;
      ie.normalize();
      S.subVectors(x, ne).cross(re.sub(ne)).normalize();
      for (let e = 0; e < t; e++)
        w[e] = (u[r * t + e] + u[i * t + e] + u[a * t + e]) / 3;
      return ei({
        dir: ie,
        elevation: l,
        flatness: S.dot(ie),
        mountain: (o[r] + o[i] + o[a]) / 3,
        terraces: (s[r] + s[i] + s[a]) / 3,
        cliff: (c[r] + c[i] + c[a]) / 3,
        weights: w,
        curvature: (y[r] + y[i] + y[a]) / 3,
        face: n,
      });
    }),
    te.computeBoundingSphere(),
    te
  );
}
function di() {
  let e = L.radius;
  let { mesh: t, samples: n } = ci();
  let { dirs: r, faces: i } = t;
  let { elevation: a } = n;
  let o = [];
  for (let e = 0; e < i.length; e += 3) {
    let [t, n, r] = [i[e], i[e + 1], i[e + 2]];
    Math.min(a[t], a[n], a[r]) < L.seaKeep && o.push(t, n, r);
  }
  let s = new Float32Array(o.length * 3);
  for (let t = 0; t < o.length; t++)
    for (let n = 0; n < 3; n++) s[t * 3 + n] = r[o[t] * 3 + n] * e;
  let c = new oe();
  return (
    c.setAttribute("position", new C(s, 3)),
    c.computeVertexNormals(),
    pe(c, (e) => {
      let [t, n, r] = [o[e * 3], o[e * 3 + 1], o[e * 3 + 2]];
      return qr((a[t] + a[n] + a[r]) / 3);
    }),
    c.computeBoundingSphere(),
    c
  );
}
var fi = new N(0, 1, 0);
function pi(e, t = 0.16) {
  let [n, r] = Yn(e);
  let i = t / L.radius;
  let a = new N();
  let o = (t, n) =>
    I(
      a
        .copy(e)
        .addScaledVector(t, n * i)
        .normalize(),
    );
  let s = (o(n, 1) - o(n, -1)) / (2 * t);
  let c = (o(r, 1) - o(r, -1)) / (2 * t);
  return Math.hypot(s, c);
}
function mi(e, t = 0.2, n = new N()) {
  let [r, i] = Yn(e);
  let a = t / L.radius;
  let o = new N();
  let s = (t, n) =>
    I(
      o
        .copy(e)
        .addScaledVector(t, n * a)
        .normalize(),
    );
  let c = (s(r, 1) - s(r, -1)) / (2 * t);
  let l = (s(i, 1) - s(i, -1)) / (2 * t);
  return n.copy(e).addScaledVector(r, -c).addScaledVector(i, -l).normalize();
}
function hi(e, t = 0) {
  return new M()
    .setFromUnitVectors(fi, e)
    .multiply(new M().setFromAxisAngle(fi, t));
}
function gi(e, t, n, r, i) {
  let { a, b: o } = e;
  let s = o.clone().sub(a);
  let c = s.length() * n;
  let l = a.clone().add(o).normalize();
  let u = (c > 0.001 ? s.normalize() : t.clone())
    .addScaledVector(l, -t.dot(l))
    .normalize();
  let d = new N().crossVectors(l, u).normalize();
  let f = e.radius + e.falloff + r;
  let p = 2 * c + 2 * Math.PI * f;
  let m = Math.max(4, Math.round(p / i));
  let h = [];
  let g = new N();
  for (let e = 0; e < m; e++) {
    let t = (e / m) * p;
    if (t < c)
      g.copy(u)
        .multiplyScalar(t - c / 2)
        .addScaledVector(d, f);
    else if (t < c + Math.PI * f) {
      let e = (t - c) / f - Math.PI / 2;
      g.copy(u)
        .multiplyScalar(c / 2 + Math.cos(e) * f)
        .addScaledVector(d, -Math.sin(e) * f);
    } else if (t < 2 * c + Math.PI * f)
      g.copy(u)
        .multiplyScalar(c / 2 - (t - c - Math.PI * f))
        .addScaledVector(d, -f);
    else {
      let e = (t - 2 * c - Math.PI * f) / f + Math.PI / 2;
      g.copy(u)
        .multiplyScalar(-c / 2 + Math.cos(e) * f)
        .addScaledVector(d, -Math.sin(e) * f);
    }
    h.push(
      l
        .clone()
        .addScaledVector(g, 1 / n)
        .normalize(),
    );
  }
  return h;
}
var _i = {
  snow: {
    top: ["snow", "base"],
    side: ["snow", "base"],
    alt: ["stone", "light"],
    topFrom: 0.35,
  },
  moss: {
    top: ["moss", "base"],
    side: ["stone", "base"],
    alt: ["stone", "light"],
    topFrom: 0.6,
  },
  range: {
    top: ["stone", "light"],
    side: ["stone", "base"],
    alt: ["stone", "dark"],
    topFrom: 0.6,
  },
  rangeSnow: {
    top: ["snow", "base"],
    side: ["stone", "base"],
    alt: ["stone", "light"],
    topFrom: 0.45,
  },
  outcrop: {
    top: ["moss", "base"],
    side: ["stone", "light"],
    alt: ["stone", "base"],
    topFrom: 0.62,
  },
  beige: {
    top: ["sand", "light"],
    side: ["sand", "base"],
    alt: ["sand", "dark"],
    topFrom: 0.55,
  },
};
function vi(e, t) {
  let n = ot(t * 7919 + 13);
  let r = [];
  let i = (e, t, i, a) => {
    let o = n() * Math.PI * 2;
    for (let s = 0; s < e; s++) {
      let c = o + (s / e) * Math.PI * 2 + (n() - 0.5) * 0.9;
      let l = i * (1 - a / 2 + n() * a);
      r.push(new N(Math.cos(c) * l, t + (n() - 0.5) * 0.08, Math.sin(c) * l));
    }
  };
  switch (e) {
    case "chunk":
      i(5, 0, 0.5, 0.35);
      i(4, 0.38 + n() * 0.12, 0.46, 0.4);
      i(3, 0.62 + n() * 0.15, 0.24, 0.6);
      break;
    case "slab":
      i(6, 0, 0.55, 0.3);
      i(5, 0.26 + n() * 0.08, 0.5, 0.3);
      r.push(new N((n() - 0.5) * 0.3, 0.32 + n() * 0.06, (n() - 0.5) * 0.3));
      break;
    case "spire":
      i(5, 0, 0.5, 0.3);
      i(4, 0.8, 0.36, 0.4);
      i(3, 1.45, 0.2, 0.5);
      r.push(new N((n() - 0.5) * 0.2, 1.9 + n() * 0.3, (n() - 0.5) * 0.2));
      break;
    case "boulder":
      i(6, 0, 0.45, 0.2);
      i(6, 0.3, 0.5, 0.2);
      i(4, 0.55, 0.32, 0.3);
      r.push(new N((n() - 0.5) * 0.15, 0.66 + n() * 0.06, (n() - 0.5) * 0.15));
  }
  return r;
}
var yi = new Map();
function bi(e, t, n) {
  let r = `${e}:${t}:${n}`;
  let i = yi.get(r);
  if (!i) {
    let a = _i[n];
    i = E(Ye(vi(e, t)), (e, { normal: n }) =>
      n.y > a.topFrom ? a.top : a.alt && j(e, t, 3.3) < 0.22 ? a.alt : a.side,
    );
    yi.set(r, i);
  }
  return i;
}
var xi = {
  snowy: 0.45,
  rocky: 0.36,
  range: 0.24,
  outcrop: 0.07,
  cliff: 0.55,
  spacing: 0.55,
  outcropSlope: 0.24,
  shore: 0.09,
  shoreFrom: 0.08,
  shoreTo: 0.26,
  shoreSlope: 0.35,
  verge: 0.28,
};
var Si = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - 2 * r);
};
var Ci = class {
  cells = new Map();
  key = (e, t = 0, n = 0, r = 0) =>
    `${Math.floor(e.x * 20) + t},${Math.floor(e.y * 20) + n},${Math.floor(e.z * 20) + r}`;
  fits(e, t) {
    for (let n = -1; n <= 1; n++)
      for (let r = -1; r <= 1; r++)
        for (let i = -1; i <= 1; i++)
          for (let a of this.cells.get(this.key(e, n, r, i)) ?? [])
            if (a.dir.distanceTo(e) * L.radius < (a.size + t) * xi.spacing)
              return false;
    return true;
  }
  add(e, t) {
    let n = this.key(e);
    let r = this.cells.get(n) ?? [];
    r.push({
      dir: e,
      size: t,
    });
    this.cells.set(n, r);
  }
};
var wi = new N(1, 0, 0);
var Ti = new N(0, 1, 0);
function Ei(e, t, n, r, i, a) {
  let o = L.radius;
  let s = mi(e, Math.max(0.15, t * 0.5));
  let c = e
    .clone()
    .multiplyScalar(1 - i)
    .addScaledVector(s, i)
    .normalize();
  let l = new M()
    .setFromUnitVectors(Ti, c)
    .multiply(new M().setFromAxisAngle(Ti, r));
  let u = I(e) - a * t * n;
  return new T().compose(
    e.clone().multiplyScalar(o + u),
    l,
    new N(t, t * n, t * (0.8 + 0.2 * Math.abs(Math.sin(r * 3)))),
  );
}
function Di() {
  let {
    dirs: e,
    elevation: t,
    mountain: n,
    weights: r,
    flat: i,
    cliff: a,
  } = li();
  let o = dn.length;
  let s = dn.findIndex((e) => e.id === "snowy");
  let c = dn.findIndex((e) => e.id === "rocky");
  let l = dn.flatMap((e, t) => (e.shape.kind === "level" ? [t] : []));
  let u = new Ci();
  let d = [];
  let f = L.radius;
  let p = (e, t, n, r, i, a, o) => {
    if (vn(e) || I(e) < 0.08 || !u.fits(e, i)) return false;
    let s = j(o, 2.2, 8.1) * Math.PI * 2;
    let c = 0.3 + j(o, 6.6, 1.4) * 0.35;
    let l = t === "spire" ? 0.08 : t === "slab" ? 0.3 : 0.22;
    return (
      u.add(e, i),
      d.push({
        kind: t,
        variant: n,
        scheme: r,
        dir: e,
        size: i,
        matrix: Ei(e, i, a, s, c, l),
      }),
      true
    );
  };
  let m = (e) => {
    let n = -1;
    for (let a = 0; a < t.length; a++)
      r[a * o + e] < 0.6 || i[a] > 0 || ((n < 0 || t[a] > t[n]) && (n = a));
    return n;
  };
  let h = (t, n, r, i, a, o, s) => {
    if (t < 0) return;
    let c = new N().fromArray(e, t * 3);
    let l = new N().crossVectors(c, Math.abs(c.y) < 0.9 ? Ti : wi).normalize();
    let u = new N().crossVectors(c, l);
    p(c.clone(), r, 0, n, o * 1.2, s * 1.15, t);
    for (let e = 0; e < i; e++) {
      let d = (e / i) * Math.PI * 2 + j(t, e, 1) * 0.5;
      let m = c
        .clone()
        .addScaledVector(l, (Math.cos(d) * a) / f)
        .addScaledVector(u, (Math.sin(d) * a) / f)
        .normalize();
      p(
        m,
        r,
        (e + 1) % 4,
        n,
        o * (0.75 + j(t, e, 2) * 0.3),
        s * (0.7 + j(t, e, 3) * 0.35),
        t * 31 + e,
      );
    }
  };
  h(m(s), "snow", "spire", 6, 0.95, 0.78, 1);
  h(m(c), "moss", "chunk", 4, 0.9, 0.75, 1.1);
  let g = new N();
  for (let u = 0; u < t.length; u++) {
    let d = t[u];
    if (d < 0.15 || i[u] > 0) continue;
    let m = j(u, 1.1, 7.3);
    let h = j(u, 4.7, 2.9);
    let _ = j(u, 9.2, 5.5);
    g.fromArray(e, u * 3);
    let v = g
      .clone()
      .add(
        new N(
          j(u, 1, 2) - 0.5,
          j(u, 3, 4) - 0.5,
          j(u, 5, 6) - 0.5,
        ).multiplyScalar(0.3 / f),
      )
      .normalize();
    let y = Math.floor(j(u, 7, 8) * 4);
    let b = r[u * o + s];
    let ee = r[u * o + c];
    if (a[u] > 0.4 && d < kn.cliffLip + 0.1 && n[u] < 0.35) {
      if (m > xi.cliff) continue;
      p(
        v,
        h < 0.3 ? "slab" : "chunk",
        y,
        "range",
        0.38 + _ * 0.32,
        0.9 + _ * 0.3,
        u,
      );
    } else if (b > 0.4) {
      if (m > xi.snowy * (0.5 + 0.7 * Si(0.8, 2.6, d))) continue;
      let e = h < 0.3 ? "spire" : h < 0.45 ? "slab" : "chunk";
      p(
        v,
        e,
        y,
        "snow",
        (e === "spire" ? 0.42 : 0.4) + _ * 0.4 + 0.25 * Si(1.4, 3, d),
        e === "spire" ? 0.75 + _ * 0.3 : 0.9 + _ * 0.3,
        u,
      );
    } else if (ee > 0.4) {
      if (m > xi.rocky) continue;
      let e = h < 0.45 ? "slab" : "chunk";
      p(
        v,
        e,
        y,
        "moss",
        0.35 + _ * 0.45,
        e === "slab" ? 1.2 : 0.9 + _ * 0.3,
        u,
      );
    } else if (n[u] > 0.5) {
      if (m > xi.range * n[u]) continue;
      let e = h < 0.18 ? "spire" : "chunk";
      p(
        v,
        e,
        y,
        d > kn.peakSnow - 0.25 ? "rangeSnow" : "range",
        0.35 + _ * 0.45,
        e === "spire" ? 0.6 + _ * 0.3 : 0.85 + _ * 0.3,
        u,
      );
    } else if (d > 0.4 && Math.max(0, ...l.map((e) => r[u * o + e])) < 0.3) {
      if (m > xi.outcrop || pi(v) < xi.outcropSlope) continue;
      let e = new N()
        .crossVectors(v, Math.abs(v.y) < 0.9 ? Ti : wi)
        .normalize();
      let t = 2 + Math.floor(_ * 2);
      for (let n = 0; n < t; n++) {
        let t = j(u, n, 11) * Math.PI * 2;
        let r = n === 0 ? 0 : 0.35 + j(u, n, 12) * 0.25;
        let i = v
          .clone()
          .addScaledVector(e.clone().applyAxisAngle(v, t), r / f)
          .normalize();
        let a = (n === 0 ? 0.42 : 0.22) + j(u, n, 13) * 0.18;
        p(
          i,
          n === 0 && h < 0.4 ? "slab" : "chunk",
          (y + n) % 4,
          "outcrop",
          a,
          0.85,
          u * 7 + n,
        );
      }
    }
  }
  let _ = dn.findIndex((e) => e.id === "swamp");
  for (let s = 0; s < t.length; s++) {
    let c = t[s];
    if (
      c < xi.shoreFrom ||
      c > xi.shoreTo ||
      i[s] > 0 ||
      a[s] > 0.3 ||
      n[s] > 0.3 ||
      r[s * o + _] > 0.3 ||
      j(s, 12.1, 3.7) > xi.shore
    )
      continue;
    g.fromArray(e, s * 3);
    let l = g
      .clone()
      .add(
        new N(
          j(s, 21, 2) - 0.5,
          j(s, 23, 4) - 0.5,
          j(s, 25, 6) - 0.5,
        ).multiplyScalar(0.3 / f),
      )
      .normalize();
    if (pi(l) > xi.shoreSlope) continue;
    let u = j(s, 14.2, 5.1);
    p(
      l,
      j(s, 15.5, 2.2) < 0.6 ? "boulder" : "chunk",
      Math.floor(j(s, 17, 8) * 4),
      "beige",
      0.26 + u * 0.24,
      0.7 + u * 0.2,
      s * 3 + 1,
    );
  }
  return (
    yr.forEach((e, t) => {
      gi(e.pad, e.frame.forward, f, 0.12, 1.1).forEach((e, n) => {
        let r = t * 131 + n;
        j(r, 4.4, 1.9) > xi.verge ||
          p(
            e,
            "boulder",
            n % 4,
            "beige",
            0.2 + j(r, 5.1, 3.3) * 0.14,
            0.75,
            r + 5e4,
          );
      });
    }),
    d
  );
}
var Oi = null;
function ki() {
  return ((Oi ??= Di()), Oi);
}
function Ai(e) {
  let t = new N();
  let n = new M();
  let r = new N();
  return e.map((e) => {
    e.matrix.decompose(t, n, r);
    let i = r.y * (e.kind === "spire" ? 2 : 1);
    let a = new N(0, 1, 0).applyQuaternion(n);
    return {
      centre: t.clone().addScaledVector(a, i / 2),
      radius: 0.55 * Math.max(r.x, r.z, i),
    };
  });
}
function ji(e) {
  let t = e.map((e) =>
    bi(e.kind, e.variant, e.scheme).clone().applyMatrix4(e.matrix),
  );
  let n = O(t);
  return (n.computeBoundingSphere(), n);
}
var Mi = {
  uSunDir: {
    value: new N(0, 0.5, 1).normalize(),
  },
};
var Ni = {
  quaternion: new M(),
  valid: false,
};
function Pi(e, t, n, r = new N()) {
  let i = (t * Math.PI) / 180;
  let a = (n * Math.PI) / 180;
  return r
    .set(-Math.sin(i) * Math.cos(a), Math.sin(a), Math.cos(i) * Math.cos(a))
    .applyQuaternion(e);
}
var Fi = {
  fov: 38,
  near: 0.1,
  far: 1200,
  start: yr[0].frame.up
    .clone()
    .add(new N(0, 0.25, 0))
    .normalize()
    .multiplyScalar(L.radius * 3.2),
  minDistance: L.radius * 1.4,
  maxDistance: L.radius * 4,
};
var Ii = 1.08;
var Li = 0.22;
var Ri = new N(0, 1, 0);
var zi = Math.PI / 180;
var Bi = {
  yawMax: 100 * zi,
  pitchUp: 20 * zi,
  pitchDown: 30 * zi,
  perHeight: 1.6,
};
var Vi = new N(0, 1, 0);
var Hi = new N(1, 0, 0);
var Ui = (e, t, n) => Math.min(n, Math.max(t, e));
var Wi = new M();
var Gi = class {
  yaw = 0;
  pitch = 0;
  dragging = false;
  glance = 0;
  idle = 0;
  tl = new er();
  snapped = false;
  glanceTarget = 0;
  get turned() {
    return this.yaw !== 0 || this.pitch !== 0;
  }
  get offFront() {
    return this.turned || this.glance !== 0;
  }
  glanceTo(e) {
    this.glanceTarget = e;
  }
  drag(e, t, n) {
    this.tl.clear();
    let r = Bi.perHeight / Math.max(n, 1);
    this.yaw = Ui(this.yaw + e * r, -Bi.yawMax, Bi.yawMax);
    this.pitch = Ui(this.pitch + t * r, -Bi.pitchDown, Bi.pitchUp);
    this.dragging = true;
    this.idle = 0;
  }
  release() {
    this.dragging = false;
    this.idle = 0;
  }
  stop() {}
  reset() {
    this.tl.clear();
    this.yaw = 0;
    this.pitch = 0;
    this.glance = 0;
    this.dragging = false;
    this.idle = 0;
    this.snapped = false;
  }
  returnHome(
    e = Ar.camera.cabLookBack.duration,
    t = Ar.camera.cabLookBack.ease,
  ) {
    this.dragging = false;
    this.turned &&
      (this.tl.clear(),
      this.tl.tl.to(
        this,
        {
          yaw: 0,
          pitch: 0,
          duration: e,
          ease: t,
        },
        0,
      ));
  }
  update(e, t, n = Ar.camera.cabLookHold) {
    let r = Math.min(e, 0.1);
    let i = this.glanceTarget - this.glance;
    let a = i !== 0 && t && Math.abs(i) > 1e-4;
    a
      ? (this.glance += i * (1 - Math.exp(-r / Ar.camera.cabGlance)))
      : (this.glance = this.glanceTarget);
    let o = this.head(r, t, n);
    return a && o === "still" ? "moving" : o;
  }
  head(e, t, n) {
    return this.tl.busy
      ? (this.tl.advance(e),
        this.tl.busy || ((this.yaw = 0), (this.pitch = 0)),
        "moving")
      : this.turned
        ? this.dragging || ((this.idle += e), this.idle < n)
          ? "moving"
          : t
            ? (this.returnHome(), "moving")
            : this.snapped
              ? "moving"
              : ((this.snapped = true), "snap")
        : "still";
  }
  quaternion(e) {
    return e
      .setFromAxisAngle(Vi, this.glance + this.yaw)
      .multiply(Wi.setFromAxisAngle(Hi, this.pitch));
  }
};
var Ki = {
  turnNear: 0.7 * Math.PI,
  turnFar: 1.8 * Math.PI,
  inertiaTime: 0.22,
  flingWindow: 0.08,
  zoomTime: 0.12,
  wheel: 0.0011,
};
var qi = new N(1, 0, 0);
var Ji = new N(0, 1, 0);
var Yi = new N(0, 0, 1);
var Xi = (e, t, n) => Math.min(n, Math.max(t, e));
var Zi = class {
  minDistance;
  maxDistance;
  quaternion = new M();
  distance;
  targetDistance;
  dragging = false;
  inertia = true;
  setInertia(e) {
    this.inertia = e;
    e || this.stop();
  }
  spin = {
    yaw: 0,
    pitch: 0,
  };
  sinceMove = 0;
  q = new M();
  m = new T();
  v = new N();
  constructor(e, t, n, r = Ji) {
    this.minDistance = t;
    this.maxDistance = n;
    this.distance = this.targetDistance = Xi(e.length(), t, n);
    this.quaternion.setFromRotationMatrix(this.m.lookAt(e, new N(), r));
  }
  takeOver(e, t) {
    let n = this.v.copy(t ?? e.position).normalize();
    let r = new N(0, 0, -1).applyQuaternion(e.quaternion);
    this.q.setFromUnitVectors(r, n.clone().negate());
    this.quaternion.copy(this.q).multiply(e.quaternion).normalize();
    this.distance = this.targetDistance = Xi(
      e.position.length(),
      this.minDistance,
      this.maxDistance,
    );
    this.stop();
  }
  stop() {
    this.spin.yaw = 0;
    this.spin.pitch = 0;
  }
  turnPerHeight() {
    let e = Xi(
      (this.distance - this.minDistance) /
        (this.maxDistance - this.minDistance),
      0,
      1,
    );
    return Ki.turnNear + (Ki.turnFar - Ki.turnNear) * e;
  }
  turn(e, t) {
    this.quaternion
      .multiply(this.q.setFromAxisAngle(Ji, e))
      .multiply(this.q.setFromAxisAngle(qi, -t))
      .normalize();
  }
  drag(e, t, n, r) {
    let i = this.turnPerHeight() / Math.max(n, 1);
    let a = -e * i;
    let o = t * i;
    this.turn(a, o);
    this.dragging = true;
    this.sinceMove = 0;
    r > 0 &&
      ((this.spin.yaw += (a / r - this.spin.yaw) * 0.5),
      (this.spin.pitch += (o / r - this.spin.pitch) * 0.5));
  }
  release() {
    this.dragging = false;
    (!this.inertia || this.sinceMove > Ki.flingWindow) && this.stop();
  }
  zoom(e) {
    this.targetDistance = Xi(
      this.targetDistance * e,
      this.minDistance,
      this.maxDistance,
    );
    this.inertia || (this.distance = this.targetDistance);
  }
  update(e) {
    let t = Math.min(e, 0.1);
    this.sinceMove += t;
    let n = false;
    if (!this.dragging && (this.spin.yaw !== 0 || this.spin.pitch !== 0)) {
      this.turn(this.spin.yaw * t, this.spin.pitch * t);
      let e = Math.exp(-t / Ki.inertiaTime);
      this.spin.yaw *= e;
      this.spin.pitch *= e;
      Math.abs(this.spin.yaw) + Math.abs(this.spin.pitch) < 0.001 &&
        this.stop();
      n = true;
    }
    let r = this.targetDistance - this.distance;
    return (
      Math.abs(r) > 1e-4
        ? ((this.distance += r * (1 - Math.exp(-t / Ki.zoomTime))), (n = true))
        : (this.distance = this.targetDistance),
      n || this.dragging
    );
  }
  pose(e) {
    return (
      e.quaternion.copy(this.quaternion),
      e.position
        .copy(Yi)
        .multiplyScalar(this.distance)
        .applyQuaternion(this.quaternion),
      e
    );
  }
};
function Qi(e, t, n) {
  let r = new Map();
  let i = {
    x: 0,
    y: 0,
  };
  let a = false;
  let o = t;
  let s = 0;
  let c = 0;
  let l = () => {
    let [e, t] = [...r.values()];
    return e && t ? Math.hypot(e.x - t.x, e.y - t.y) : 0;
  };
  let u = (e) => {
    (e.pointerType !== "mouse" || e.button === 0) &&
      (r.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
      }),
      r.size === 1
        ? ((i = {
            x: e.clientX,
            y: e.clientY,
          }),
          (s = e.timeStamp))
        : r.size === 2 && (a && o.release(), o.stop(), (a = false), (c = l())));
  };
  let d = (u) => {
    let d = r.get(u.pointerId);
    if (!d) return;
    let f = u.clientX - d.x;
    let p = u.clientY - d.y;
    if (((d.x = u.clientX), (d.y = u.clientY), r.size === 1)) {
      if (!a) {
        if (
          Math.hypot(u.clientX - i.x, u.clientY - i.y) <= 6 ||
          !n.begin("drag")
        )
          return;
        a = true;
        o = n.dragTarget?.() ?? t;
        e.setPointerCapture?.(u.pointerId);
      }
      o.drag(f, p, e.clientHeight, (u.timeStamp - s) / 1e3);
      s = u.timeStamp;
      n.changed();
    } else if (r.size === 2) {
      let e = l();
      if (c > 0 && e > 0) {
        let r = c / e;
        n.begin(r > 1 ? "zoomOut" : "zoomIn") && t.zoom(r);
        n.changed();
      }
      c = e;
    }
  };
  let f = (e) => {
    if (
      r.delete(e.pointerId) &&
      (r.size === 0 && a && (o.release(), (a = false), n.changed()),
      r.size < 2 && (c = 0),
      r.size === 1)
    ) {
      let [e] = [...r.values()];
      i = {
        x: e.x,
        y: e.y,
      };
    }
  };
  let p = (e) => {
    e.preventDefault();
    let r = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    if (r === 0) return;
    let i = Math.exp(r * Ki.wheel);
    n.begin(i > 1 ? "zoomOut" : "zoomIn") && t.zoom(i);
    n.changed();
  };
  let m = e.style.touchAction;
  return (
    (e.style.touchAction = "none"),
    e.addEventListener("pointerdown", u),
    e.addEventListener("pointermove", d),
    e.addEventListener("pointerup", f),
    e.addEventListener("pointercancel", f),
    e.addEventListener("wheel", p, {
      passive: false,
    }),
    () => {
      e.style.touchAction = m;
      e.removeEventListener("pointerdown", u);
      e.removeEventListener("pointermove", d);
      e.removeEventListener("pointerup", f);
      e.removeEventListener("pointercancel", f);
      e.removeEventListener("wheel", p);
    }
  );
}
var $i = () => ({
  position: new N(),
  quaternion: new M(),
});
function ea(e, t) {
  return (e.position.copy(t.position), e.quaternion.copy(t.quaternion), e);
}
var ta = new T();
function na(e, t, n, r = $i()) {
  return (
    r.position.copy(e),
    r.quaternion.setFromRotationMatrix(ta.lookAt(e, t, n)),
    r
  );
}
var ra = new M();
var ia = new M();
var aa = new N();
var oa = new N();
function sa(e, t, n, r, i, a = 0) {
  let o = e.position.length();
  let s = t.position.length();
  aa.copy(e.position).divideScalar(Math.max(o, 1e-9));
  oa.copy(t.position).divideScalar(Math.max(s, 1e-9));
  let c = aa.angleTo(oa);
  ra.setFromUnitVectors(aa, oa);
  let l =
    o + (s - o) * n + (i * 0.5 * (c / Math.PI) + a) * Math.sin(Math.PI * n);
  return (
    r.position
      .copy(aa)
      .applyQuaternion(ia.identity().slerp(ra, n))
      .multiplyScalar(l),
    r.quaternion.slerpQuaternions(e.quaternion, t.quaternion, n),
    r
  );
}
var ca = {
  back: 8.5,
  height: 4.2,
  ahead: 2.5,
  lookHeight: 0.6,
  clearance: 1.6,
};
var la = {
  eye: ca.clearance,
  sight: 0.3,
  reach: 0.8,
};
var ua = {
  position: new N(),
  up: new N(),
  forward: new N(),
  right: new N(),
};
var da = {
  position: new N(),
  up: new N(),
  forward: new N(),
  right: new N(),
};
var fa = new N();
var pa = new N();
function ma(e, t, n, r, i, a, o, s = new N(), c = []) {
  Dn(e, t, n - r * ca.back, ua);
  fa.copy(ua.position).addScaledVector(ua.up, ca.height);
  let l = a + Math.max(i(ua.up), 0) + ca.clearance;
  return (
    fa.length() < l && fa.setLength(l),
    Dn(e, t, n + r * ca.ahead, da),
    s.copy(da.position).addScaledVector(da.up, ca.lookHeight),
    c.length &&
      Gn(
        fa,
        s,
        {
          radius: a,
          obstacles: c,
        },
        la,
      ),
    pa.copy(s),
    na(fa, pa, ua.up, o)
  );
}
var ha = {
  free: Ar.camera.toFree,
  follow: Ar.camera.toFollow,
  framing: Ar.camera.toFraming,
  cab: Ar.camera.toCab,
};
var ga = class {
  orbit;
  radius;
  mode = "free";
  previous = "free";
  from = $i();
  blend = {
    k: 1,
  };
  lift = 0;
  timeline = new er();
  constructor(e, t) {
    this.orbit = e;
    this.radius = t;
  }
  get blending() {
    return this.blend.k < 1;
  }
  get progress() {
    return this.blend.k;
  }
  go(e, t, n = {}) {
    if (
      (e === "free" && this.mode !== "free" && this.orbit.takeOver(t, n.focus),
      e !== this.mode && (this.previous = this.mode),
      (this.mode = e),
      (this.lift = n.lift ?? 0),
      this.timeline.clear(),
      n.cut)
    ) {
      this.blend.k = 1;
      return;
    }
    ea(this.from, t);
    this.blend.k = 0;
    let { duration: r, ease: i } = ha[e];
    this.timeline.tl.to(
      this.blend,
      {
        k: 1,
        duration: r,
        ease: i,
      },
      0,
    );
  }
  update(e, t, n) {
    return (
      this.blend.k < 1 && this.timeline.advance(Math.min(e, 0.1)),
      this.blend.k >= 1
        ? ea(n, t)
        : sa(this.from, t, this.blend.k, n, this.radius, this.lift)
    );
  }
};
var _a = null;
var va = () =>
  (_a ??= {
    heightAt: I,
    radius: L.radius,
    obstacles: Ai(ki()),
  });
var ya = (e) => ({
  position: e.position.clone(),
  quaternion: e.quaternion.clone(),
});
var ba = class {
  camera;
  orbit = new Zi(Fi.start, Fi.minDistance, Fi.maxDistance);
  director = new ga(this.orbit, L.radius);
  look = new Gi();
  lookQ = new M();
  headTurn = new M();
  station = new N();
  fovFrom = Fi.fov;
  live = $i();
  shown = $i();
  focus = new N();
  shot = null;
  shotKey = "";
  subject;
  shift = {
    x: 0,
    y: 0,
  };
  shiftKey = "";
  cuts = ir().trips.cuts;
  constructor(e) {
    this.camera = e;
  }
  go(e, t = false) {
    let n = this.camera();
    let r = this.director.mode;
    let i = (e === "cab") != (r === "cab");
    e === "cab" && r !== "cab" && this.look.reset();
    r === "cab" &&
      e !== "cab" &&
      (t
        ? this.look.reset()
        : this.look.returnHome(ha[e].duration, ha[e].ease));
    this.fovFrom = n.fov;
    this.director.go(e, ya(n), {
      cut: t,
      focus: e === "free" ? this.focus : void 0,
      lift: i ? Yt.arcLift : 0,
    });
  }
  dragTarget() {
    return this.director.mode === "cab" ? this.look : this.orbit;
  }
  userBegins(e, t) {
    return this.director.mode === "cab"
      ? e === "drag"
      : this.director.mode === "free" ||
          (e !== "zoomIn" &&
            (t ? this.go("free") : zr(() => this.go("free", true)), true));
  }
  shotFor(e, t, n) {
    let r = `${e}|${t.toFixed(3)}|${n.toFixed(2)}|${hn.version}`;
    if (r !== this.shotKey || !this.shot) {
      let i = yr.find((t) => t.stop.id === e);
      let a = Xt(e);
      this.shot = Ln(
        i,
        {
          aspect: t,
          fov: n,
        },
        va(),
        hn.overrides[e],
        a,
      );
      this.subject = gr(
        this.shot,
        i,
        {
          aspect: t,
          fov: n,
        },
        a,
      );
      this.shotKey = r;
    }
    return this.shot;
  }
  glanceFor(e, t) {
    if (t >= 1) return 0;
    let n = ir().sim.motion;
    return n.target !== null && Math.abs(n.target - n.s) > Sn.from
      ? 0
      : rr(Bn(En, nn, n.s, In(e, this.station)), t);
  }
  frame(e, t, n, r, i) {
    let { director: a, orbit: o, live: s, shown: c, look: l } = this;
    let u = t / Math.max(n, 1);
    let d = fr(u);
    let { sim: f, trips: p } = ir();
    p.cuts !== this.cuts &&
      ((this.cuts = p.cuts),
      (a.mode === "follow" || a.mode === "cab") && this.go(a.mode, true));
    let m = useJourney.getState();
    l.glanceTo(
      a.mode === "cab" ? this.glanceFor(m.destination ?? m.currentStop, u) : 0,
    );
    let h = l.update(r, i);
    h === "snap" && zr(() => l.reset());
    let g = h !== "still";
    if (a.mode === "free") {
      let e = i && m.screen === "landing" && !o.dragging;
      e && o.turn(Ar.landing.spin * Math.min(r, 0.1), 0);
      g = o.update(r) || e || g;
      o.pose(s);
      this.focus.set(0, 0, 0);
    } else if (a.mode === "cab")
      (qn(En, nn, f.motion.s, f.rolls[0] ?? 0, s, l.quaternion(this.lookQ)),
        this.focus.copy(s.position));
    else if (a.mode === "follow") {
      let e = p.arches
        .filter((e) => e.scale > 0.01 && e.facing === p.dir)
        .flatMap((e) => Vn(En, nn, e.s, e.facing, e.scale));
      ma(En, nn, hr(f.motion.s), p.dir, I, L.radius, s, this.focus, e);
    } else {
      let e = this.shotFor(m.currentStop, u, d);
      ea(s, e);
      this.focus.copy(e.target);
    }
    a.update(r, s, c);
    e.position.copy(c.position);
    e.quaternion.copy(c.quaternion);
    e.updateMatrixWorld();
    let _ = a.mode === "cab" ? mr(u) : d;
    let v = a.blending ? this.fovFrom + (_ - this.fovFrom) * a.progress : _;
    let y =
      a.mode === "cab" || (a.blending && a.previous === "cab")
        ? Yt.near
        : Fi.near;
    (e.fov !== v || e.near !== y) &&
      ((e.fov = v), (e.near = y), e.updateProjectionMatrix());
    Ni.quaternion.copy(e.quaternion);
    l.offFront &&
      Ni.quaternion.multiply(
        ur(l.quaternion(this.lookQ), this.headTurn).invert(),
      );
    Ni.valid = true;
    let b =
      hn.dockPreview || (m.screen === "journey" && m.card !== null)
        ? ar(t, a.mode === "framing" ? this.subject : void 0, n)
        : {
            x: 0,
            y: 0,
          };
    let ee = `${b.x.toFixed(4)}|${b.y.toFixed(4)}`;
    return (
      ee !== this.shiftKey &&
        ((this.shiftKey = ee),
        un.killTweensOf(this.shift),
        i
          ? un.to(this.shift, {
              ...b,
              ...Ar.camera.dock,
            })
          : Object.assign(this.shift, b)),
      this.shift.x !== 0 || this.shift.y !== 0
        ? e.setViewOffset(t, n, this.shift.x * t, this.shift.y * n, t, n)
        : e.view?.enabled && e.clearViewOffset(),
      (hn.mode = a.mode),
      g || a.blending
    );
  }
};
function xa({ animate: e, startFraming: t = false }) {
  let n = s((e) => e.gl);
  let r = s((e) => e.get);
  let i = s((e) => e.invalidate);
  let [a] = React.useState(() => new ba(() => r().camera));
  return (
    React.useLayoutEffect(
      () => (
        (t || useJourney.getState().screen === "journey") &&
          a.go("framing", true),
        useJourney.getState().cab && a.go("cab", true),
        () => {
          Ni.valid = false;
        }
      ),
      [],
    ),
    React.useEffect(
      () => (
        a.orbit.setInertia(e),
        Qi(n.domElement, a.orbit, {
          begin: (t) => a.userBegins(t, e),
          changed: () => i(),
          dragTarget: () => a.dragTarget(),
        })
      ),
      [n, a, e, i],
    ),
    React.useEffect(
      () =>
        useJourney.subscribe((t, n) => {
          if (t.screen === "landing" && n.screen !== "landing")
            (a.director.mode !== "free" &&
              (e ? a.go("free") : zr(() => a.go("free", true))),
              i());
          else if (t.cab !== n.cab) {
            let n = t.cab ? "cab" : t.destination ? "follow" : "framing";
            e ? a.go(n) : zr(() => a.go(n, true));
            i();
          } else
            t.cab ||
              (t.destination && t.destination !== n.destination
                ? e && a.go("follow")
                : !t.destination && n.destination
                  ? (e
                      ? a.director.mode === "follow" && a.go("framing")
                      : a.go("framing", true),
                    i())
                  : t.framingRequests !== n.framingRequests &&
                    !t.destination &&
                    a.director.mode !== "framing" &&
                    (e ? a.go("framing") : zr(() => a.go("framing", true)),
                    i()));
        }),
      [a, e, i],
    ),
    A(({ camera: t, size: n }, r) => {
      let o = a.frame(t, n.width, n.height, r, e);
      !e && o && i();
    }, -1),
    null
  );
}
function Sa() {
  let {
    skyTop: e,
    skyBottom: t,
    skyHorizon: n,
  } = Se(
    h((e) => ({
      skyTop: e.skyTop,
      skyBottom: e.skyBottom,
      skyHorizon: e.skyHorizon,
    })),
  );
  let r = React.useMemo(
    () =>
      new ze({
        side: 1,
        depthWrite: false,
        uniforms: {
          uTop: {
            value: new S(),
          },
          uBottom: {
            value: new S(),
          },
          uHorizon: {
            value: new S(),
          },
          uSunGlow: {
            value: new S(Ut.lantern),
          },
          uSunDir: Mi.uSunDir,
          uPlanetRadius: {
            value: L.radius + 0.3,
          },
        },
        vertexShader:
          "\n          varying vec3 vWorld;\n          void main() {\n            vec4 w = modelMatrix * vec4( position, 1.0 );\n            vWorld = w.xyz;\n            gl_Position = projectionMatrix * viewMatrix * w;\n          }",
        fragmentShader:
          "\n          uniform vec3 uTop, uBottom, uHorizon, uSunGlow, uSunDir;\n          uniform float uPlanetRadius;\n          varying vec3 vWorld;\n          void main() {\n            vec3 d = normalize( vWorld - cameraPosition );\n            float dist = max( length( cameraPosition ), 1e-3 );\n            vec3 toPlanet = -cameraPosition / dist;\n            float t = dot( d, toPlanet );\n            vec3 col = mix( uTop, uBottom, smoothstep( -0.4, 0.95, t ) );\n\n            // glow just outside the silhouette, fading over about 10 degrees\n            float limb = asin( clamp( uPlanetRadius / dist, 0.0, 1.0 ) );\n            float off = max( acos( clamp( t, -1.0, 1.0 ) ) - limb, 0.0 );\n            vec3 side = d - toPlanet * t;\n            vec3 sunSide = uSunDir - toPlanet * dot( uSunDir, toPlanet );\n            float s = dot( normalize( side + 1e-5 ), normalize( sunSide + 1e-5 ) );\n            vec3 glow = mix( uHorizon, uSunGlow, smoothstep( -0.2, 0.9, s ) * 0.55 );\n            col = mix( col, glow, exp( -off * 7.0 ) * 0.45 );\n\n            gl_FragColor = vec4( col, 1.0 );\n            #include <colorspace_fragment>\n          }",
      }),
    [],
  );
  return (
    React.useEffect(() => {
      r.uniforms.uTop.value.set(e);
      r.uniforms.uBottom.value.set(t);
      r.uniforms.uHorizon.value.set(n);
    }, [r, e, t, n]),
    React.useEffect(() => () => r.dispose(), [r]),
    jsxRuntime.jsx("mesh", {
      material: r,
      frustumCulled: false,
      renderOrder: -10,
      children: jsxRuntime.jsx("sphereGeometry", {
        args: [450, 32, 16],
      }),
    })
  );
}
var Ca = [
  {
    lat: 22,
    lon: -150,
    size: 170,
    swatch: "dusk-magenta",
    shade: "base",
    seed: 1.3,
  },
  {
    lat: -30,
    lon: 160,
    size: 150,
    swatch: "teal",
    shade: "base",
    seed: 4.1,
  },
  {
    lat: 48,
    lon: 70,
    size: 140,
    swatch: "sky-plum",
    shade: "light",
    seed: 7.7,
  },
  {
    lat: -12,
    lon: -40,
    size: 130,
    swatch: "teal",
    shade: "light",
    seed: 2.6,
  },
];
var wa = 360;
var Ta = 0.2;
function Ea() {
  let e = Ca.length;
  let t = new Float32Array(e * 4 * 3);
  let n = new Float32Array(e * 4 * 2);
  let r = new Float32Array(e * 4);
  let i = new Float32Array(e * 4 * 3);
  let a = new Float32Array(e * 4);
  let o = [];
  let s = [-1, -1, 1, -1, 1, 1, -1, 1];
  Ca.forEach((e, c) => {
    let l = yn(e.lat, e.lon).multiplyScalar(wa);
    let u = d(e.swatch, e.shade);
    for (let o = 0; o < 4; o++) {
      let d = c * 4 + o;
      l.toArray(t, d * 3);
      n[d * 2] = s[o * 2];
      n[d * 2 + 1] = s[o * 2 + 1];
      r[d] = e.size;
      u.toArray(i, d * 3);
      a[d] = e.seed;
    }
    o.push(c * 4, c * 4 + 1, c * 4 + 2, c * 4, c * 4 + 2, c * 4 + 3);
  });
  let c = new oe();
  return (
    c.setAttribute("position", new C(t, 3)),
    c.setAttribute("aCorner", new C(n, 2)),
    c.setAttribute("aSize", new C(r, 1)),
    c.setAttribute("aColor", new C(i, 3)),
    c.setAttribute("aSeed", new C(a, 1)),
    c.setIndex(o),
    c
  );
}
function Da() {
  let e = React.useMemo(() => Ea(), []);
  let t = React.useMemo(
    () =>
      new ze({
        transparent: true,
        depthWrite: false,
        blending: 2,
        uniforms: {
          uOpacity: {
            value: Ta,
          },
        },
        vertexShader:
          "\n          attribute vec2 aCorner;\n          attribute float aSize;\n          attribute vec3 aColor;\n          attribute float aSeed;\n          varying vec2 vUv;\n          varying vec3 vColor;\n          varying float vSeed;\n          void main() {\n            vUv = aCorner;\n            vColor = aColor;\n            vSeed = aSeed;\n            vec4 mv = modelViewMatrix * vec4( position, 1.0 );\n            mv.xy += aCorner * aSize;\n            gl_Position = projectionMatrix * mv;\n          }",
        fragmentShader:
          "\n          uniform float uOpacity;\n          varying vec2 vUv;\n          varying vec3 vColor;\n          varying float vSeed;\n          void main() {\n            vec2 p = vUv;\n            float a = 0.0;\n            // a few overlapping soft lobes, so each cloud is lumpy rather than a disc\n            for ( int i = 0; i < 4; i ++ ) {\n              float fi = float( i );\n              vec2 c = 0.36 * vec2( sin( vSeed * 3.1 + fi * 2.4 ), cos( vSeed * 1.7 + fi * 1.9 ) );\n              float r = 0.36 + 0.12 * sin( vSeed + fi * 1.3 );\n              vec2 q = p - c;\n              a += exp( -dot( q, q ) / ( r * r ) );\n            }\n            float ang = atan( p.y, p.x );\n            float wisps = 0.75 + 0.25 * sin( ang * 3.0 + vSeed * 5.0 ) * sin( ang * 5.0 - vSeed * 2.0 + length( p ) * 6.0 );\n            a *= wisps * smoothstep( 1.0, 0.5, length( p ) );\n            gl_FragColor = vec4( vColor, clamp( a * 0.55, 0.0, 1.0 ) * uOpacity );\n            #include <colorspace_fragment>\n          }",
      }),
    [],
  );
  return (
    React.useEffect(
      () => () => {
        e.dispose();
        t.dispose();
      },
      [e, t],
    ),
    jsxRuntime.jsx("mesh", {
      geometry: e,
      material: t,
      frustumCulled: false,
      renderOrder: -2,
    })
  );
}
var Oa = 1500;
var ka = [
  ["snow", "light", 0.55],
  ["cream", "light", 0.2],
  ["lantern", "light", 0.12],
  ["petal", "light", 0.08],
  ["teal", "light", 0.05],
];
var Aa = 0.9;
function ja() {
  let e = ot(1500);
  let t = new Float32Array(Oa * 3);
  let n = new Float32Array(Oa * 3);
  let r = new Float32Array(Oa);
  let i = new Float32Array(Oa);
  let a = new N();
  let o = ka.map(([e, t]) => d(e, t));
  for (let s = 0; s < Oa; s++) {
    Zn(e, a).multiplyScalar(450 * (0.72 + e() * 0.2));
    a.toArray(t, s * 3);
    let c = e();
    let l = 0;
    for (; l < ka.length - 1 && c > ka[l][2];) c -= ka[l++][2];
    o[l]
      .clone()
      .multiplyScalar(Aa * (0.55 + e() * 0.45))
      .toArray(n, s * 3);
    r[s] = 1.3 + e() ** 4 * 3.2;
    i[s] = e();
  }
  let s = new oe();
  return (
    s.setAttribute("position", new C(t, 3)),
    s.setAttribute("aColor", new C(n, 3)),
    s.setAttribute("aSize", new C(r, 1)),
    s.setAttribute("aPhase", new C(i, 1)),
    s
  );
}
function Ma() {
  let e = s((e) => e.viewport.dpr);
  let t = React.useMemo(() => ja(), []);
  let n = React.useMemo(
    () =>
      new ze({
        transparent: true,
        depthWrite: false,
        blending: 2,
        uniforms: {
          uTime: it.uTime,
          uScale: {
            value: e,
          },
        },
        vertexShader:
          "\n          attribute vec3 aColor;\n          attribute float aSize;\n          attribute float aPhase;\n          uniform float uTime, uScale;\n          varying vec3 vColor;\n          varying float vTwinkle;\n          void main() {\n            vColor = aColor;\n            vTwinkle = 0.62 + 0.38 * sin( uTime * ( 0.5 + aPhase * 1.4 ) + aPhase * 40.0 );\n            gl_PointSize = aSize * uScale;\n            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n          }",
        fragmentShader:
          "\n          varying vec3 vColor;\n          varying float vTwinkle;\n          void main() {\n            float d = length( gl_PointCoord - 0.5 );\n            float a = smoothstep( 0.5, 0.12, d ) * vTwinkle;\n            gl_FragColor = vec4( vColor, a );\n            #include <colorspace_fragment>\n          }",
      }),
    [e],
  );
  return (
    React.useEffect(() => () => t.dispose(), [t]),
    React.useEffect(() => () => n.dispose(), [n]),
    jsxRuntime.jsx("points", {
      geometry: t,
      material: n,
      frustumCulled: false,
      renderOrder: -1,
    })
  );
}
var Na = {
  radius: 3.4,
  period: 360,
};
function Pa() {
  let e = new N().copy(Fi.start);
  let t = e.clone().negate().normalize();
  let n = new N().crossVectors(t, Ri).normalize();
  let r = new N().crossVectors(n, t);
  let i = t
    .multiplyScalar(0.93)
    .addScaledVector(n, 0.31)
    .addScaledVector(r, 0.18)
    .normalize();
  return e.addScaledVector(i, 175);
}
function Fa() {
  let e = Pa();
  let t = e.length();
  let n = e.clone().normalize();
  let r = Ri.clone().addScaledVector(n, -n.dot(Ri)).normalize();
  return {
    start: e,
    distance: t,
    e1: n,
    e2: new N().crossVectors(r, n),
  };
}
function Ia() {
  let e = React.useRef(null);
  let t = React.useMemo(() => Fa(), []);
  let n = React.useMemo(
    () =>
      E(Re(new _e(Na.radius, 1), Na.radius * 0.12), (e) => {
        let t = j(e, 8.1, 3.3);
        return t < 0.18
          ? ["stone", "base"]
          : t < 0.6
            ? ["stone", "light"]
            : ["snow", "base"];
      }),
    [],
  );
  return (
    React.useEffect(() => () => n.dispose(), [n]),
    A(() => {
      let n = e.current;
      if (!n) return;
      let r = (it.uTime.value / Na.period) * Math.PI * 2;
      let { distance: i, e1: a, e2: o } = t;
      n.position
        .copy(a)
        .multiplyScalar(Math.cos(r) * i)
        .addScaledVector(o, Math.sin(r) * i);
      n.rotation.y = r * 3;
    }),
    jsxRuntime.jsx("mesh", {
      ref: e,
      geometry: n,
      material: te,
      position: t.start,
    })
  );
}
var La = {
  detail: 3,
  stand: 4.3,
  slack: 0.45,
  overhang: 0.08,
  swell: 0.1,
};
function Ra(e, t, n, r) {
  let i = e.centres;
  let a = 0;
  let o = -2;
  for (let s = 0; s < e.count; s++) {
    let e = i[s * 3] * t + i[s * 3 + 1] * n + i[s * 3 + 2] * r;
    e > o && ((o = e), (a = s));
  }
  return a;
}
var za = (e) => Math.acos(Math.min(1, Math.max(-1, e)));
function Ba(e, t, n) {
  let r = ii(La.detail);
  let i = r.dirs.length / 3;
  let a = Float32Array.from(r.dirs);
  let o = new Float32Array(i);
  let s = new Float32Array(i).fill(-1 / 0);
  let c = new Float32Array(i).fill(1 / 0);
  let l = t.length / 3;
  for (let e = 0; e < l; e++) {
    let r = t[e * 3];
    let l = t[e * 3 + 1];
    let u = t[e * 3 + 2];
    let d = Ra(
      {
        count: i,
        centres: a,
      },
      r,
      l,
      u,
    );
    let f = za(a[d * 3] * r + a[d * 3 + 1] * l + a[d * 3 + 2] * u);
    o[d] = Math.max(o[d], f);
    s[d] = Math.max(s[d], n[e]);
    c[d] = Math.min(c[d], n[e]);
  }
  let u = Math.sqrt((4 * Math.PI) / Math.max(l, 1));
  let d = new Float32Array(i);
  let f = new Float32Array(i * 4);
  for (let t = 0; t < i; t++) {
    o[t] = o[t] + u + La.overhang;
    s[t] = (Number.isFinite(s[t]) ? s[t] : 0) + La.slack + La.stand;
    c[t] = (Number.isFinite(c[t]) ? c[t] : 0) - La.slack;
    d[t] = za(e / (e + Math.max(0, s[t])));
    let n = e + Math.min(0, c[t]);
    let r = e + s[t];
    let i = o[t];
    let l = (n * Math.cos(i) + r) / 2;
    let p = (e) => Math.hypot(e * Math.cos(i) - l, e * Math.sin(i));
    f[t * 4] = a[t * 3] * l;
    f[t * 4 + 1] = a[t * 3 + 1] * l;
    f[t * 4 + 2] = a[t * 3 + 2] * l;
    f[t * 4 + 3] = Math.max(p(n), p(r), r - l, l - n);
  }
  let p = new Float32Array(i * i);
  for (let e = 0; e < i; e++)
    for (let t = 0; t < i; t++)
      p[e * i + t] = za(
        a[e * 3] * a[t * 3] +
          a[e * 3 + 1] * a[t * 3 + 1] +
          a[e * 3 + 2] * a[t * 3 + 2],
      );
  return {
    count: i,
    radius: e,
    centres: a,
    spread: o,
    top: s,
    bottom: c,
    reach: d,
    pair: p,
    bounds: f,
  };
}
var Va = new De();
function Ha(e, t, n, r, i = false) {
  let a = e.radius;
  let o = Math.max(t.length(), a + 0.001);
  let s = t.x / o;
  let c = t.y / o;
  let l = t.z / o;
  let u = za(a / o);
  let d = e.centres;
  let f = 0;
  for (let t = 0; t < e.count; t++) {
    let o = za(d[t * 3] * s + d[t * 3 + 1] * c + d[t * 3 + 2] * l);
    let p = i ? Math.max(e.top[t] - La.stand, La.swell) : e.top[t];
    let m = o - e.spread[t] <= u + za(a / (a + Math.max(0, p)));
    if (m && n) {
      let r = e.bounds;
      Va.center.set(r[t * 4], r[t * 4 + 1], r[t * 4 + 2]);
      Va.radius = r[t * 4 + 3];
      m = n.intersectsSphere(Va);
    }
    r[t] = +!!m;
    m && f++;
  }
  return f;
}
function Ua(e, t, n, r) {
  let i = e.count;
  let a = e.centres;
  let o = new Float32Array(i);
  for (let e = 0; e < i; e++)
    o[e] = za(a[e * 3] * n.x + a[e * 3 + 1] * n.y + a[e * 3 + 2] * n.z);
  let s = 0;
  for (let n = 0; n < i; n++) {
    let a = t[n] === 1;
    for (let r = 0; !a && r < i; r++) {
      if (t[r] !== 1) continue;
      let s = e.spread[r] + e.spread[n];
      a = e.pair[n * i + r] <= e.reach[n] + s && o[n] <= o[r] + s;
    }
    r[n] = +!!a;
    a && s++;
  }
  return s;
}
function Wa(e, t, n) {
  let r = Math.max(t.length(), 1e-6);
  let i = Math.asin(Math.min(1, n / r));
  let a = [];
  for (let n = 0; n < e.count; n++)
    za(
      (e.centres[n * 3] * t.x +
        e.centres[n * 3 + 1] * t.y +
        e.centres[n * 3 + 2] * t.z) /
        r,
    ) <=
      e.spread[n] + i && a.push(n);
  return a;
}
var Ga = null;
function Ka() {
  if (!Ga) {
    let { dirs: e, elevation: t } = li();
    Ga = Ba(L.radius, e, t);
  }
  return Ga;
}
var B = {
  active: false,
  view: new Uint8Array(),
  ground: new Uint8Array(),
  shadow: new Uint8Array(),
  eye: new N(),
};
var qa = {
  shadows: true,
};
var Ja = new Set();
function Ya(e) {
  return (Ja.add(e), () => Ja.delete(e));
}
var Xa = new ee();
var Za = new T();
var Qa = new Uint8Array();
var $a = new Uint8Array();
var eo = new Uint8Array();
var to = (e, t) => {
  if (e.length !== t.length) return true;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return true;
  return false;
};
function no(e, t) {
  let n = Ka();
  Qa.length !== n.count &&
    ((Qa = new Uint8Array(n.count)),
    ($a = new Uint8Array(n.count)),
    (eo = new Uint8Array(n.count)));
  B.eye.setFromMatrixPosition(e.matrixWorld);
  Za.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse);
  Xa.setFromProjectionMatrix(Za);
  Ha(n, B.eye, Xa, Qa);
  Ha(n, B.eye, Xa, $a, true);
  qa.shadows ? Ua(n, Qa, Mi.uSunDir.value, eo) : eo.set(Qa);
  let r = !B.active || to(eo, B.shadow);
  let i = !B.active || to(Qa, B.view);
  let a = !B.active || to($a, B.ground);
  (r || i || a) &&
    (r && ((B.shadow = eo.slice()), (t.shadowMap.needsUpdate = true)),
    i && (B.view = Qa.slice()),
    a && (B.ground = $a.slice()),
    (B.active = true),
    Ja.forEach((e) => e()));
}
function ro() {
  B.active = false;
  Ja.forEach((e) => e());
}
function io(e) {
  if (!B.active) return true;
  for (let t of e) if (B.shadow[t] === 1) return true;
  return false;
}
function ao(e) {
  if (!B.active) return true;
  for (let t of e) if (B.view[t] === 1) return true;
  return false;
}
function oo(e, t) {
  return Wa(Ka(), e, t);
}
function so(e, t, n) {
  let r = Ka().bounds;
  let i = r[e * 4] - t.x;
  let a = r[e * 4 + 1] - t.y;
  let o = r[e * 4 + 2] - t.z;
  return Math.hypot(i, a, o) - r[e * 4 + 3] <= n;
}
var co = L.radius * 2.5;
var lo = L.radius + 4.5;
function uo() {
  let e = React.useRef(null);
  let {
    sunColor: t,
    sunIntensity: n,
    az: r,
    el: i,
  } = Se(
    h((e) => ({
      sunColor: e.sunColor,
      sunIntensity: e.sunIntensity,
      az: e.planetSunAzDeg,
      el: e.planetSunElDeg,
    })),
  );
  let a = s((e) => e.get);
  let o = React.useRef(new N());
  let c = x((e) => wt[e.tier].shadowMap);
  return (
    React.useLayoutEffect(() => {
      let t = e.current;
      t &&
        (t.shadow.map?.dispose(),
        (t.shadow.map = null),
        (a().gl.shadowMap.needsUpdate = true));
    }, [c, a]),
    React.useEffect(() => Ke(t, n), [t, n]),
    React.useLayoutEffect(() => {
      let { shadowMap: t } = a().gl;
      return (
        (t.autoUpdate = false),
        (t.needsUpdate = true),
        e.current?.shadow.camera.updateProjectionMatrix(),
        e.current?.shadow.camera.layers.enable(1),
        () => {
          t.autoUpdate = true;
        }
      );
    }, [a]),
    A(({ camera: t, gl: n }) => {
      let a = e.current;
      if (!a) return;
      let s = Pi(
        Ni.valid ? Ni.quaternion : t.quaternion,
        r,
        i,
        Mi.uSunDir.value,
      );
      a.position.copy(s).multiplyScalar(co);
      s.distanceToSquared(o.current) > 1e-10 &&
        (o.current.copy(s), (n.shadowMap.needsUpdate = true));
    }),
    jsxRuntime.jsx("directionalLight", {
      ref: e,
      color: t,
      intensity: n,
      castShadow: c > 0,
      "shadow-mapSize": [Math.max(c, 512), Math.max(c, 512)],
      "shadow-bias": -5e-4,
      "shadow-normalBias": 0.045,
      "shadow-camera-left": -lo,
      "shadow-camera-right": lo,
      "shadow-camera-top": lo,
      "shadow-camera-bottom": -lo,
      "shadow-camera-near": co - lo,
      "shadow-camera-far": co + lo,
    })
  );
}
function fo(e, t) {
  let n = new Uint32Array(t + 1);
  for (let t of e) n[t + 1]++;
  for (let e = 0; e < t; e++) n[e + 1] += n[e];
  let r = n.slice(0, t);
  let i = new Uint32Array(e.length);
  for (let t = 0; t < e.length; t++) i[r[e[t]]++] = t;
  return {
    order: i,
    starts: n,
  };
}
function po(e, t, n = 1, r) {
  if (e.index) throw Error("chunkFaces needs non-indexed faces");
  let i = e.getAttribute("position");
  let a = i.count / 3;
  let o = new Uint32Array(a);
  for (let e = 0; e < a; e++) {
    let a = 0;
    let s = 0;
    let c = 0;
    for (let t = 0; t < 3; t++)
      ((a += i.getX(e * 3 + t)),
        (s += i.getY(e * 3 + t)),
        (c += i.getZ(e * 3 + t)));
    let l = Math.hypot(a, s, c) || 1;
    o[e] = Ra(t, a / l, s / l, c / l) * n + (r ? r(e) : 0);
  }
  let { order: s, starts: c } = fo(o, t.count * n);
  let l = new oe();
  for (let [t, n] of Object.entries(e.attributes)) {
    let e = n.itemSize;
    let r = n.array;
    let i = new r.constructor(r.length);
    for (let t = 0; t < a; t++) {
      let n = s[t] * 3 * e;
      i.set(r.subarray(n, n + 3 * e), t * 3 * e);
    }
    l.setAttribute(t, new C(i, e, n.normalized));
  }
  return (
    l.setIndex(mo(a)),
    (l.boundingSphere = e.boundingSphere?.clone() ?? null),
    l.boundingSphere || l.computeBoundingSphere(),
    {
      geometry: l,
      starts: c,
      classes: n,
    }
  );
}
function mo(e) {
  let t = new Uint32Array(e * 3);
  for (let e = 0; e < t.length; e++) t[e] = e;
  let n = new C(t, 1);
  return (n.setUsage(l), n);
}
function ho(e) {
  let t = new oe();
  for (let [n, r] of Object.entries(e.geometry.attributes))
    t.setAttribute(n, r);
  return (
    t.setIndex(mo(e.starts[e.starts.length - 1])),
    (t.boundingSphere = e.geometry.boundingSphere?.clone() ?? null),
    t
  );
}
function go(e, t, n, r = 1, i) {
  let a = 0;
  for (let o = 0; o < n.length; o++)
    if (n[o] === 1)
      for (let n = 0; n < r; n++) {
        if (i && !i(o, n)) continue;
        let s = t[o * r + n + 1] * 3;
        for (let i = t[o * r + n] * 3; i < s; i++) e[a++] = i;
      }
  return a;
}
function _o(e, t) {
  let n = new Uint16Array(e.length);
  e.forEach((e, r) => {
    let i = e.elements;
    let a = Math.hypot(i[12], i[13], i[14]) || 1;
    n[r] = Ra(t, i[12] / a, i[13] / a, i[14] / a);
  });
  let { order: r, starts: i } = fo(n, t.count);
  let a = new Float32Array(e.length * 16);
  return (
    r.forEach((t, n) => a.set(e[t].elements, n * 16)),
    {
      matrices: a,
      starts: i,
      count: e.length,
    }
  );
}
function vo(e, t, n, r, i = 1) {
  let a = 0;
  let { matrices: o, starts: s } = t;
  for (let t = 0; t < n.length; t++)
    if (!(n[t] !== 1 || s[t + 1] === s[t] || (r && !r(t)))) {
      if (i <= 1) {
        let n = s[t] * 16;
        let r = s[t + 1] * 16;
        e.set(o.subarray(n, r), a * 16);
        a += s[t + 1] - s[t];
      } else
        for (let n = s[t]; n < s[t + 1]; n += i)
          (e.set(o.subarray(n * 16, n * 16 + 16), a * 16), a++);
    }
  return a;
}
function yo() {
  let e = s((e) => e.get);
  return (
    React.useLayoutEffect(() => {
      let { scene: t } = e();
      let n = t.onBeforeRender;
      return (
        (t.onBeforeRender = (e, r, i, ...a) => {
          n.call(t, e, r, i, ...a);
          no(i, e);
        }),
        () => {
          t.onBeforeRender = n;
          ro();
        }
      );
    }, [e]),
    null
  );
}
var bo = new Uint8Array();
var xo = (e) => (bo.length === e ? bo : new Uint8Array(e).fill(1));
var So = 0.5;
function Co(e, t, n, r, i) {
  let a = t.index;
  let o = (n.starts.length - 1) / n.classes;
  let s = go(a.array, n.starts, r ?? xo(o), n.classes, i);
  return (
    t.setDrawRange(0, s),
    a.clearUpdateRanges(),
    a.addUpdateRange(0, s),
    (a.needsUpdate = true),
    (e.visible = s > 0),
    s
  );
}
function wo({
  chunked: e,
  material: t,
  castShadow: n = false,
  receiveShadow: r = true,
  nearShadow: i,
  ground: a = false,
  renderOrder: o = 0,
}) {
  let c = React.useRef(null);
  let l = React.useRef(null);
  let u = s((e) => e.get);
  let d = React.useMemo(() => (n ? ho(e) : null), [e, n]);
  let f = React.useRef(null);
  let p = React.useMemo(() => {
    let t = i ? (e, t) => t !== i.cls || so(e, B.eye, i.distance) : void 0;
    return (n = false) => {
      let r = B.active;
      if (
        (c.current &&
          !n &&
          Co(c.current, e.geometry, e, r ? (a ? B.ground : B.view) : null),
        l.current && d)
      ) {
        let i = d.drawRange.count;
        let a = Co(l.current, d, e, r ? B.shadow : null, r ? t : void 0);
        n && a !== i && (u().gl.shadowMap.needsUpdate = true);
      }
      f.current = B.eye.clone();
    };
  }, [e, d, i, a, u]);
  return (
    React.useLayoutEffect(
      () => (l.current?.layers.set(1), p(), Ya(() => p())),
      [p],
    ),
    A(() => {
      i &&
        B.active &&
        f.current &&
        f.current.distanceToSquared(B.eye) > So * So &&
        p(true);
    }),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx("mesh", {
          ref: c,
          geometry: e.geometry,
          material: t,
          receiveShadow: r,
          renderOrder: o,
        }),
        d &&
          jsxRuntime.jsx("mesh", {
            ref: l,
            geometry: d,
            material: t,
            castShadow: true,
            frustumCulled: false,
          }),
      ],
    })
  );
}
function To(e, t, n, r, i = 1) {
  let a = e.instanceMatrix.array;
  let o = vo(a, t, n ?? xo(t.starts.length - 1), r, i);
  return (
    (e.count = o),
    e.instanceMatrix.clearUpdateRanges(),
    e.instanceMatrix.addUpdateRange(0, o * 16),
    (e.instanceMatrix.needsUpdate = true),
    (e.visible = o > 0),
    o
  );
}
function Eo({
  geometry: e,
  material: t,
  chunked: n,
  castShadow: r = false,
  receiveShadow: i = true,
  maxDistance: a,
  shadowDistance: o,
  stride: c = 1,
  renderOrder: l = 0,
}) {
  let u = React.useRef(null);
  let d = React.useRef(null);
  let f = s((e) => e.get);
  let p = React.useRef(null);
  let m = React.useMemo(() => {
    let e = (e) => (e === void 0 ? void 0 : (t) => so(t, B.eye, e));
    let t = e(a === void 0 ? void 0 : a + 1);
    let r = Math.min(a === void 0 ? 1 / 0 : a + 1, o ?? 1 / 0);
    let i = e(Number.isFinite(r) ? r : void 0);
    return (e = false) => {
      let r = B.active;
      if (
        (u.current && To(u.current, n, r ? B.view : null, r ? t : void 0, c),
        d.current)
      ) {
        let t = d.current.count;
        let a = To(d.current, n, r ? B.shadow : null, r ? i : void 0, c);
        e && a !== t && (f().gl.shadowMap.needsUpdate = true);
      }
      p.current = B.eye.clone();
    };
  }, [n, a, o, c, f]);
  return (
    React.useLayoutEffect(() => {
      for (let e of [u.current, d.current]) e && (e.frustumCulled = false);
      return (d.current?.layers.set(1), m(), Ya(() => m()));
    }, [m]),
    A(() => {
      (a !== void 0 || o !== void 0) &&
        B.active &&
        p.current &&
        p.current.distanceToSquared(B.eye) > So * So &&
        m(true);
    }),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx("instancedMesh", {
          ref: u,
          args: [e, t, Math.max(1, n.count)],
          receiveShadow: i,
          renderOrder: l,
        }),
        r &&
          jsxRuntime.jsx("instancedMesh", {
            ref: d,
            args: [e, t, Math.max(1, n.count)],
            castShadow: true,
          }),
      ],
    })
  );
}
var Do = 2;
function Oo(e, t) {
  e.traverse((e) => {
    let n = (e.userData.cullLayers ??= e.layers.mask);
    e.layers.mask = t ? Do : n;
  });
}
function ko(e, t, n) {
  let r = React.useMemo(() => oo(t, n), [t, n]);
  React.useEffect(() => {
    let t = () => {
      let t = e.current;
      if (!t) return;
      let n = ao(r);
      t.visible = n || io(r);
      t.visible && Oo(t, !n);
    };
    return (t(), Ya(t));
  }, [e, r]);
}
function Ao({ geometries: e, children: t }) {
  let n = React.useRef(null);
  let r = React.useMemo(() => {
    let t = new De();
    for (let n of e)
      n &&
        (n.boundingSphere || n.computeBoundingSphere(),
        t.isEmpty() ? t.copy(n.boundingSphere) : t.union(n.boundingSphere));
    return t;
  }, []);
  return (
    ko(n, r.center, Math.max(r.radius, 0.5)),
    jsxRuntime.jsx("group", {
      ref: n,
      children: t,
    })
  );
}
function jo(e, t, n, r, i = 1) {
  let a = e.clone().normalize();
  let o = typeof i == "number" ? new N(i, i, i) : i;
  return new T().compose(a.clone().multiplyScalar(n + t), mn(a, r), o);
}
function Mo(e, t) {
  return e.clone().applyMatrix4(t);
}
function No(e, t, n) {
  return e.clone().multiplyScalar(Math.cos(n)).addScaledVector(t, Math.sin(n));
}
function Po() {
  let e = (e, t, n, r, i) =>
    E(
      Re(new _e(r, 0), r * 0.3),
      (e, { normal: t }) => [
        "cream",
        t.y > 0.4 ? "light" : j(i, e, 2) < 0.3 ? "dark" : "base",
      ],
      {
        at: [e, t, n],
        rot: [i, i * 2, i * 3],
      },
    );
  let t = [-1, 1].flatMap((e) =>
    [-1, 1].map((t) =>
      E(new P(0.035, 0.03, 0.26, 3, 1, true), ["iron", "base"], {
        at: [e * 0.11, 0.13, t * 0.17],
      }),
    ),
  );
  return O([
    e(0, 0.4, -0.06, 0.27, 1),
    e(0, 0.42, 0.12, 0.24, 2),
    E(new k(0.15, 0.17, 0.2), ["iron", "base"], {
      at: [0, 0.48, 0.36],
      rot: [0.35, 0, 0],
    }),
    E(new et(0.06), ["iron", "dark"], {
      at: [0.1, 0.56, 0.3],
      scale: [1.6, 0.5, 0.8],
    }),
    E(new et(0.06), ["iron", "dark"], {
      at: [-0.1, 0.56, 0.3],
      scale: [1.6, 0.5, 0.8],
    }),
    ...t,
  ]);
}
function Fo() {
  return O([
    E(
      new _e(0.16, 0),
      (e, { normal: t }) => ["cream", t.y > 0.3 ? "light" : "base"],
      {
        at: [0, 0.08, 0],
        scale: [1, 0.62, 1.35],
      },
    ),
    E(new de(0.06, 0.14, 3, 1, true), ["cream", "dark"], {
      at: [0, 0.13, -0.22],
      rot: [-1, 0, 0],
    }),
    E(new _e(0.085, 0), ["pine", "base"], {
      at: [0, 0.25, 0.14],
    }),
    E(new de(0.035, 0.1, 4, 1), ["sunflower", "base"], {
      at: [0, 0.24, 0.26],
      rot: [Math.PI / 2, 0, 0],
    }),
  ]);
}
var Io = {
  duration: 0.55,
  height: 0.42,
  stretch: 0.16,
  bubble: 1.4,
};
function Lo(e) {
  if (!(e > 0) || e >= Io.duration)
    return {
      lift: 0,
      stretch: 1,
    };
  let t = e / Io.duration;
  return {
    lift: Io.height * 4 * t * (1 - t),
    stretch: 1 + Io.stretch * Math.sin(Math.PI * t),
  };
}
var Ro = [
  {
    stop: "home",
    along: 0,
    out: -10,
    count: 4,
  },
  {
    stop: "about",
    along: -10,
    out: -14,
    count: 3,
  },
];
function zo(e, t, n) {
  let r = L.radius;
  let i = new N()
    .crossVectors(e, Math.abs(e.y) < 0.9 ? new N(0, 1, 0) : new N(1, 0, 0))
    .normalize();
  for (let a = 0; a < 24; a++) {
    let o = j(n, t, a) * Math.PI * 2;
    let s = (t === 0 && a === 0 ? 0 : 0.7 + 0.35 * t + a * 0.12) / r;
    let c = e
      .clone()
      .addScaledVector(i.clone().applyAxisAngle(e, o), s)
      .normalize();
    if (!(vn(c) || I(c) < 0.2 || pi(c) > 0.35)) return c;
  }
  return null;
}
var Bo = null;
function Vo() {
  if (Bo) return Bo;
  let e = [];
  let t = L.radius;
  return (
    Ro.forEach((n, r) => {
      let i = yr.find((e) => e.stop.id === n.stop);
      if (!i) return;
      let a = i.frame.position
        .clone()
        .addScaledVector(i.frame.right, i.side * n.out)
        .addScaledVector(i.frame.forward, n.along)
        .normalize();
      let o = [];
      for (let i = 0; i < n.count; i++) {
        let n = zo(a, i, r * 13 + 5);
        if (!n || o.some((e) => e.distanceTo(n) * t < 0.75)) continue;
        o.push(n);
        let [s, c] = Yn(n);
        let l = No(s, c, j(r, i, 9) * Math.PI * 2);
        let u = 0.9 + j(r, i, 4) * 0.25;
        e.push({
          dir: n,
          scale: u,
          matrix: jo(n, I(n) - 0.03, t, l, u),
        });
      }
    }),
    (Bo = e),
    e
  );
}
function Ho(e, t) {
  return (n, { normal: r }) =>
    r.y > 0.5 ? [e, "light"] : j(n, t, 1.7) < 0.22 ? [e, "dark"] : [e, "base"];
}
function Uo(e, t, n) {
  return E(new P(n, t, e, 5, 1, true), ["wood-dark", "base"], {
    at: [0, e / 2, 0],
  });
}
function Wo(e) {
  let t = ot(101 + e * 17);
  let n = e % 2 ? "moss" : "leaf";
  let r =
    e % 2
      ? [
          [[0, 1.5, 0], 0.72],
          [[0.42, 1.25, 0.12], 0.46],
          [[-0.3, 1.88, -0.1], 0.44],
        ]
      : [
          [[0, 1.42, 0], 0.66],
          [[-0.38, 1.22, 0.2], 0.48],
          [[0.22, 1.84, -0.14], 0.42],
        ];
  return O([
    Uo(1.15, 0.12, 0.07),
    ...r.map(([r, i], a) =>
      E(
        Re(new _e(i, 0), i * 0.28),
        Ho(a === 1 ? (n === "leaf" ? "moss" : "leaf") : n, a + e * 5),
        {
          at: r,
          rot: [t() * 3, t() * 3, t() * 3],
          scale: [1, 0.86, 1],
        },
      ),
    ),
  ]);
}
function Go(e) {
  let t = ot(201 + e * 23);
  let n =
    e % 2
      ? [
          {
            y: 0.55,
            rad: 0.62,
            h: 0.95,
          },
          {
            y: 1.12,
            rad: 0.48,
            h: 0.85,
          },
          {
            y: 1.62,
            rad: 0.32,
            h: 0.78,
          },
        ]
      : [
          {
            y: 0.5,
            rad: 0.56,
            h: 1.05,
          },
          {
            y: 1.1,
            rad: 0.42,
            h: 0.95,
          },
          {
            y: 1.65,
            rad: 0.27,
            h: 0.85,
          },
        ];
  let r = [Uo(0.45, 0.09, 0.06)];
  return (
    n.forEach((n, i) => {
      let a = new de(n.rad, n.h, 6, 1);
      let o = a.getAttribute("position");
      for (let t = 0; t < o.count; t++) {
        let n = +o.getX(t).toFixed(4);
        let r = +o.getZ(t).toFixed(4);
        o.getY(t) < 0 &&
          Math.hypot(n, r) > 0.01 &&
          o.setY(t, o.getY(t) - j(n, r, e * 3 + i) * 0.12);
      }
      r.push(
        E(
          a,
          (e, { normal: t }) =>
            t.y < -0.5
              ? ["pine", "dark"]
              : [i % 2 ? "leaf" : "pine", t.y > 0.55 ? "light" : "base"],
          {
            at: [0, n.y + n.h / 2, 0],
            rot: [0, t() * Math.PI, 0],
          },
        ),
      );
    }),
    O(r)
  );
}
function Ko() {
  return O([
    Uo(0.6, 0.08, 0.05),
    E(Re(new _e(0.4, 0), 0.1), Ho("leaf", 31), {
      at: [0, 1.45, 0],
      scale: [1, 2.3, 1],
      rot: [0, 0.4, 0],
    }),
  ]);
}
function qo(e) {
  let t = ot(301 + e * 11);
  let n = e % 2 ? "leaf" : "moss";
  return O([
    E(Re(new _e(0.38, 0), 0.1), Ho(n, 40 + e), {
      at: [0, 0.26, 0],
      rot: [t() * 3, t() * 3, t() * 3],
      scale: [1, 0.85, 1],
    }),
    E(Re(new _e(0.26, 0), 0.07), Ho(n === "moss" ? "leaf" : "moss", 44 + e), {
      at: [0.3, 0.2, 0.08],
      rot: [t() * 3, t() * 3, t() * 3],
    }),
  ]);
}
function Jo(e = false) {
  let t = ot(e ? 411 : 401);
  return O(
    Array.from(
      {
        length: 3,
      },
      (n, r) => {
        let i = (r / 3) * Math.PI * 2 + t();
        let a = 0.22 + t() * 0.14;
        let o = e
          ? [r % 2 ? "sand" : "meadow", r % 2 ? "dark" : "light"]
          : [r % 2 ? "moss" : "meadow", r === 2 ? "light" : "base"];
        return E(new de(0.04, a, 3, 1, true), o, {
          at: [Math.cos(i) * 0.05, a / 2, Math.sin(i) * 0.05],
          rot: [Math.sin(i) * 0.32, 0, -Math.cos(i) * 0.32],
        });
      },
    ),
  );
}
function Yo() {
  return O([
    ...[
      [[0, 0, 0], "petal"],
      [[0.09, 0, 0.06], "sunflower"],
      [[-0.07, 0, 0.08], "cream"],
    ].flatMap(([[e, , t], n], r) => {
      let i = 0.22 + r * 0.05;
      return [
        E(new de(0.012, i, 3, 1, true), ["moss", "base"], {
          at: [e, i / 2, t],
        }),
        E(new Te(0.05), [n, "light"], {
          at: [e, i + 0.02, t],
          scale: [1, 0.6, 1],
        }),
      ];
    }),
    E(new de(0.045, 0.12, 3, 1, true), ["moss", "light"], {
      at: [0.03, 0.05, -0.04],
      rot: [0.3, 0, -0.6],
    }),
  ]);
}
function Xo() {
  let e = ot(501);
  let t = [];
  for (let n = 0; n < 4; n++) {
    let r = (n / 4) * Math.PI * 2 + e() * 0.8;
    let i = 0.45 + e() * 0.28;
    let a = 0.12 + e() * 0.2;
    let o = 0.03 + (i / 2) * Math.sin(a);
    t.push(
      E(
        new de(0.03, i, 3, 1, true),
        [n % 2 ? "moss" : "meadow", n % 3 ? "base" : "light"],
        {
          at: [Math.cos(r) * o, (i / 2) * Math.cos(a), Math.sin(r) * o],
          rot: [Math.sin(r) * a, 0, -Math.cos(r) * a],
        },
      ),
    );
  }
  for (let n = 0; n < 2; n++) {
    let n = e() * Math.PI * 2;
    let r = 0.66 + e() * 0.14;
    let [i, a] = [Math.cos(n) * 0.04, Math.sin(n) * 0.04];
    t.push(
      E(new P(0.01, 0.013, r, 3, 1, true), ["moss", "base"], {
        at: [i, r / 2, a],
      }),
      E(new Te(0.035), ["wood-dark", "base"], {
        at: [i, r - 0.03, a],
        scale: [1, 2.2, 1],
      }),
    );
  }
  return O(t);
}
function Zo(e) {
  switch (e) {
    case "round0":
      return Wo(0);
    case "round1":
      return Wo(1);
    case "pine":
      return Go(0);
    case "poplar":
      return Ko();
    case "bush":
      return qo(0);
    case "grass":
      return Jo();
    case "beachGrass":
      return Jo(true);
    case "flowers":
      return Yo();
  }
}
var Qo = ["round0", "round1", "pine", "poplar"];
var $o = [...Qo, "bush", "grass", "beachGrass", "flowers"];
var es = [16 / 9, 4 / 3, 9 / 19.5];
var ts = {
  camera: 1.6,
  margin: 0.06,
};
var ns = new N();
var rs = new N();
function is(e, t, n, r) {
  let i = Math.min(r, Math.max(0, ns.copy(e).sub(t).dot(n)));
  return ns.copy(t).addScaledVector(n, i).distanceTo(e);
}
function as(e, t, n, r) {
  let i = t.clone().invert();
  let a = Math.tan((n.fov * Math.PI) / 360);
  let o = new N(1, 0, 0).applyQuaternion(t);
  let s = (t, r) => {
    r.copy(t).sub(e).applyQuaternion(i);
    let o = -r.z;
    return r.set(
      r.x / Math.max(o, 0.001) / (a * n.aspect),
      r.y / Math.max(o, 0.001) / a,
      o,
    );
  };
  let c = {
    x0: 1 / 0,
    x1: -1 / 0,
    y0: 1 / 0,
    y1: -1 / 0,
    far: 0,
  };
  let l = new N();
  for (let e of r)
    (s(e, l),
      (c.x0 = Math.min(c.x0, l.x)),
      (c.x1 = Math.max(c.x1, l.x)),
      (c.y0 = Math.min(c.y0, l.y)),
      (c.y1 = Math.max(c.y1, l.y)),
      (c.far = Math.max(c.far, l.z)));
  let u = ts.margin;
  let d = [new N(), new N(), new N(), new N()];
  return {
    blocks(t, n, r, i) {
      if (t.distanceTo(e) > c.far + i + 4) return false;
      if (is(e, t, n, r) < i + ts.camera) return true;
      let a = rs.copy(t).addScaledVector(n, r * 0.6);
      s(t, d[0]);
      s(rs.copy(t).addScaledVector(n, r), d[1]);
      s(
        a
          .copy(t)
          .addScaledVector(n, r * 0.6)
          .addScaledVector(o, i),
        d[2],
      );
      s(
        a
          .copy(t)
          .addScaledVector(n, r * 0.6)
          .addScaledVector(o, -i),
        d[3],
      );
      let l = Math.min(...d.map((e) => e.z));
      if (l <= 0.05 || l > c.far) return false;
      let f = Math.min(...d.map((e) => e.x));
      let p = Math.max(...d.map((e) => e.x));
      let m = Math.min(...d.map((e) => e.y));
      let h = Math.max(...d.map((e) => e.y));
      return p > c.x0 - u && f < c.x1 + u && h > c.y0 - u && m < c.y1 + u;
    },
  };
}
var os = null;
function ss() {
  if (os) return os;
  let e = {
    heightAt: I,
    radius: L.radius,
    obstacles: Ai(ki()),
  };
  return (
    (os = yr.flatMap((t) => {
      let n = Xt(t.stop.id);
      let r = $n(t, n).corners;
      return es.map((i) => {
        let a = {
          aspect: i,
          fov: fr(i),
        };
        let o = Ln(t, a, e, void 0, n);
        return as(o.position, o.quaternion, a, r);
      });
    })),
    os
  );
}
var V = {
  trackClear: 3.4,
  bushClear: 3.1,
  treeSlope: 0.55,
  pineSlope: 0.95,
  bushSlope: 0.7,
  smallSlope: 0.9,
  room: {
    tree: 0.5,
    bush: 0.36,
    grass: 0.12,
    flowers: 0.18,
  },
  treeRadius: 0.75,
  treeHeight: 2.5,
  swampWet: 0.1,
  beach: kn.shore + 0.04,
  verge: 0.35,
};
var cs = {
  meadow: {
    tree: 0.03,
    grove: 0.6,
    bush: 0.05,
    grass: 0.4,
    flowers: 0.14,
  },
  campus: {
    tree: 0.06,
    grove: 0,
    bush: 0.08,
    grass: 0.22,
    flowers: 0.26,
  },
  swamp: {
    tree: 0.06,
    grove: 0,
    bush: 0.05,
    grass: 0.32,
    flowers: 0,
  },
  rocky: {
    tree: 0.16,
    grove: 0.2,
    bush: 0.07,
    grass: 0.12,
    flowers: 0.02,
  },
  snowy: {
    tree: 0.26,
    grove: 0.25,
    bush: 0.04,
    grass: 0.1,
    flowers: 0,
  },
  sand: {
    tree: 0,
    grove: 0,
    bush: 0.03,
    grass: 0.22,
    flowers: 0,
  },
  range: {
    tree: 0.2,
    grove: 0.3,
    bush: 0.05,
    grass: 0.12,
    flowers: 0.02,
  },
};
var ls = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - 2 * r);
};
function us(e) {
  return ls(0.05, 0.5, 0.65 * sn(e) + 0.45 * On(e));
}
var ds = class {
  cells = new Map();
  key = (e, t = 0, n = 0, r = 0) =>
    `${Math.floor(e.x * 24) + t},${Math.floor(e.y * 24) + n},${Math.floor(e.z * 24) + r}`;
  fits(e, t) {
    for (let n = -1; n <= 1; n++)
      for (let r = -1; r <= 1; r++)
        for (let i = -1; i <= 1; i++)
          for (let a of this.cells.get(this.key(e, n, r, i)) ?? [])
            if (a.dir.distanceTo(e) * L.radius < a.room + t) return false;
    return true;
  }
  add(e, t) {
    let n = this.key(e);
    let r = this.cells.get(n) ?? [];
    r.push({
      dir: e,
      room: t,
    });
    this.cells.set(n, r);
  }
};
var fs = new M();
var ps = new N();
function ms(e, t, n, r) {
  let i = e.clone().normalize();
  return (
    fs.copy(hi(i, t)),
    new T().compose(
      i.clone().multiplyScalar(L.radius + I(i) - r),
      fs,
      ps.set(n, n, n),
    )
  );
}
function hs(e, t, n) {
  let r = dn.length;
  let i = -1;
  let a = 0.5;
  for (let n = 0; n < r; n++) {
    let o = e[t * r + n];
    o > a && ((a = o), (i = n));
  }
  return i >= 0 ? dn[i].id : n > 0.45 ? "range" : "meadow";
}
function gs(e, t, n) {
  let r = e.clone().multiplyScalar(L.radius + I(e));
  return n.some((n) => n.blocks(r, e, V.treeHeight * t, V.treeRadius * t));
}
function _s() {
  let { dirs: e, elevation: t, mountain: n, weights: r, cliff: i } = li();
  let a = L.radius;
  let o = new ds();
  for (let e of ki()) o.add(e.dir, e.size * 0.38);
  for (let e of Vo()) o.add(e.dir, 0.55);
  let s = ss();
  let c = [];
  let l = new N();
  let u = (e, t, n, r, i, a, s, l) => {
    vn(t) ||
      wn.trackDistance(t) < s ||
      !o.fits(t, r * n) ||
      pi(t) > l ||
      (o.add(t, r * n),
      c.push({
        kind: e,
        dir: t,
        scale: n,
        matrix: ms(t, j(i, 3.3, 1.9) * Math.PI * 2, n, a),
      }));
  };
  let d = (e, t, n) => {
    let [r, i] = Yn(l);
    return l
      .clone()
      .addScaledVector(r, ((j(e, t, 1.1) - 0.5) * 2 * n) / a)
      .addScaledVector(i, ((j(e, t, 2.7) - 0.5) * 2 * n) / a)
      .normalize();
  };
  let f = [];
  for (let a = 0; a < t.length; a++) {
    let o = t[a];
    if (o < 0.02 || i[a] > 0.5) continue;
    let s = hs(r, a, n[a]);
    (s === "swamp" && o < V.swampWet) ||
      o > (s === "snowy" ? kn.snow - 0.35 : kn.peakSnow - 0.35) ||
      (l.fromArray(e, a * 3),
      f.push({
        v: a,
        biome: s,
        beach: o < V.beach || s === "sand",
        grove: cs[s].grove > 0 ? us(l) : 0,
      }));
  }
  for (let { v: n, biome: r, beach: i, grove: a } of f) {
    let o = cs[r];
    if (!i)
      for (let i = 0; i < 2; i++) {
        if (
          j(n, 1.3 + i, 4.1) >=
          (i === 0 ? o.tree : 0) + o.grove * a * (i === 0 ? 1 : 0.6)
        )
          continue;
        l.fromArray(e, n * 3);
        let c = d(n, 1 + i * 10, 0.3);
        let f = j(n, 5.1 + i, 0.7);
        let p = r === "rocky" || r === "snowy" || r === "range" || t[n] > 1.4;
        let m = p
          ? "pine"
          : f < 0.22
            ? "poplar"
            : f < 0.62
              ? "round0"
              : "round1";
        let h = 0.62 + j(n, 6.2 + i, 2.4) * 0.32 + a * 0.12;
        gs(c, h, s) ||
          u(
            m,
            c,
            h,
            V.room.tree,
            n * 2 + i,
            0.08 + h * 0.06,
            V.trackClear,
            p ? V.pineSlope : V.treeSlope,
          );
      }
  }
  yr.forEach((e, t) => {
    gi(e.pad, e.frame.forward, a, V.verge, 0.8).forEach((e, n) => {
      if (I(e) < V.beach) return;
      let r = t * 97 + n;
      j(r, 2.2, 0.4) < 0.45
        ? u(
            "bush",
            e,
            0.7 + j(r, 3, 3) * 0.3,
            V.room.bush,
            r,
            0.05,
            V.bushClear,
            V.bushSlope,
          )
        : u(
            "flowers",
            e,
            0.9 + j(r, 4, 4) * 0.3,
            V.room.flowers,
            r,
            0.02,
            0,
            V.smallSlope,
          );
    });
  });
  for (let { v: t, biome: n, grove: r } of f) {
    if (j(t, 2.9, 8.3) >= cs[n].bush + 0.12 * r) continue;
    l.fromArray(e, t * 3);
    let i = 0.75 + j(t, 7.4, 1.2) * 0.45;
    u(
      "bush",
      d(t, 2, 0.24),
      i,
      V.room.bush,
      t + 0.5,
      0.05,
      V.bushClear,
      V.bushSlope,
    );
  }
  for (let { v: t, biome: n, beach: r } of f)
    r ||
      (l.fromArray(e, t * 3),
      j(t, 4.4, 9.9) >=
        cs[n].flowers * ls(-0.2, 0.4, sn(l.clone().multiplyScalar(1.7))) ||
        u(
          "flowers",
          d(t, 6, 0.24),
          0.85 + j(t, 1.6, 7.7) * 0.35,
          V.room.flowers,
          t * 5,
          0.02,
          0,
          V.smallSlope,
        ));
  for (let { v: t, biome: n, beach: r } of f)
    for (let i = 0; i < 2; i++) {
      if (j(t, 3.7 + i, 6.6) >= cs[n].grass * (r ? 0.7 : 1)) continue;
      l.fromArray(e, t * 3);
      let a = 0.8 + j(t, 9.3 + i, 5.5) * 0.5;
      u(
        r ? "beachGrass" : "grass",
        d(t, 3 + i, 0.26),
        a,
        V.room.grass,
        t * 3 + i,
        0.02,
        0,
        V.smallSlope,
      );
    }
  return c;
}
var vs = null;
function ys() {
  return ((vs ??= _s()), vs);
}
function bs(e = ys()) {
  let t = {};
  for (let n of e) (t[n.kind] ??= []).push(n.matrix);
  return t;
}
var xs = {
  count: 16,
  altitude: 6.2,
  altitudeSpread: 1.6,
  life: 46,
  lifeSpread: 30,
  fadeIn: 0.15,
  fadeOut: 0.15,
  speed: 0.32,
  step: 1.5,
  size: 1.1,
  sizeSpread: 0.8,
  cameraNear: 2.5,
  cameraFar: 6,
};
var Ss = {
  count: 4,
  altitude: 9.5,
  altitudeSpread: 1.8,
  speed: 0.012,
  speedSpread: 0.01,
  cameraHide: 2.5,
};
var Cs = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - 2 * r);
};
function ws() {
  return O(
    [
      [0, 0, 0, 0.75],
      [0.72, -0.1, 0.12, 0.55],
      [-0.68, -0.12, -0.05, 0.5],
      [0.2, 0.32, -0.2, 0.48],
      [-0.25, 0.05, 0.42, 0.42],
    ].map(([e, t, n, r], i) =>
      E(
        Re(new _e(r, 0), r * 0.18),
        (e, { normal: t }) => [
          "snow",
          t.y > 0.35 ? "light" : t.y < -0.35 ? "dark" : "base",
        ],
        {
          at: [e, t, n],
          rot: [i, i * 2, i * 3],
          scale: [1, 0.72, 1],
        },
      ),
    ),
  );
}
function Ts() {
  let e = Re(new de(0.62, 0.95, 6, 2), 0.12);
  let t = Go(1).scale(0.32, 0.32, 0.32).translate(0.12, 0.04, -0.05);
  return O([
    E(
      e,
      (e, { normal: t }) =>
        t.y > 0.8
          ? ["meadow", "base"]
          : t.y > 0
            ? ["soil", "base"]
            : ["stone", t.x > 0 ? "base" : "dark"],
      {
        at: [0, -0.47, 0],
        rot: [Math.PI, 0, 0],
      },
    ),
    E(Re(new _e(0.16, 0), 0.04), ["moss", "base"], {
      at: [-0.22, 0.06, 0.18],
    }),
    t,
  ]);
}
var Es = new N();
var Ds = new N();
function Os(e, t, n, r, i) {
  let a = xs.life + j(e, 1.7, 3.1) * xs.lifeSpread;
  let o = t + j(e, 5.3, 0.9) * a;
  let s = Math.floor(o / a);
  let c = o / a - s;
  let l = j(e, s, 2.2) * 2 - 1;
  let u = j(s, e, 7.7) * Math.PI * 2;
  let d = Math.sqrt(1 - l * l);
  Es.set(d * Math.cos(u), l, d * Math.sin(u));
  let f = L.radius + xs.altitude + j(e, s, 9.4) * xs.altitudeSpread;
  let p = i.position.copy(Es);
  let m = (xs.speed * r) / f;
  for (let e = c * a; e > 1e-9; e -= xs.step) {
    let t = Math.min(xs.step, e);
    Ds.copy(n).addScaledVector(p, -n.dot(p));
    p.addScaledVector(Ds, m * t).normalize();
  }
  return (
    p.multiplyScalar(f),
    (i.scale = xs.size + j(e, s, 4.4) * xs.sizeSpread),
    (i.fade = Cs(0, xs.fadeIn, c) * (1 - Cs(1 - xs.fadeOut, 1, c))),
    i
  );
}
function ks(e) {
  return Cs(xs.cameraNear, xs.cameraFar, e);
}
function As() {
  return Array.from(
    {
      length: Ss.count,
    },
    (e, t) => {
      let n = j(t, 3.3, 8.8) * 2 - 1;
      let r = j(t, 6.1, 1.4) * Math.PI * 2;
      let i = Math.sqrt(1 - n * n);
      let a = new N(i * Math.cos(r), n, i * Math.sin(r));
      let o = Math.abs(a.y) < 0.9 ? new N(0, 1, 0) : new N(1, 0, 0);
      return {
        axis: a,
        start: new N().crossVectors(a, o).normalize(),
        radius: L.radius + Ss.altitude + j(t, 2.9, 5.5) * Ss.altitudeSpread,
        speed: (Ss.speed + j(t, 7.2, 4.6) * Ss.speedSpread) * (t % 2 ? -1 : 1),
        phase: j(t, 0.6, 9.9) * Math.PI * 2,
      };
    },
  );
}
var js = new M();
var Ms = new N();
var Ns = new N(0, 1, 0);
var Ps = new N(1, 1, 1);
function Fs(e, t, n = new T()) {
  Ms.copy(e.start).applyAxisAngle(e.axis, e.phase + t * e.speed);
  let r = Math.sin(t * 0.5 + e.phase * 3) * 0.12;
  return (
    js.setFromUnitVectors(Ns, Ms),
    n.compose(Ms.clone().multiplyScalar(e.radius + r), js, Ps)
  );
}
var Is = [0.5, 2.3, 3.6, 5.2];
function Ls(e, t) {
  let n = [0, 0.5, 0.8, 1, 1.1];
  let r = [
    ["teal", "base"],
    ["teal", "base"],
    ["teal", "light"],
    ["teal", "light"],
  ];
  let i = t + e.waterLevel;
  let a = (r, a) => {
    let o = (a / 30) * Math.PI * 2;
    let s = n[r] * Qt(o);
    return Cn(e, Math.cos(o) * s, Math.sin(o) * s, t).multiplyScalar(i);
  };
  let o = [];
  let s = [];
  let c = e.centre;
  let l = (e, t, n, r) => {
    let i = t.clone().sub(e).cross(n.clone().sub(e));
    for (let r of i.dot(c) >= 0 ? [e, t, n] : [e, n, t]) o.push(r.x, r.y, r.z);
    s.push(r);
  };
  for (let e = 0; e < n.length - 1; e++)
    for (let t = 0; t < 30; t++) {
      let n = a(e, t);
      let i = a(e, t + 1);
      let o = a(e + 1, t);
      let s = a(e + 1, t + 1);
      e === 0 ? l(n, o, s, r[e]) : (l(n, o, s, r[e]), l(n, s, i, r[e]));
    }
  let u = new oe();
  return (
    u.setAttribute("position", new C(new Float32Array(o), 3)),
    u.computeVertexNormals(),
    pe(u, (e) => s[e]),
    u.computeBoundingSphere(),
    u
  );
}
function Rs(e, t, n) {
  return E(new ne(e, 9, t / 2, Math.PI * 2 - t), n, {
    rot: [-Math.PI / 2, 0, 0],
  });
}
function zs() {
  return O([
    E(new de(0.055, 0.05, 6, 1, true), ["petal", "light"], {
      at: [0, 0.03, 0],
      rot: [Math.PI, 0, 0],
    }),
    E(new de(0.035, 0.06, 5), ["petal", "base"], {
      at: [0, 0.035, 0],
    }),
    E(new de(0.014, 0.03, 4), ["sunflower", "base"], {
      at: [0, 0.07, 0],
    }),
  ]);
}
function Bs(e, t, n) {
  let r = t;
  let i = ot(311);
  let a = [];
  let o = new N();
  let s = (t, n) => Cn(e, t, n, r, o).clone();
  for (let t = 0; t < 20; t++) {
    let o = (t / 20) * Math.PI * 2 + (i() - 0.5) * 0.12;
    if (
      Is.some(
        (e) =>
          Math.abs(((o - e + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.12,
      )
    )
      continue;
    let c = Qt(o) * (1.02 + i() * 0.06);
    let l = s(Math.cos(o) * c, Math.sin(o) * c);
    let u = No(e.east, e.north, o + Math.PI / 2);
    let d = 0.24 + i() * 0.12;
    let f = new N(d, 0.28 + i() * 0.12, d * (0.65 + i() * 0.25));
    let p = Math.max(n(l), e.waterLevel + 0.01) - 0.02;
    a.push(
      Mo(bi("slab", t % 4, t % 3 ? "beige" : "outcrop"), jo(l, p, r, u, f)),
    );
  }
  [
    [0.12, -0.08, 0.82, 1.05, "chunk"],
    [-0.5, 0.32, 0.3, 0.75, "boulder"],
    [0.66, 0.44, 0.2, 0.7, "boulder"],
  ].forEach(([t, i, o, c, l], u) => {
    let d = s(t, i);
    let f = new N(o, o * c, o * 0.9);
    a.push(
      Mo(
        bi(l, u + 1, "beige"),
        jo(
          d,
          n(d) - 0.04,
          r,
          e.north.clone().applyAxisAngle(e.centre, u * 2.1),
          f,
        ),
      ),
    );
  });
  let c = zs();
  [
    [-0.75, -0.35],
    [-0.55, -0.68],
    [-0.15, -0.8],
    [0.62, -0.55],
    [0.78, -0.05],
    [-0.85, 0.2],
    [0.05, 0.72],
    [-0.25, 0.55],
  ].forEach(([t, n], o) => {
    let l = s(t, n);
    let u = No(e.east, e.north, i() * Math.PI * 2);
    let d = jo(l, e.waterLevel + 0.018, r, u);
    let f = 0.1 + i() * 0.08;
    a.push(
      Mo(Rs(f, 0.55, o % 3 == 0 ? ["moss", "light"] : ["leaf", "base"]), d),
    );
    (o === 1 || o === 4 || o === 6) && a.push(Mo(c, d));
  });
  c.dispose();
  [
    [1.55, -0.6, 0.3],
    [1.72, -0.25, 0.18],
    [-1.4, 1.1, 0.26],
  ].forEach(([t, i, o], c) => {
    let l = s(t, i);
    let u = new N(o, o * 0.8, o);
    a.push(
      Mo(
        bi("boulder", c + 2, "beige"),
        jo(l, n(l) - 0.05, r, e.east.clone().applyAxisAngle(e.centre, c), u),
      ),
    );
  });
  let l = Is.map((t, i) => {
    let a = Qt(t) * 0.98;
    let o = s(Math.cos(t) * a, Math.sin(t) * a);
    return jo(
      o,
      Math.max(n(o), e.waterLevel) - 0.03,
      r,
      No(e.east, e.north, i * 1.7),
      0.62 + (i % 2) * 0.14,
    );
  });
  return {
    body: O(a),
    water: Ls(e, r),
    reeds: l,
  };
}
var Vs = dn.find((e) => e.id === "swamp");
var H = {
  water: 0.07,
  weight: 0.45,
  lilies: 18,
  stumps: 5,
  reeds: 70,
  ducks: 5,
  fireflies: 50,
  fireflyHeight: [0.35, 1.5],
};
function Hs(e, t = 1) {
  let n = Vs.centre;
  let [r, i] = Yn(n);
  let a = e() * Math.PI * 2;
  let o = Math.sqrt(e()) * Vs.radius * t;
  return n
    .clone()
    .addScaledVector(r, Math.cos(a) * o)
    .addScaledVector(i, Math.sin(a) * o)
    .normalize();
}
var Us = (e) => I(e) < H.water - 0.02;
function Ws() {
  let { dirs: e, faces: t, elevation: n, weights: r } = li();
  let i = dn.length;
  let a = dn.indexOf(Vs);
  let o = L.radius + H.water;
  let s = [];
  let c = [];
  for (let l = 0; l < t.length; l += 3) {
    let [u, d, f] = [t[l], t[l + 1], t[l + 2]];
    if (
      !(Math.min(r[u * i + a], r[d * i + a], r[f * i + a]) < H.weight) &&
      !(Math.min(n[u], n[d], n[f]) >= H.water)
    ) {
      for (let t of [u, d, f])
        s.push(e[t * 3] * o, e[t * 3 + 1] * o, e[t * 3 + 2] * o);
      c.push(j(u, d, f) < 0.3 ? ["moss", "dark"] : ["teal", "dark"]);
    }
  }
  if (s.length === 0) return null;
  let l = new oe();
  return (
    l.setAttribute("position", new C(new Float32Array(s), 3)),
    l.computeVertexNormals(),
    pe(l, (e) => c[e]),
    l.computeBoundingSphere(),
    l
  );
}
function Gs(e) {
  return E(
    Re(new P(0.15, 0.21, 0.3, 6, 1), 0.04),
    (t, { normal: n }) =>
      n.y > 0.7
        ? ["wood", "light"]
        : ["wood-dark", j(e, t, 1) < 0.3 ? "dark" : "base"],
    {
      at: [0, 0.12, 0],
    },
  );
}
function Ks() {
  return O([
    E(
      Re(new P(0.13, 0.15, 1.2, 6, 1), 0.03),
      (e, { normal: t }) =>
        Math.abs(t.y) > 0.7 ? ["wood", "light"] : ["wood-dark", "base"],
      {
        at: [0, 0.08, 0],
        rot: [0, 0, Math.PI / 2],
      },
    ),
    E(new P(0.03, 0.05, 0.3, 4, 1, true), ["wood-dark", "dark"], {
      at: [0.2, 0.22, 0.04],
      rot: [0.4, 0, -0.5],
    }),
  ]);
}
function qs() {
  let e = L.radius;
  let t = ot(907);
  let n = [];
  let r = zs();
  let i = 0;
  for (let a = 0; a < 400 && i < H.lilies; a++) {
    let a = Hs(t, 0.95);
    if (!Us(a) || I(a) > H.water - 0.05 || vn(a)) continue;
    let [o, s] = Yn(a);
    let c = jo(a, H.water + 0.018, e, No(o, s, t() * Math.PI * 2));
    n.push(
      Mo(
        Rs(
          0.11 + t() * 0.09,
          0.55,
          i % 3 == 0 ? ["moss", "light"] : ["leaf", "base"],
        ),
        c,
      ),
    );
    i % 4 == 1 && n.push(Mo(r, c));
    i++;
  }
  r.dispose();
  let a = 0;
  for (let r = 0; r < 400 && a < H.stumps; r++) {
    let r = Hs(t, 0.9);
    let i = I(r);
    if (i < H.water - 0.04 || i > 0.25 || vn(r)) continue;
    let [o, s] = Yn(r);
    let c = 0.8 + t() * 0.5;
    let l = Gs(a);
    n.push(
      Mo(
        l,
        jo(
          r,
          Math.max(i, H.water) - 0.05,
          e,
          No(o, s, t() * 6),
          new N(c, c * (0.7 + t() * 0.6), c),
        ),
      ),
    );
    l.dispose();
    a++;
  }
  for (let r = 0; r < 400; r++) {
    let r = Hs(t, 0.85);
    let i = I(r);
    if (i < H.water - 0.03 || i > 0.2 || wn.trackDistance(r) < 4) continue;
    let [a, o] = Yn(r);
    let s = Ks();
    n.push(Mo(s, jo(r, Math.max(i, H.water) - 0.06, e, No(a, o, t() * 6))));
    s.dispose();
    break;
  }
  let o = O(n);
  return (o.computeBoundingSphere(), o);
}
function Js() {
  let e = L.radius;
  let t = ot(911);
  let n = [];
  let r = [];
  for (let i = 0; i < H.reeds * 40 && n.length < H.reeds; i++) {
    let i = Hs(t);
    let a = I(i);
    if (
      a < H.water - 0.12 ||
      a > H.water + 0.12 ||
      vn(i) ||
      r.some((t) => t.distanceTo(i) * e < 0.36)
    )
      continue;
    r.push(i);
    let [o, s] = Yn(i);
    n.push(
      jo(
        i,
        Math.max(a, H.water - 0.04) - 0.03,
        e,
        No(o, s, t() * 6),
        0.8 + t() * 0.45,
      ),
    );
  }
  return n;
}
function Ys(e, t, n, r) {
  for (let i = 0; i < 8; i++) {
    let a = Xs(e, t, n, r, (i / 8) * Math.PI * 2);
    if (!Us(a) || wn.trackDistance(a) < 1.4) return false;
  }
  return true;
}
function Xs(e, t, n, r, i, a = new N()) {
  let o = L.radius;
  return a
    .copy(e)
    .addScaledVector(t, (Math.cos(i) * r) / o)
    .addScaledVector(n, (Math.sin(i) * r) / o)
    .normalize();
}
function Zs() {
  let e = ot(919);
  let t = [];
  for (let n = 0; n < 3e3 && t.length < H.ducks; n++) {
    let n = Hs(e, 1);
    let [r, i] = Yn(n);
    let a = 0.22 + e() * 0.4;
    Ys(n, r, i, a) &&
      (t.some((e) => e.centre.distanceTo(n) * L.radius < e.radius + a + 0.15) ||
        t.push({
          centre: n,
          east: r,
          north: i,
          radius: a,
          speed: (0.18 + e() * 0.16) * (e() < 0.5 ? -1 : 1),
          phase: e() * Math.PI * 2,
        }));
  }
  return t;
}
var Qs = new N();
var $s = new N();
var ec = new N();
function tc(e, t, n = new T()) {
  let r = e.phase + t * e.speed;
  let i = Xs(e.centre, e.east, e.north, e.radius, r, Qs);
  let a = Xs(
    e.centre,
    e.east,
    e.north,
    e.radius,
    r + Math.sign(e.speed) * 0.05,
    ec,
  );
  $s.copy(a).sub(i);
  let o = Math.sin(t * 2.1 + e.phase * 3) * 0.008;
  return n.copy(jo(i, H.water - 0.035 + o, L.radius, $s));
}
function nc() {
  let e = L.radius;
  let t = ot(929);
  let n = [];
  for (let r = 0; r < H.fireflies * 20 && n.length < H.fireflies; r++) {
    let r = Hs(t, 1.05);
    if (wn.trackDistance(r) < 1.2) continue;
    let [i, a] = H.fireflyHeight;
    let o = Math.max(I(r), H.water);
    let [s, c] = Yn(r);
    n.push({
      home: r.clone().multiplyScalar(e + o + i + t() * (a - i)),
      east: s,
      north: c,
      size: [0.3 + t() * 0.5, 0.3 + t() * 0.5, 0.08 + t() * 0.12],
      freq: [0.2 + t() * 0.25, 0.17 + t() * 0.25, 0.4 + t() * 0.4],
      phase: t() * Math.PI * 2,
      blink: 0.25 + t() * 0.35,
    });
  }
  return n;
}
function rc(e, t, n) {
  let r = Qs.copy(e.home).normalize();
  n.copy(e.home)
    .addScaledVector(e.east, Math.sin(t * e.freq[0] + e.phase) * e.size[0])
    .addScaledVector(
      e.north,
      Math.sin(t * e.freq[1] + e.phase * 1.7) * e.size[1],
    )
    .addScaledVector(r, Math.sin(t * e.freq[2] + e.phase * 2.3) * e.size[2]);
  let i = 0.5 + 0.5 * Math.sin(t * e.blink * Math.PI * 2 + e.phase * 5);
  return i * i * i;
}
function ic(e, t, n = new T()) {
  return n.compose(e, ac, $s.set(t, t, t));
}
var ac = new M();
var oc = {
  spacing: 5,
  lateral: 0.95,
  deckLateral: 0.74,
  stationMargin: 2.2,
  bentSnap: 0.8,
  height: 0.86,
  deckHeight: 0.62,
  pool: 1.7,
};
function sc() {
  return E(new k(0.09, 0.12, 0.09), ["lantern", "light"]);
}
function cc() {
  return O([
    E(new P(0.075, 0.06, 0.03, 4, 1), ["iron", "base"], {
      at: [0, -0.075, 0],
      rot: [0, Math.PI / 4, 0],
    }),
    E(new de(0.1, 0.09, 4, 1), ["iron", "base"], {
      at: [0, 0.105, 0],
      rot: [0, Math.PI / 4, 0],
    }),
    E(new k(0.03, 0.04, 0.03), ["brass", "base"], {
      at: [0, 0.17, 0],
    }),
  ]);
}
function lc() {
  return O([
    E(new k(0.13, 0.08, 0.13), ["stone", "base"], {
      at: [0, 0.02, 0],
    }),
    E(new P(0.028, 0.038, oc.height - 0.07, 5, 1, true), ["iron", "base"], {
      at: [0, (oc.height - 0.07) / 2, 0],
    }),
    cc().translate(0, oc.height, 0),
  ]);
}
function uc() {
  let e = oc.deckLateral - vr.bent.topHalf + 0.04;
  return O([
    E(new k(e, 0.05, 0.07), ["wood-dark", "light"], {
      at: [-e / 2 + 0.04, 0.025, 0],
    }),
    E(new P(0.028, 0.034, oc.deckHeight - 0.07, 5, 1, true), ["iron", "base"], {
      at: [0, (oc.deckHeight - 0.07) / 2 + 0.03, 0],
    }),
    cc().translate(0, oc.deckHeight, 0),
  ]);
}
function dc(e) {
  return e.matrix
    .clone()
    .multiply(
      new T().makeTranslation(0, e.deck ? oc.deckHeight : oc.height, 0),
    );
}
var fc = new T();
var pc = new N();
var mc = new N();
function hc(e, t, n, r, i) {
  let a = e.position.clone().addScaledVector(e.right, t * n);
  let o = a.clone().normalize();
  return (
    r === null ? a.addScaledVector(e.up, i) : a.copy(o).multiplyScalar(r),
    pc
      .copy(e.right)
      .multiplyScalar(t)
      .addScaledVector(o, -e.right.dot(o) * t)
      .normalize(),
    mc.crossVectors(pc, o),
    fc.makeBasis(pc, o, mc).setPosition(a).clone()
  );
}
function gc(e, t, n, r) {
  let i = Cr(e, r);
  let a = Fn(e, i);
  let o = Math.max(1, Math.floor(e.length / oc.spacing));
  let s = e.length / o;
  let c = (t) =>
    n.some(
      (n) =>
        Math.abs(tn(e, t - n.s + e.length / 2) - e.length / 2) <
        n.platform.length / 2 + oc.stationMargin,
    );
  let l = (t, n) => {
    let r = Math.abs(tn(e, t - n));
    return Math.min(r, e.length - r);
  };
  let u = rn();
  let d = [];
  for (let n = 0; n < o; n++) {
    let o = n * s;
    let f = n % 2 ? 1 : -1;
    if (c(o)) continue;
    let p = en(e, i, o) >= vr.deckFrom;
    if (p) {
      let e = -1;
      let t = 1 / 0;
      for (let n of a) {
        let r = l(n, o);
        r < t && ([e, t] = [n, r]);
      }
      if (t > oc.bentSnap || c(e)) continue;
      o = e;
    }
    Dn(e, t, o, u);
    let m;
    if (p) m = hc(u, f, oc.deckLateral, null, 0);
    else {
      let t = r(
        u.position
          .clone()
          .addScaledVector(u.right, f * oc.lateral)
          .normalize(),
      );
      if (t < 0.02 || en(e, i, o) > 0.04) continue;
      m = hc(u, f, oc.lateral, e.radius + t - 0.02, 0);
    }
    let h = new N(0, p ? oc.deckHeight : oc.height, 0).applyMatrix4(m);
    d.push({
      s: o,
      side: f,
      deck: p,
      matrix: m,
      glass: h,
    });
  }
  return d;
}
var _c = null;
function vc() {
  if (_c) return _c;
  let e = Ka();
  let t = bs();
  let n = $o
    .filter((e) => (t[e]?.length ?? 0) > 0)
    .map((n) => ({
      kind: n,
      model: Zo(n),
      instances: _o(t[n], e),
    }));
  let r = Ws();
  let i = gc(En, nn, yr, I);
  let [a, o, s] = [lc(), uc(), sc()];
  let c = O(i.map((e) => (e.deck ? o : a).clone().applyMatrix4(e.matrix)));
  let l = O(i.map((e) => s.clone().applyMatrix4(dc(e))));
  return (
    [a, o, s].forEach((e) => e.dispose()),
    (_c = {
      plants: n,
      swamp: {
        water: r ? po(r, e) : null,
        body: po(qs(), e),
        reedModel: Xo(),
        reeds: _o(Js(), e),
        ducks: Zs(),
        fireflies: nc(),
      },
      lanterns: {
        spots: i,
        body: po(c, e),
        glass: po(l, e),
      },
      sheep: {
        model: Po(),
        spots: Vo(),
      },
      duck: Fo(),
      cloud: ws(),
      island: Ts(),
    }),
    _c
  );
}
function yc(e) {
  let t;
  return () => (t ??= e());
}
var bc = yc(() => po(ui(), Ka()));
var xc = yc(() => po(di(), Ka()));
var Sc = yc(() => po(ji(ki()), Ka()));
var Cc = yc(() => {
  let e = Tn(En, nn, I);
  return po(e, Ka(), 2, (t) => +!lt(e, t).startsWith("wood"));
});
var wc = [
  ["ground", li],
  ["planet", bc],
  ["sea", xc],
  ["rocks", Sc],
  ["track", Cc],
  ["scenery", vc],
];
var Tc = null;
function Ec() {
  return (
    (Tc ??= (async () => {
      for (let [e, t] of wc) (await Kt(), t(), Tt(e));
    })()),
    Tc
  );
}
function Dc() {
  return jsxRuntime.jsx(wo, {
    chunked: bc(),
    material: w,
    castShadow: true,
    receiveShadow: true,
    ground: true,
  });
}
function Oc() {
  return jsxRuntime.jsx(wo, {
    chunked: xc(),
    material: ge,
    receiveShadow: true,
    ground: true,
    renderOrder: 1,
  });
}
var kc = 0.8;
function Ac() {
  let e = L.radius * Ii;
  let t = React.useMemo(() => {
    let t = L.radius + 0.3;
    let n = Math.sqrt(1 - (t / e) ** 2);
    return new ze({
      side: 1,
      transparent: true,
      depthWrite: false,
      blending: 2,
      uniforms: {
        uSun: {
          value: new S(Ut.lantern),
        },
        uDusk: {
          value: new S(Ut["dusk-magenta"]),
        },
        uSunDir: Mi.uSunDir,
        uInner: {
          value: n,
        },
        uIntensity: {
          value: kc,
        },
      },
      vertexShader:
        "\n        varying vec3 vWorld;\n        varying vec3 vNormalW;\n        void main() {\n          vec4 w = modelMatrix * vec4( position, 1.0 );\n          vWorld = w.xyz;\n          vNormalW = normalize( mat3( modelMatrix ) * normal );\n          gl_Position = projectionMatrix * viewMatrix * w;\n        }",
      fragmentShader:
        "\n        uniform vec3 uSun, uDusk, uSunDir;\n        uniform float uInner, uIntensity;\n        varying vec3 vWorld;\n        varying vec3 vNormalW;\n        void main() {\n          vec3 n = normalize( vNormalW );\n          vec3 toCam = normalize( cameraPosition - vWorld );\n          float facing = -dot( n, toCam ); // 0 at the shell's edge \u2192 uInner at the planet's edge\n          float rim = pow( clamp( facing / uInner, 0.0, 1.0 ), 1.6 );\n\n          vec3 toPlanet = normalize( -cameraPosition );\n          vec3 side = n - toPlanet * dot( n, toPlanet );\n          vec3 sunSide = uSunDir - toPlanet * dot( uSunDir, toPlanet );\n          float s = dot( normalize( side + 1e-5 ), normalize( sunSide + 1e-5 ) );\n          vec3 col = mix( uDusk, uSun, smoothstep( -0.45, 0.65, s ) );\n\n          gl_FragColor = vec4( col * rim * uIntensity, 1.0 );\n          #include <colorspace_fragment>\n        }",
    });
  }, [e]);
  return (
    React.useEffect(() => () => t.dispose(), [t]),
    jsxRuntime.jsx("mesh", {
      material: t,
      scale: e,
      renderOrder: 2,
      children: jsxRuntime.jsx("sphereGeometry", {
        args: [1, 64, 32],
      }),
    })
  );
}
function jc(e) {
  React.useEffect(
    () => () => {
      for (let t of e) t?.dispose();
    },
    [],
  );
}
function Mc(e, t) {
  e && (e.gain = t);
}
function Nc(e, t, n) {
  let r = React.useMemo(
    () =>
      n.map((e) => ({
        entry: {
          point: new Ne(0, 0, 0, e.radius),
          level: 0,
          pinned: false,
        },
        gain: 1,
      })),
    [],
  );
  return (
    React.useLayoutEffect(() => {
      let i = t.current;
      if (!i) return;
      i.updateWorldMatrix(true, false);
      let a = new N();
      let o = r.map((t, r) => {
        i.localToWorld(a.set(...n[r].at));
        t.entry.point.set(a.x, a.y, a.z, n[r].radius);
        t.entry.level = e.pose.lights * t.gain;
        e.glows.add(t);
        let o = se(t.entry);
        return () => {
          e.glows.delete(t);
          o();
        };
      });
      return () => o.forEach((e) => e());
    }, [e, r]),
    r
  );
}
var Pc = 0.12;
function Fc() {
  let e = ["roof", "base"];
  let t = ["cream", "light"];
  let n = ["iron", "dark"];
  let r = [Math.PI / 2, 0, 0];
  return {
    body: O([
      E(new P(0.055, 0.03, 0.42, 6), e, {
        at: [0, Pc, 0],
        rot: r,
      }),
      E(new P(0.04, 0.056, 0.07, 6), ["iron", "base"], {
        at: [0, Pc, 0.245],
        rot: r,
      }),
      E(new k(0.62, 0.018, 0.12), t, {
        at: [0, 0.08499999999999999, 0.06],
      }),
      E(new k(0.66, 0.018, 0.12), t, {
        at: [0, 0.24, 0.07],
      }),
      ...[-1, 1].map((e) =>
        me(new N(e * 0.22, 0.09, 0.06), new N(e * 0.22, 0.235, 0.07), 0.016, [
          "wood-dark",
          "base",
        ]),
      ),
      E(new k(0.07, 0.02, 0.08), ["sky-indigo", "dark"], {
        at: [0, 0.16999999999999998, -0.04],
      }),
      E(new k(0.24, 0.014, 0.07), t, {
        at: [0, 0.13, -0.19],
      }),
      E(new k(0.014, 0.11, 0.08), ["roof", "dark"], {
        at: [0, 0.19, -0.19],
      }),
      ...[-1, 1].map((e) =>
        E(new P(0.035, 0.035, 0.02, 6), n, {
          at: [e * 0.08, 0.035, 0.1],
          rot: [0, 0, Math.PI / 2],
        }),
      ),
      ...[-1, 1].map((e) =>
        me(new N(e * 0.075, 0.035, 0.1), new N(e * 0.03, 0.09, 0.08), 0.014, n),
      ),
    ]),
    prop: O([
      E(new k(0.022, 0.26, 0.012), ["wood-dark", "base"]),
      E(new Te(0.022), ["iron", "light"], {
        at: [0, 0, 0.01],
      }),
    ]),
    propAt: [0, Pc, 0.29],
    light: E(new Te(0.02), ["lantern", "light"], {
      at: [0, 0.25, -0.23],
    }),
  };
}
var Ic = {
  altitude: 6,
  roll: 0.35,
  climb: 2.4,
  ramp: 2.5,
  loop: 7.2,
  end: 9,
  away: 30,
  grow: 1.4,
  vanish: 0.5,
};
var Lc = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - 2 * t);
};
function Rc(e) {
  let t = (Math.PI * 2) / (Ic.loop - Ic.ramp / 2);
  return e < Ic.ramp ? (t * e * e) / (2 * Ic.ramp) : t * (e - Ic.ramp / 2);
}
function zc(e, t) {
  let n =
    (L.radius + Ic.altitude - t.radius) *
    Lc((e - Ic.roll) / (Ic.climb - Ic.roll));
  let r = e > Ic.loop ? Ic.away * ((e - Ic.loop) / (Ic.end - Ic.loop)) ** 2 : 0;
  return t.radius + n + r;
}
function Bc(e, t, n) {
  let r = Rc(e);
  return n
    .copy(t.up)
    .multiplyScalar(Math.cos(r))
    .addScaledVector(t.forward, Math.sin(r))
    .multiplyScalar(zc(e, t));
}
var Vc = new N();
function Hc(e, t, n) {
  let r = n ?? {
    position: new N(),
    forward: new N(),
    scale: 1,
    done: false,
  };
  let i = Math.min(Math.max(e, 0), Ic.end);
  Bc(i, t, r.position);
  Bc(i + 0.02, t, Vc);
  r.forward.subVectors(Vc, r.position);
  r.forward.lengthSq() < 1e-12 && r.forward.copy(t.forward);
  r.forward.normalize();
  let a = 1 - Lc((e - (Ic.end - Ic.vanish)) / Ic.vanish);
  return (
    (r.scale = (1 + (Ic.grow - 1) * Lc(e / Ic.climb)) * a),
    (r.done = e >= Ic.end),
    r
  );
}
var Uc = 0.06;
var Wc = {
  x0: -0.22,
  x1: 1.18,
  z0: -0.86,
  z1: 0.04,
  wall: 0.9,
  roof: 0.48,
};
var Gc = (Wc.x0 + Wc.x1) / 2;
var Kc = Uc + Wc.wall;
var qc = {
  x: Gc,
  w: 0.3,
  h: 0.52,
};
var Jc = {
  at: [Gc, 0, 0.56],
  half: 0.3,
  pillar: 0.5,
  tube: 0.05,
};
var Yc = {
  at: [-0.8, 0, -0.28],
  w: 0.84,
  d: 0.96,
  top: 0.13,
};
var Xc = [Yc.at[0], Yc.top, Yc.at[2] + 0.28];
var Zc = [0, 0, -1];
function Qc() {
  let e = Wc.x1 - Wc.x0;
  let t = Wc.z1 - Wc.z0;
  let n = (Wc.z0 + Wc.z1) / 2;
  let r = Wc.z1;
  let i = ["stone", "light"];
  return {
    body: [
      E(new k(e + 0.12, Uc, t + 0.12), ["stone", "base"], {
        at: [Gc, Uc / 2, n],
      }),
      E(
        new k(e, Wc.wall, t),
        (e, { centroid: t }) => ["cream", t.y < 0.18 ? "base" : "light"],
        {
          at: [Gc, Uc + Wc.wall / 2, n],
        },
      ),
      E(
        st(e + 0.16, t + 0.18, Wc.roof),
        (e, { normal: t }) =>
          Math.abs(t.x) > 0.7 ? ["cream", "base"] : ["roof", "base"],
        {
          at: [Gc, Kc, n],
        },
      ),
      E(new k(e + 0.2, 0.05, 0.05), ["roof", "dark"], {
        at: [Gc, Kc + Wc.roof + 0.01, n],
      }),
      E(new k(0.16, 0.36, 0.16), ["stone", "base"], {
        at: [Wc.x1 - 0.28, Kc + Wc.roof - 0.02, n - 0.16],
      }),
      E(new k(0.2, 0.04, 0.2), ["stone", "dark"], {
        at: [Wc.x1 - 0.28, Kc + Wc.roof + 0.17, n - 0.16],
      }),
      E(new k(qc.w, qc.h, 0.03), ["teal", "dark"], {
        at: [qc.x, Uc + qc.h / 2, r + 0.01],
      }),
      E(new k(qc.w + 0.1, 0.05, 0.06), i, {
        at: [qc.x, Uc + qc.h + 0.02, r + 0.02],
      }),
      E(new k(qc.w + 0.16, 0.04, 0.16), ["stone", "base"], {
        at: [qc.x, 0.08, r + 0.08],
      }),
      ...[-1, 1].map((e) =>
        E(new k(0.19, 0.022, 0.012), ["roof", "base"], {
          at: [qc.x + e * 0.08, 0.8049999999999999, r + 0.035],
          rot: [0, 0, e * 0.6],
        }),
      ),
      ...[-1, 1].flatMap((e) => [
        E(new k(0.3, 0.04, 0.07), i, {
          at: [qc.x + e * 0.46, 0.35, r + 0.03],
        }),
        E(new k(0.3, 0.04, 0.05), i, {
          at: [qc.x + e * 0.46, 0.6599999999999999, r + 0.02],
        }),
        E(new k(0.025, 0.28, 0.04), ["wood-dark", "base"], {
          at: [qc.x + e * 0.46, 0.505, r + 0.025],
        }),
      ]),
      E(new P(0.07, 0.075, 0.3, 7), ["roof", "base"], {
        at: [Wc.x0 + 0.06, 0.15, 0.42],
      }),
      E(new _e(0.075, 0), ["roof", "dark"], {
        at: [Wc.x0 + 0.06, 0.3, 0.42],
        scale: [1, 0.55, 1],
      }),
      E(new k(0.08, 0.015, 0.02), ["iron", "dark"], {
        at: [Wc.x0 + 0.06, 0.24, 0.49],
      }),
      ...[0.12, 0.3].map((e, t) =>
        E(new k(0.2 - t * 0.02, 0.025, 0.12), ["stone", "base"], {
          at: [qc.x + (t ? 0.02 : -0.02), 0.012, r + e],
        }),
      ),
    ],
    window: [
      E(new k(0.34, 0.21, 0.025), ["cream", "light"], {
        at: [qc.x, 0.78, r + 0.02],
      }),
      ...[-1, 1].map((e) =>
        E(new k(0.26, 0.28, 0.02), ["lantern", "light"], {
          at: [qc.x + e * 0.46, 0.505, r + 0.008],
        }),
      ),
    ],
  };
}
function $c() {
  let [e, , t] = Jc.at;
  let n = ["stone", "light"];
  let r = Jc.pillar;
  return {
    body: [
      ...[-1, 1].flatMap((r) => [
        E(new k(0.14, 0.06, 0.14), ["stone", "base"], {
          at: [e + r * Jc.half, 0.03, t],
        }),
        E(new k(0.1, Jc.pillar, 0.1), n, {
          at: [e + r * Jc.half, Jc.pillar / 2, t],
        }),
      ]),
      E(new Ae(Jc.half, Jc.tube, 4, 9, Math.PI), n, {
        at: [e, r, t],
      }),
      E(new k(0.08, 0.1, 0.12), ["stone", "base"], {
        at: [e, r + Jc.half + 0.02, t],
      }),
    ],
    glow: [
      E(new Ae(Jc.half - 0.06, 0.018, 3, 9, Math.PI), ["teal", "light"], {
        at: [e, r, t],
      }),
      ...[-1, 1].map((n) =>
        E(new k(0.02, Jc.pillar - 0.06, 0.04), ["teal", "light"], {
          at: [e + n * (Jc.half - 0.06), (Jc.pillar + 0.06) / 2, t],
        }),
      ),
    ],
  };
}
function el() {
  let [e, , t] = Yc.at;
  let n = 0.04;
  return {
    body: [
      E(
        new k(Yc.w, n, Yc.d),
        (e, { normal: t }) =>
          t.y > 0.7 ? ["wood", "light"] : ["wood", "dark"],
        {
          at: [e, Yc.top - n / 2, t],
        },
      ),
      ...[-1, 1].flatMap((r) =>
        [-1, 1].map((i) =>
          E(new k(0.07, Yc.top - n, 0.07), ["wood-dark", "base"], {
            at: [
              e + (r * (Yc.w - 0.1)) / 2,
              (Yc.top - n) / 2,
              t + (i * (Yc.d - 0.1)) / 2,
            ],
          }),
        ),
      ),
      E(new k(0.05, 0.004, Yc.d - 0.16), ["cream", "light"], {
        at: [e, Yc.top + 0.002, t],
      }),
    ],
    glow: [-1, 1].map((n) =>
      E(new k(0.05, 0.05, 0.05), ["lantern", "light"], {
        at: [e + (n * (Yc.w - 0.08)) / 2, Yc.top + 0.025, t - Yc.d / 2 + 0.06],
      }),
    ),
  };
}
function tl() {
  let e = Qc();
  let t = $c();
  let n = el();
  return {
    body: O([...e.body, ...t.body, ...n.body]),
    window: O(e.window),
    glow: O([...t.glow, ...n.glow]),
    lamps: [
      {
        at: [Jc.at[0], 0.5, Jc.at[2] + 0.3],
        radius: 1.3,
      },
      {
        at: [Yc.at[0], 0.3, Yc.at[2]],
        radius: 0.9,
      },
    ],
  };
}
var nl = {
  parked: 1,
};
var rl = 0.05;
var il = 0.6;
var al = 40;
function ol() {
  let e = yr.flatMap((e) => e.buildings).find((e) => e.kind === "postOffice");
  if (!e) return null;
  let t = new N(Xc[0], Xc[1] - rl, Xc[2])
    .applyQuaternion(e.quaternion)
    .add(e.position);
  let n = t.clone().normalize();
  let r = new N(...Zc).applyQuaternion(e.quaternion);
  return {
    up: n,
    forward: r.addScaledVector(n, -r.dot(n)).normalize(),
    radius: t.length(),
  };
}
function sl({ animate: e }) {
  let t = React.useRef(null);
  let n = React.useRef(null);
  let r = Pn("contact");
  let i = React.useMemo(() => Fc(), []);
  jc([i.body, i.prop, i.light]);
  let a = React.useMemo(() => ol(), []);
  let o = useJourney((e) => e.mailFlights);
  let s = React.useRef(o);
  let c = React.useRef(null);
  let l = React.useMemo(
    () => ({
      pose: {
        position: new N(),
        forward: new N(),
        scale: 1,
        done: false,
      },
      m: new T(),
      x: new N(),
      y: new N(),
      s: new N(),
    }),
    [],
  );
  return (
    React.useEffect(() => {
      o !== s.current &&
        ((s.current = o),
        e &&
          a &&
          !c.current &&
          ((c.current = {
            t: 0,
          }),
          (nl.parked = 0)));
    }, [o, e, a]),
    A((e, r) => {
      let i = t.current;
      if (!i) return;
      let o = Math.min(r, 0.1);
      let s = c.current;
      if (!s || !a) {
        i.visible = false;
        nl.parked < 1 && (nl.parked = Math.min(1, nl.parked + o / il));
        return;
      }
      s.t += o;
      let { pose: u, m: d, x: f, y: p, s: m } = l;
      Hc(s.t, a, u);
      u.done
        ? ((c.current = null), (i.visible = false))
        : (p.copy(u.position).normalize(),
          p.addScaledVector(u.forward, -p.dot(u.forward)).normalize(),
          f.crossVectors(p, u.forward),
          d
            .makeBasis(f, p, u.forward)
            .scale(m.setScalar(u.scale))
            .setPosition(u.position),
          i.matrix.copy(d),
          (i.matrixWorldNeedsUpdate = true),
          (i.visible = true),
          n.current && (n.current.rotation.z += al * o));
    }),
    jsxRuntime.jsxs("group", {
      ref: t,
      matrixAutoUpdate: false,
      visible: false,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: i.body,
          material: r.body,
        }),
        jsxRuntime.jsx("mesh", {
          ref: n,
          geometry: i.prop,
          material: r.body,
          position: i.propAt,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: i.light,
          material: r.glow,
        }),
      ],
    })
  );
}
function cl({ geometry: e, material: t, matrices: n, castShadow: r = false }) {
  let i = React.useRef(null);
  return (
    React.useLayoutEffect(() => {
      let e = i.current;
      e &&
        (n.forEach((t, n) => e.setMatrixAt(n, t)),
        (e.instanceMatrix.needsUpdate = true),
        e.computeBoundingSphere());
    }, [n]),
    jsxRuntime.jsx("instancedMesh", {
      ref: i,
      args: [e, t, n.length],
      castShadow: r,
      receiveShadow: true,
    })
  );
}
var ll = 2;
var ul = {
  period: 3.2,
  rise: 0.75,
  drift: 0.35,
  size: 0.2,
  grow: 0.12,
  above: 0.3,
};
var dl = [0.3, 0.75];
function fl({ animate: e }) {
  let t = React.useRef(null);
  let n = React.useMemo(() => yr.flatMap((e) => e.buildings), []);
  let r = n.length * ll;
  let i = React.useMemo(() => {
    let e = u();
    return (e.setAttribute("instanceFade", new xe(new Float32Array(r), 1)), e);
  }, [r]);
  jc([i]);
  let a = React.useRef(0);
  let o = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      s: new N(),
      x: new N(),
      z: new N(),
      right: new N(),
      toEye: new N(),
    }),
    [],
  );
  return (
    A(({ camera: r }, s) => {
      let c = t.current;
      if (!c) return;
      e && (a.current += Math.min(s, 0.1));
      let l = i.getAttribute("instanceFade");
      let { m: u, q: d, p: f, s: p, x: m, z: h, right: g, toEye: _ } = o;
      let v = false;
      n.forEach((t, n) => {
        let i = 1 - lr(t.stopId).pose.colour;
        let o = Wn[t.kind][1];
        let s = m.set(1, 0, 0).applyQuaternion(t.quaternion);
        for (let m = 0; m < ll; m++) {
          let y = n * ll + m;
          if (i < 0.02) {
            c.setMatrixAt(y, u.makeScale(0, 0, 0));
            l.setX(y, 0);
            continue;
          }
          v = true;
          let b = e ? (a.current / ul.period + m / ll + n * 0.37) % 1 : dl[m];
          f.copy(t.position)
            .addScaledVector(t.up, o + ul.above + ul.rise * b)
            .addScaledVector(s, 0.25 + ul.drift * b);
          _.copy(r.position).sub(f);
          h.copy(_).addScaledVector(t.up, -_.dot(t.up)).normalize();
          g.crossVectors(t.up, h);
          d.setFromRotationMatrix(u.makeBasis(g, t.up, h));
          let ee = (ul.size + ul.grow * b) * (m === 0 ? 1 : 0.72);
          c.setMatrixAt(y, u.compose(f, d, p.setScalar(ee)));
          l.setX(
            y,
            i * Math.sin(Math.PI * Math.min(1, b * 1.15)) ** 0.6 * 0.95,
          );
        }
      });
      c.visible = v;
      c.instanceMatrix.needsUpdate = true;
      l.needsUpdate = true;
    }),
    jsxRuntime.jsx("instancedMesh", {
      ref: t,
      args: [i, be, r],
      frustumCulled: false,
      renderOrder: 2,
      visible: false,
    })
  );
}
function pl(e, t, n, r, i) {
  for (let a = 0; a < i.length; a++) {
    let a = i.find(
      (i) =>
        Math.abs(e - i.x) < (n + i.w) / 2 + 3 &&
        Math.abs(t - i.y) < (r + i.h) / 2 + 3,
    );
    if (!a) break;
    t = a.y - (r + a.h) / 2 - 3;
  }
  return t;
}
function ml(e) {
  if (e.length === 0) return null;
  let t = {
    x0: 1 / 0,
    y0: 1 / 0,
    x1: -1 / 0,
    y1: -1 / 0,
  };
  for (let n of e)
    ((t.x0 = Math.min(t.x0, n.x)),
      (t.y0 = Math.min(t.y0, n.y)),
      (t.x1 = Math.max(t.x1, n.x)),
      (t.y1 = Math.max(t.y1, n.y)));
  return t;
}
function hl(e, t, n, r, i) {
  return i
    ? e + n / 2 > i.x0 &&
        e - n / 2 < i.x1 &&
        t + r / 2 > i.y0 &&
        t - r / 2 < i.y1
    : false;
}
var gl = L.radius + 0.3;
var _l = 6;
var vl = (e, t, n) => (t > n ? (t + n) / 2 : Math.min(n, Math.max(t, e)));
var yl = [];
var bl = {
  stop: null,
  box: null,
};
var xl = new Map(
  yr.map((e) => [
    e.stop.id,
    e.buildings.flatMap((e) => {
      let [t, n, r] = Wn[e.kind];
      return [-1, 1].flatMap((i) =>
        [0, 1].flatMap((a) =>
          [-1, 1].map((o) =>
            new N((i * t) / 2, a * n, (o * r) / 2)
              .applyQuaternion(e.quaternion)
              .add(e.position),
          ),
        ),
      );
    }),
  ]),
);
function Sl() {
  let e = React.useMemo(() => new N(), []);
  return (
    A(({ camera: t, size: n }) => {
      yl.length = 0;
      let r = useJourney.getState();
      bl.stop =
        r.screen === "journey" && r.destination === null ? r.currentStop : null;
      let i = [];
      for (let r of bl.stop ? (xl.get(bl.stop) ?? []) : [])
        (e.copy(r).project(t),
          e.z < 1 &&
            i.push({
              x: ((e.x + 1) / 2) * n.width,
              y: ((1 - e.y) / 2) * n.height,
            }));
      bl.box = ml(i);
    }, -0.5),
    null
  );
}
var Cl = {
  padding: "4px 11px",
  borderRadius: "999px",
  background: "color-mix(in srgb, var(--sky-indigo) 70%, transparent)",
  color: "var(--cream-light)",
  border: "1.5px solid transparent",
  boxShadow:
    "inset 0 0 0 1px color-mix(in srgb, var(--snow-light) 18%, transparent), 0 4px 12px rgb(var(--sky-indigo-dark-rgb) / 0.35)",
  font: "500 12px/1.2 var(--font-ui)",
  whiteSpace: "nowrap",
  userSelect: "none",
  transition: "transform 160ms cubic-bezier(.34,1.56,.64,1)",
};
function wl({ text: e, stop: t, base: n, up: r, height: i, hovered: a }) {
  let o = s((e) => e.gl);
  let c = React.useRef(null);
  let l = React.useRef(null);
  let u = React.useRef("");
  let d = React.useRef({
    w: 0,
    h: 0,
  });
  let f = React.useMemo(() => n.clone().addScaledVector(r, i), [n, r, i]);
  let p = React.useMemo(() => new N(), []);
  return (
    React.useLayoutEffect(() => {
      let t = o.domElement.parentElement;
      if (!t) return;
      let n = document.createElement("div");
      Object.assign(n.style, {
        position: "absolute",
        top: "0",
        left: "0",
        pointerEvents: "none",
        visibility: "hidden",
      });
      let r = document.createElement("div");
      Object.assign(r.style, Cl);
      r.textContent = e;
      n.appendChild(r);
      t.appendChild(n);
      c.current = n;
      l.current = r;
      u.current = "";
      let i = () => {
        d.current = {
          w: n.offsetWidth,
          h: n.offsetHeight,
        };
        u.current = "";
      };
      return (
        i(),
        document.fonts?.ready.then(() => {
          c.current === n && i();
        }),
        () => {
          n.remove();
          c.current = null;
          l.current = null;
        }
      );
    }, [o, e]),
    React.useEffect(() => {
      let e = l.current;
      e &&
        ((e.style.borderColor = a ? Ut.brass : "transparent"),
        (e.style.transform = `scale(${a ? 1.12 : 1})`));
    }, [a, e]),
    A(({ camera: e, size: n }) => {
      let r = c.current;
      if (!r) return;
      p.copy(f).project(e);
      let i =
        p.z < 1 &&
        Math.abs(p.x) <= 1 &&
        Math.abs(p.y) <= 1 &&
        Zt(e.position, f, gl);
      let a = d.current.w / 2 + _l;
      let o = d.current.h / 2 + _l;
      let s = vl(((p.x + 1) / 2) * n.width, a, n.width - a);
      let l = vl(((1 - p.y) / 2) * n.height, o, n.height - o);
      if (
        (i &&
          bl.stop !== null &&
          t !== bl.stop &&
          (i = !hl(s, l, d.current.w, d.current.h, bl.box)),
        i)
      ) {
        let { w: e, h: t } = d.current;
        l = pl(s, l, e, t, yl);
        yl.push({
          x: s,
          y: l,
          w: e,
          h: t,
        });
      }
      let m = Math.max(0, 20 - Math.round(e.position.distanceTo(f) / 4));
      let h = i ? `${s.toFixed(1)}|${l.toFixed(1)}|${m}` : "hidden";
      h !== u.current &&
        ((u.current = h),
        (r.style.visibility = i ? "visible" : "hidden"),
        i &&
          ((r.style.transform = `translate3d(${s.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -50%)`),
          (r.style.zIndex = String(m))));
    }),
    null
  );
}
var Tl = 0.1;
var El = {
  x0: -1.25,
  x1: 1.25,
  z0: -0.15,
  z1: 0.65,
  top: 1.42,
};
var Dl = {
  x0: -1.25,
  x1: -0.45,
  z0: -0.98,
  z1: -0.15,
  top: 1.42,
};
var Ol = {
  x0: -0.34,
  x1: 0.34,
  z0: -0.15,
  z1: 0.78,
  top: 2.02,
};
var kl = {
  x0: 0.62,
  x1: 0.98,
  z0: -0.05,
  z1: 0.25,
  top: 1.72,
};
var Al = 0.74;
var jl = [0.44, 1.06];
var Ml = {
  w: 0.2,
  h: 0.3,
};
var Nl = {
  at: [0, 1.72, Ol.z1 + 0.04],
  radius: 0.2,
};
var Pl = {
  hour: [0.034, 0.12],
  minute: [0.024, 0.17],
  depth: 0.012,
};
var Fl = ["roof", "base"];
var Il = ["roof", "dark"];
var Ll = ["cream", "light"];
function Rl({ x0: e, x1: t, z0: n, z1: r, top: i }) {
  let a = t - e;
  let o = r - n;
  let s = (e + t) / 2;
  let c = (n + r) / 2;
  let l = i - 0.07 - Tl;
  return [
    E(new k(a, l, o), Fl, {
      at: [s, Tl + l / 2, c],
    }),
    E(
      new k(a + 0.05, 0.08, o + 0.05),
      (e, { normal: t }) =>
        t.y > 0.5 ? ["stone", "base"] : t.y < -0.5 ? ["cream", "dark"] : Ll,
      {
        at: [s, i - 0.04, c],
      },
    ),
  ];
}
function zl({ x0: e, x1: t, z0: n, z1: r }, i) {
  return E(new k(t - e + 0.03, 0.05, r - n + 0.03), Ll, {
    at: [(e + t) / 2, i, (n + r) / 2],
  });
}
function Bl(e, t, n = Ml.w, r = Ml.h) {
  let i = [0, t, 0];
  let a = (n) => [e[0] + Math.sin(t) * n, e[2] + Math.cos(t) * n];
  let [o, s] = a(0.03);
  let [c, l] = a(0.01);
  return {
    body: [
      E(new k(n + 0.06, 0.035, 0.06), Ll, {
        at: [o, e[1] - r / 2 - 0.02, s],
        rot: i,
      }),
    ],
    glass: [
      E(new k(n, r, 0.03), ["lantern", "base"], {
        at: [c, e[1], l],
        rot: i,
      }),
    ],
  };
}
function Vl(e, t, n, r) {
  return E(new k(t - e, 0.05, 0.03), Il, {
    at: [(e + t) / 2, n, r],
  });
}
function Hl() {
  let e = [
    E(
      D(2.6, Tl, 1.96, 0.03),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, Tl / 2, 0],
      },
    ),
    ...Rl(El),
    ...Rl(Dl),
    ...Rl(kl),
    zl(El, Al),
    zl(Dl, Al),
  ];
  let t = [];
  let n = (n) => {
    e.push(...n.body);
    t.push(...n.glass);
  };
  let r = Ml.h / 2 + 0.045;
  for (let t of jl) {
    for (let e of [-0.98, -0.58, 0.58, 0.98]) n(Bl([e, t, El.z1], 0));
    for (let n of [-1, 1])
      e.push(
        Vl(n > 0 ? 0.42 : -1.16, n > 0 ? 1.16 : -0.42, t + r, El.z1 + 0.012),
      );
    n(Bl([El.x1, t, 0.25], Math.PI / 2));
    for (let e of [-0.38, -0.76]) n(Bl([Dl.x1, t, e], Math.PI / 2));
  }
  return {
    body: e,
    glass: t,
  };
}
function Ul() {
  let e = Ol.z1;
  let t = [
    ...Rl(Ol),
    zl(Ol, Al),
    zl(Ol, El.top - 0.02),
    E(new k(0.28, 0.44, 0.03), ["wood", "dark"], {
      at: [0, 0.32, e + 0.005],
    }),
    E(new k(0.62, 0.045, 0.22), Ll, {
      at: [0, 0.62, e + 0.11],
    }),
    ...[-0.27, 0.27].map((t) =>
      E(new k(0.035, 0.52, 0.035), Ll, {
        at: [t, 0.36, e + 0.2],
      }),
    ),
  ];
  let n = Bl([0, jl[1], e], 0, 0.36, 0.3);
  return {
    body: [...t, ...n.body],
    glass: n.glass,
  };
}
function Wl() {
  let [e, t, n] = Nl.at;
  let r = [Math.PI / 2, 0, 0];
  let i = [
    E(new P(Nl.radius + 0.035, Nl.radius + 0.035, 0.04, 16), ["iron", "base"], {
      at: [e, t, n - 0.01],
      rot: r,
    }),
    E(new P(Nl.radius, Nl.radius, 0.03, 16), ["cream", "light"], {
      at: [e, t, n + 0.005],
      rot: r,
    }),
    E(new Te(0.022), ["brass", "base"], {
      at: [e, t, n + 0.04],
    }),
  ];
  for (let r = 0; r < 12; r++) {
    let a = (r * Math.PI) / 6;
    let o = r % 3 == 0;
    let s = Nl.radius - (o ? 0.04 : 0.03);
    i.push(
      E(new k(o ? 0.026 : 0.016, o ? 0.06 : 0.034, 0.01), ["iron", "base"], {
        at: [e + Math.sin(a) * s, t + Math.cos(a) * s, n + 0.022],
        rot: [0, 0, -a],
      }),
    );
  }
  return i;
}
function Gl() {
  return E(
    new P(0.12, 0.13, 0.2, 8),
    (e, { normal: t }) => (t.y > 0.5 ? ["iron", "light"] : ["iron", "base"]),
    {
      at: [(Dl.x0 + Dl.x1) / 2, Dl.top + 0.1, -0.62],
    },
  );
}
function Kl() {
  return E(new k(1, 1.12, 1), ["iron", "dark"], {
    at: [0, 0.44, 0],
  });
}
function ql() {
  let e = Hl();
  let t = Ul();
  return {
    body: O([...e.body, ...t.body, ...Wl(), Gl()]),
    window: O([...e.glass, ...t.glass]),
    hand: Kl(),
    lamp: {
      at: [0, 0.5, Ol.z1 + 0.35],
      radius: 1.7,
    },
  };
}
function Jl(e, t) {
  let n = Math.floor(t) % 60;
  return {
    hour: (((e % 12) + n / 60) / 12) * Math.PI * 2,
    minute: (n / 60) * Math.PI * 2,
  };
}
var Yl = Jl(10, 10);
var Xl = Math.PI * 2;
var Zl = {
  wake: 1.5,
  tick: 0.35,
};
var Ql = (e, t) => e + ((((t - e) % Xl) + Xl) % Xl);
var $l = (e) => ({
  shown: e,
  from: e,
  to: e,
  t: 1,
  duration: 1,
});
var eu = (e) => {
  let t = Math.min(1, e) - 1;
  return 1 + 2.4 * t * t * t + 1.4 * t * t;
};
function CampusHall({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useMemo(() => ql(), []);
  jc([a.body, a.window, a.hand]);
  Nc(t, r, [a.lamp]);
  let o = React.useRef({
    hour: $l(Yl.hour),
    minute: $l(Yl.minute),
    running: false,
    checked: -1,
  });
  let s = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      e: new ye(),
      p: new N(),
      s: new N(),
    }),
    [],
  );
  let c = (e, t, n) => {
    let { m: r, q: i, e: a, p: o, s: c } = s;
    let l = (t, n, [s, l], u) => {
      i.setFromEuler(a.set(0, 0, -n));
      e.setMatrixAt(
        t,
        r.compose(
          o.set(Nl.at[0], Nl.at[1], Nl.at[2] + 0.035 + u),
          i,
          c.set(s, l, Pl.depth),
        ),
      );
    };
    l(0, t, Pl.hour, 0);
    l(1, n, Pl.minute, Pl.depth + 0.002);
    e.instanceMatrix.needsUpdate = true;
  };
  return (
    React.useLayoutEffect(() => {
      i.current && c(i.current, o.current.hour.shown, o.current.minute.shown);
    }, []),
    A((e, r) => {
      let a = i.current;
      if (!a) return;
      let s = o.current;
      let l = t.pose.story;
      let u = n && t.storyOn;
      let d = (e, t, n, r = 0) => {
        let i = Ql(e.shown, t) + r;
        (Math.abs(i - e.to) < 1e-6 && e.t >= 1) ||
          Object.assign(e, {
            from: e.shown,
            to: i,
            t: +!u,
            duration: n,
          });
      };
      if (l !== s.running) {
        if (((s.running = l), (s.checked = -1), !l))
          (d(s.hour, Yl.hour, 0),
            d(s.minute, Yl.minute, 0),
            (s.hour.t = s.minute.t = 1));
        else {
          let e = new Date();
          let t = Jl(e.getHours(), e.getMinutes());
          d(s.hour, t.hour, Zl.wake);
          d(s.minute, t.minute, Zl.wake, Xl);
        }
      } else if (l) {
        let e = new Date();
        let t = e.getHours() * 60 + e.getMinutes();
        if (t !== s.checked) {
          let n = s.checked < 0;
          if (((s.checked = t), !n)) {
            let t = Jl(e.getHours(), e.getMinutes());
            d(s.hour, t.hour, Zl.tick);
            d(s.minute, t.minute, Zl.tick);
          }
        }
      }
      let f = false;
      for (let e of [s.hour, s.minute]) {
        e.t < 1 && (e.t = Math.min(1, e.t + Math.min(r, 0.1) / e.duration));
        let t =
          e.t >= 1
            ? e.to
            : e.from +
              (e.to - e.from) *
                (e.duration >= Zl.wake ? 1 - (1 - e.t) ** 3 : eu(e.t));
        t !== e.shown && (f = true);
        e.shown = t;
      }
      f && c(a, s.hour.shown, s.minute.shown);
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: a.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: a.window,
          material: e.window,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: i,
          args: [a.hand, e.body, 2],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var nu = 0.1;
var U = {
  w: 1.3,
  h: 0.95,
  d: 1.1,
  x: 0.27,
  z: 0.2,
};
var ru = nu + U.h;
var iu = U.z + U.d / 2;
var au = U.x - U.w / 2;
var ou = {
  x: -0.7,
  z: -0.52,
  base: 0.17,
  top: 0.05,
  height: 2.2,
};
var su = {
  at: [0.12, 0.64, iu],
  w: 0.5,
  h: 0.32,
};
var cu = [0.08, -0.08].flatMap((e) =>
  [-0.18, -0.09, 0, 0.09, 0.18].map((t) => [
    su.at[0] + t,
    su.at[1] + e,
    iu + 0.03,
  ]),
);
var lu = [-0.24, 0, 0.24].map((e) => [ou.x + 0.06, ou.height - 0.12, ou.z + e]);
var uu = [0.04, 0.2, 0.36].map((e) => [au - 0.07, 0.8, e]);
var du = lu.map((e, t) => {
  let n = new N(...e);
  let r = new N(...uu[t]);
  let i = n.clone().lerp(r, 0.5);
  return ((i.y -= 0.28), (i.x -= 0.05), new Fe(n, i, r));
});
function fu() {
  let e = ["teal", "base"];
  let t = ["teal", "dark"];
  let n = ["iron", "base"];
  let [r, i, a] = su.at;
  let o = [
    E(
      D(1.9, nu, 1.7, 0.03),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, nu / 2, 0],
      },
    ),
    E(new k(U.w, U.h, U.d), e, {
      at: [U.x, nu + U.h / 2, U.z],
    }),
    E(new k(U.w + 0.04, 0.08, U.d + 0.04), n, {
      at: [U.x, 0.14, U.z],
    }),
    E(D(U.w + 0.12, 0.08, U.d + 0.12, 0.02), n, {
      at: [U.x, ru + 0.04, U.z],
    }),
    E(D(0.38, 0.22, 0.32, 0.03), ["stone", "light"], {
      at: [0.62, ru + 0.19, -0.05],
    }),
    E(new P(0.11, 0.11, 0.02, 8), ["iron", "dark"], {
      at: [0.62, ru + 0.31, -0.05],
    }),
    E(new P(0.04, 0.04, 0.24, 6), n, {
      at: [0.05, ru + 0.18, 0.45],
    }),
    E(new k(su.w, su.h, 0.02), ["iron", "dark"], {
      at: [r, i, a + 0.005],
    }),
    ...[-1, 1].map((e) =>
      E(new k(su.w + 0.08, 0.04, 0.05), n, {
        at: [r, i + (e * (su.h + 0.04)) / 2, a + 0.02],
      }),
    ),
    ...[-1, 1].map((e) =>
      E(new k(0.04, su.h, 0.05), n, {
        at: [r + (e * (su.w + 0.04)) / 2, i, a + 0.02],
      }),
    ),
    E(new k(su.w, 0.012, 0.015), n, {
      at: [r, i, a + 0.02],
    }),
    E(new k(0.3, 0.62, 0.04), ["iron", "light"], {
      at: [0.7, 0.43000000000000005, iu + 0.01],
    }),
    E(new k(0.03, 0.1, 0.03), ["brass", "base"], {
      at: [0.6, 0.44000000000000006, iu + 0.04],
    }),
    E(D(0.08, 0.3, 0.48, 0.02), n, {
      at: [au - 0.03, 0.8, 0.2],
    }),
  ];
  for (let e of [-0.27, 0.46, 0.92])
    o.push(
      E(new k(0.035, U.h - 0.06, 0.025), t, {
        at: [e, nu + U.h / 2, iu + 0.012],
      }),
    );
  for (let e = 0; e < 6; e++)
    o.push(
      E(new k(0.025, U.h - 0.06, 0.035), t, {
        at: [U.x + U.w / 2 + 0.012, nu + U.h / 2, U.z - 0.45 + e * 0.18],
      }),
    );
  return o;
}
function pu() {
  let e = [];
  let t = ["iron", "base"];
  let n = new N(0, 1, 0);
  let r = (e, t, n) => {
    let r = e / ou.height;
    let i = ou.base + (ou.top - ou.base) * r;
    return new N(ou.x + t * i, nu + e, ou.z + n * i);
  };
  let i = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  let a = (e, r, i = 0.035) =>
    E(
      new k(1, i, i),
      t,
      dt(
        e,
        r,
        Math.abs(r.y - e.y) > 0.9 * e.distanceTo(r) ? new N(1, 0, 0) : n,
      ),
    );
  for (let [t, n] of i) e.push(a(r(-0.1, t, n), r(ou.height, t, n), 0.045));
  let o = [0.55, 1.15, 1.7];
  for (let t = 0; t < o.length; t++) {
    let n = o[t];
    for (let s = 0; s < 4; s++) {
      let [c, l] = i[s];
      let [u, d] = i[(s + 1) % 4];
      e.push(a(r(n, c, l), r(n, u, d), 0.025));
      t < 2 && e.push(a(r(n, c, l), r(o[t + 1], u, d), 0.02));
    }
  }
  let s = nu + ou.height - 0.04;
  e.push(
    E(new k(0.06, 0.06, 0.66), t, {
      at: [ou.x + 0.02, s, ou.z],
    }),
  );
  e.push(
    E(new de(0.09, 0.18, 4), t, {
      at: [ou.x, nu + ou.height + 0.08, ou.z],
      rot: [0, Math.PI / 4, 0],
    }),
  );
  for (let t of lu)
    e.push(
      E(new P(0.03, 0.04, 0.1, 6), ["teal", "light"], {
        at: [t[0], t[1] + 0.05, t[2]],
      }),
    );
  return e;
}
function mu() {
  return {
    body: O([
      ...fu(),
      ...pu(),
      ...du.map((e) => m(e, 0.018, ["iron", "dark"], 10, 4)),
    ]),
    spark: E(new Te(0.5, 0), ["snow", "light"]),
    lamp: {
      at: [su.at[0], 0.55, iu + 0.4],
      radius: 1.2,
    },
  };
}
var hu = {
  perCable: 4,
  travel: 2.4,
  size: 0.075,
};
function gu(e, t) {
  let n = (e / hu.travel + t / hu.perCable) % 1;
  let r = n / 0.9;
  if (r <= 1)
    return {
      u: r,
      scale: 1,
    };
  let i = (n - 0.9) / 0.1;
  return {
    u: 1,
    scale: 1 + 0.9 * Math.sin(Math.PI * Math.min(1, i)) * (1 - i * 0.6),
  };
}
function _u(e, t) {
  let n = Math.floor(e * (2.2 + (t % 3) * 0.9) + t * 1.7);
  let r = Math.sin(n * 12.9898 + t * 78.233) * 43758.5453;
  return r - Math.floor(r) > 0.32;
}
var vu = du.length * hu.perCable;
var yu = 0.038;
var bu = [
  ["meadow", "light"],
  ["meadow", "light"],
  ["lantern", "base"],
  ["teal", "light"],
];
function Studio({ look: e, rt: t }) {
  let n = React.useRef(null);
  let r = React.useRef(null);
  let i = React.useMemo(() => mu(), []);
  jc([i.body, i.spark]);
  Nc(t, n, [i.lamp]);
  let a = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      s: new N(),
    }),
    [],
  );
  let o = React.useRef({
    shown: true,
    last: -1,
  });
  let s = (e, t, n) => {
    let { m: r, q: i, p: o, s } = a;
    for (let a = 0; a < du.length; a++)
      for (let c = 0; c < hu.perCable; c++) {
        let { u: l, scale: u } = gu(t, c);
        du[a].getPoint(l, o);
        e.setMatrixAt(
          a * hu.perCable + c,
          r.compose(o, i, s.setScalar(n ? hu.size * u : 0)),
        );
      }
    for (let a = 0; a < cu.length; a++)
      e.setMatrixAt(
        vu + a,
        r.compose(o.set(...cu[a]), i, s.setScalar(n && _u(t, a) ? yu : 0)),
      );
    e.instanceMatrix.needsUpdate = true;
  };
  return (
    React.useLayoutEffect(() => {
      let e = r.current;
      if (!e) return;
      let n = new S();
      for (let t = 0; t < vu; t++) e.setColorAt(t, d("teal", "light", n));
      cu.forEach((t, r) => {
        let [i, a] = bu[(r * 7) % bu.length];
        e.setColorAt(vu + r, d(i, a, n));
      });
      e.instanceColor.needsUpdate = true;
      s(e, 0, t.pose.story);
      o.current.shown = t.pose.story;
    }, []),
    A(() => {
      let e = r.current;
      if (!e) return;
      let n = t.pose.story;
      let i = o.current;
      (n !== i.shown || (n && t.storyOn && t.storyTime !== i.last)) &&
        ((i.shown = n), (i.last = t.storyTime), s(e, t.storyTime, n));
    }),
    jsxRuntime.jsxs("group", {
      ref: n,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: i.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: r,
          args: [i.spark, e.glow, vu + cu.length],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var Su = {
  pool: 60,
  idleRate: 1.5,
  perSpeed: 1.8,
  life: [1.5, 2.3],
  rise: 1.3,
  drag: 1.1,
  drift: 0.9,
  spread: 0.25,
  size: 0.2,
  grow: [0.3, 1.2],
  opacity: 0.85,
  fadeFrom: 0.35,
};
function Cu(e) {
  let t = 1 - (1 - Math.min(1, Math.max(0, e))) ** 2;
  return Su.grow[0] + (Su.grow[1] - Su.grow[0]) * t;
}
function wu(e) {
  let t = (Math.min(1, Math.max(0, e)) - Su.fadeFrom) / (1 - Su.fadeFrom);
  return Su.opacity * (1 - Math.min(1, Math.max(0, t)));
}
var Tu = {
  from: 3.2,
  to: 1.4,
};
function Eu(e) {
  return Math.min(1, Math.max(0, (e - Tu.to) / (Tu.from - Tu.to)));
}
var Du = class e {
  puffs;
  due = 0;
  next = 0;
  push = new N();
  up = new N();
  random;
  cfg;
  constructor(e = Math.random, t = Su) {
    this.random = e;
    this.cfg = t;
    this.puffs = Array.from(
      {
        length: t.pool,
      },
      () => ({
        alive: false,
        age: 0,
        life: 1,
        pos: new N(),
        vel: new N(),
        seed: 0,
      }),
    );
  }
  static rate(e, t = Su) {
    return t.idleRate + t.perSpeed * Math.abs(e);
  }
  get alive() {
    return this.puffs.reduce((e, t) => e + +!!t.alive, 0);
  }
  step(t, n, r, i, a = true) {
    for (let e of this.puffs)
      e.alive &&
        ((e.age += t),
        e.age >= e.life
          ? (e.alive = false)
          : (this.up.copy(e.pos).normalize(),
            i(e.pos, this.push),
            e.vel
              .multiplyScalar(Math.exp(-this.cfg.drag * t))
              .addScaledVector(this.push, this.cfg.drift * t * 2),
            e.vel.addScaledVector(this.up, this.cfg.rise * 0.35 * t),
            e.pos.addScaledVector(e.vel, t)));
    if (!a) this.due = 0;
    else
      for (this.due += e.rate(r, this.cfg) * t; this.due >= 1;)
        (--this.due, this.spawn(n));
  }
  spawn(e) {
    let t = this.puffs[this.next];
    this.next = (this.next + 1) % this.puffs.length;
    let n = this.random;
    this.up.copy(e).normalize();
    t.alive = true;
    t.age = 0;
    let { life: r, rise: i, spread: a } = this.cfg;
    t.life = r[0] + (r[1] - r[0]) * n();
    t.seed = n();
    t.pos.copy(e);
    t.vel
      .copy(this.up)
      .multiplyScalar(i)
      .add(new N(n() - 0.5, n() - 0.5, n() - 0.5).multiplyScalar(a));
  }
};
var Ou = {
  pool: 12,
  idleRate: 1.5,
  perSpeed: 0,
  life: [1.9, 2.7],
  rise: 0.55,
  drag: 1,
  drift: 0.5,
  spread: 0.08,
  size: 0.12,
};
function ku({ rt: e, at: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useMemo(() => {
    let e = Ie();
    return (
      e.setAttribute("instanceFade", new xe(new Float32Array(Ou.pool), 1)),
      e
    );
  }, []);
  jc([a]);
  let o = React.useMemo(() => new Du(Math.random, Ou), []);
  let s = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      s: new N(),
      axis: new N(),
      stack: new N(),
    }),
    [],
  );
  return (
    A(({ camera: t }, c) => {
      let l = i.current;
      let u = r.current;
      if (!l || !u) return;
      let d = n && e.pose.smoke && e.storyOn;
      if (!d && o.alive === 0) {
        l.visible = false;
        return;
      }
      l.visible = true;
      let { m: f, q: p, s: m, axis: h, stack: g } = s;
      u.getWorldPosition(g);
      let _ = Je();
      o.step(Math.min(c, 0.1), g, 0, (e, t) => Ue(e, _, t), d);
      let v = a.getAttribute("instanceFade");
      o.puffs.forEach((e, n) => {
        let r = e.age / e.life;
        let i = e.alive ? Ou.size * Cu(r) * (0.8 + 0.4 * e.seed) : 0;
        h.copy(e.pos).normalize();
        p.setFromAxisAngle(h, e.seed * 6.28 + e.age * (e.seed - 0.5));
        l.setMatrixAt(n, f.compose(e.pos, p, m.setScalar(i)));
        v.setX(n, e.alive ? wu(r) * Eu(e.pos.distanceTo(t.position)) : 0);
      });
      l.instanceMatrix.needsUpdate = true;
      v.needsUpdate = true;
    }),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx("group", {
          ref: r,
          position: t,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: i,
          args: [a, be, Ou.pool],
          frustumCulled: false,
          matrixAutoUpdate: false,
          matrixWorldAutoUpdate: false,
          renderOrder: 2,
          visible: false,
        }),
      ],
    })
  );
}
var Au = 1.75;
var ju = {
  every: 7,
  for: 3,
  raised: 2.45,
  swing: 0.35,
  speed: 9,
  rest: 0.12,
};
var Mu = (e) => e * e * (3 - 2 * e);
function Cottage({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useRef(null);
  let s = React.useMemo(() => Me(rt), []);
  let c = React.useMemo(() => ct(["petal", "base"]), []);
  jc([s.body, s.window, s.glow, s.flowers, s.door, c.body, c.arm]);
  Nc(t, r, s.glows);
  let l = e.sway({
    height: 0.7,
    amount: 0.05,
  });
  let u = React.useRef({
    door: new pr(),
    out: new pr(),
    outFor: 0,
  });
  return (
    A((e, r) => {
      let c = Math.min(r, 0.1);
      let l = !n;
      let d = u.current;
      let f = t.present && t.pose.story;
      let p = d.out.step(c, f && d.door.value > 0.9, 0.6, 0.45, l);
      let m = d.door.step(c, f || p > 0.02, 0.45, 0.4, l);
      i.current && (i.current.rotation.y = -Mu(m) * Au);
      let h = a.current;
      if (h) {
        let e = Mu(p);
        h.visible = p > 0.001 && t.pose.figures > 0.001;
        h.position.set(
          s.inside[0] + (s.doorstep[0] - s.inside[0]) * e,
          s.inside[1] + (s.doorstep[1] - s.inside[1]) * e,
          s.inside[2] + (s.doorstep[2] - s.inside[2]) * e,
        );
        h.scale.setScalar(Math.max(0.001, t.pose.figures));
      }
      if (((d.outFor = p >= 1 ? d.outFor + c : 0), o.current)) {
        let e = p >= 1 && (l || d.outFor % ju.every < ju.for);
        o.current.rotation.z = e
          ? ju.raised + (l ? 0 : ju.swing * Math.sin(d.outFor * ju.speed))
          : ju.rest;
      }
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: s.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: s.window,
          material: e.window,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: s.glow,
          material: e.glow,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: s.flowers,
          material: l,
        }),
        jsxRuntime.jsx("group", {
          ref: i,
          position: s.hinge,
          children: jsxRuntime.jsx("mesh", {
            geometry: s.door,
            material: e.body,
            position: [-s.hinge[0], -s.hinge[1], -s.hinge[2]],
            receiveShadow: true,
          }),
        }),
        jsxRuntime.jsxs("group", {
          ref: a,
          visible: false,
          children: [
            jsxRuntime.jsx("mesh", {
              geometry: c.body,
              material: e.body,
            }),
            jsxRuntime.jsx("mesh", {
              ref: o,
              geometry: c.arm,
              material: e.body,
              position: c.shoulder,
              "rotation-z": ju.rest,
            }),
          ],
        }),
        jsxRuntime.jsx(ku, {
          rt: t,
          at: s.chimneyTop,
          animate: n,
        }),
      ],
    })
  );
}
function W(e, t = "base") {
  return Wt(Lt(e, t, "evening"));
}
var Pu = {
  title: '"Sora Variable", system-ui, sans-serif',
  mono: '"JetBrains Mono Variable", ui-monospace, monospace',
};
function Fu(e, t) {
  let n = document.createElement("canvas");
  n.width = e;
  n.height = t;
  let r = n.getContext("2d");
  let i = new le(n);
  return (
    (i.colorSpace = Ze),
    (i.anisotropy = 4),
    {
      canvas: n,
      ctx: r,
      texture: i,
    }
  );
}
function Iu(e) {
  e.texture.needsUpdate = true;
}
function Lu(e, t = ["600 32px", "700 32px"]) {
  let n = typeof document < "u" ? document.fonts : void 0;
  if (!n) return;
  let r = t.flatMap((e) => [
    n.load(`${e} ${Pu.title}`),
    n.load(`${e} ${Pu.mono}`),
  ]);
  Promise.all(r)
    .then(e)
    .catch(() => void 0);
}
function Ru(e, t, n, r, i, a, o, s) {
  let c = a;
  for (e.font = `${o} ${c}px ${s}`; c > 8 && e.measureText(t).width > i;)
    ((c -= 2), (e.font = `${o} ${c}px ${s}`));
  e.fillText(t, n, r);
}
function zu(e, t, n, r, i, a) {
  e.beginPath();
  e.roundRect(t, n, r, i, a);
}
var Bu = 0.12;
var Vu = (() => {
  let e = [
    {
      w: 1.3,
      h: 1.35,
    },
    {
      w: 1.06,
      h: 1.35,
    },
    {
      w: 0.78,
      h: 0.6,
    },
  ];
  let t = Bu;
  return e.map((e) => {
    let n = {
      ...e,
      y0: t,
    };
    return ((t += e.h), n);
  });
})();
var Hu = Vu[2].y0 + Vu[2].h;
var Uu = {
  w: 1.18,
  h: 0.18,
  at: [0, 1.2, Vu[0].w / 2 + 0.035],
};
var Wu = {
  w: 0.74,
  h: 0.4,
  y: Hu + 0.35,
  z: 0.035,
};
var Gu = [-0.26, -0.13, 0, 0.13, 0.26];
function Ku() {
  let e = [
    E(
      D(1.5, Bu, 1.5, 0.03),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, Bu / 2, 0],
      },
    ),
  ];
  let t = [];
  return (
    Vu.forEach((n, r) => {
      let i = r > 0;
      if (
        (e.push(
          E(new k(n.w, n.h, n.w), i ? ["teal", "dark"] : ["stone", "light"], {
            at: [0, n.y0 + n.h / 2, 0],
          }),
        ),
        e.push(
          E(
            D(n.w + 0.08, 0.06, n.w + 0.08, 0.02),
            r === 2 ? ["brass", "base"] : ["stone", "light"],
            {
              at: [0, n.y0 + n.h + 0.03, 0],
            },
          ),
        ),
        !i)
      )
        return;
      let a = r === 1 ? [0.3, 0.68, 1.06] : [0.3];
      for (let r = 0; r < 4; r++) {
        let i = (r * Math.PI) / 2;
        let o = n.w / 2 + 0.006;
        for (let e of a)
          t.push(
            E(new k(n.w - 0.16, 0.12, 0.02), ["lantern", "base"], {
              at: [Math.sin(i) * o, n.y0 + e, Math.cos(i) * o],
              rot: [0, i, 0],
            }),
          );
        for (let t of [-0.25, 0.25]) {
          let r = t * (n.w - 0.16);
          e.push(
            E(new k(0.03, n.h - 0.12, 0.03), ["brass", "base"], {
              at: [
                Math.sin(i) * (o + 0.01) + Math.cos(i) * r,
                n.y0 + n.h / 2,
                Math.cos(i) * (o + 0.01) - Math.sin(i) * r,
              ],
              rot: [0, i, 0],
            }),
          );
        }
      }
    }),
    {
      body: e,
      glass: t,
    }
  );
}
function qu() {
  let e = Vu[0].w / 2;
  let [t, n, r] = Uu.at;
  return {
    body: [
      E(new k(0.46, 0.62, 0.03), ["brass", "base"], {
        at: [0, 0.43, e + 0.012],
      }),
      E(new k(0.56, 0.04, 0.24), ["brass", "base"], {
        at: [0, 0.8, e + 0.12],
      }),
      E(D(Uu.w + 0.08, Uu.h + 0.08, 0.06, 0.015), ["iron", "base"], {
        at: [t, n, r - 0.035],
      }),
      ...[-1, 1].flatMap((t) =>
        [0.55, 1.05].map((n) =>
          E(new k(0.03, 0.3, 0.42), ["stone", "base"], {
            at: [t * (e + 0.01), Bu + n, 0],
          }),
        ),
      ),
    ],
    glass: [
      E(new k(0.36, 0.54, 0.02), ["lantern", "base"], {
        at: [0, 0.4, e + 0.03],
      }),
      ...[-1, 1].flatMap((t) =>
        [0.55, 1.05].map((n) =>
          E(new k(0.02, 0.22, 0.34), ["lantern", "base"], {
            at: [t * (e + 0.025), Bu + n, 0],
          }),
        ),
      ),
    ],
  };
}
function Ju() {
  let e = ["iron", "base"];
  return [
    ...[-0.28, 0.28].map((t) =>
      E(new k(0.05, 0.16, 0.05), e, {
        at: [t, Hu + 0.12, 0],
      }),
    ),
    E(D(Wu.w + 0.06, Wu.h + 0.06, 0.05, 0.015), e, {
      at: [0, Wu.y, 0],
    }),
    E(new k(Wu.w - 0.04, Wu.h - 0.04, 0.01), ["sky-indigo", "base"], {
      at: [0, Wu.y, 0.028],
    }),
  ];
}
function Yu() {
  return he(new a(Uu.w, Uu.h)).applyMatrix4(
    ke({
      at: Uu.at,
    }),
  );
}
function Xu() {
  let e = Ku();
  let t = qu();
  return {
    body: O([...e.body, ...t.body, ...Ju()]),
    window: O([...e.glass, ...t.glass]),
    ticker: Yu(),
    bar: E(new k(1, 1, 1), ["snow", "light"]),
    lamp: {
      at: [0, 0.55, Vu[0].w / 2 + 0.5],
      radius: 1.3,
    },
  };
}
var Zu = [0, Wu.y + Wu.h / 2 + 0.07, 0];
function Qu(e, t) {
  let n = (n, r) => Math.sin(e * n + t * 1.9 + r);
  let r = 0.03 * n(0.7, 0.3) + (t - 2) * 0.018;
  let i = 0.045 + 0.04 * (0.5 + 0.5 * n(1.3, 1.1));
  let a = 0.03 + 0.025 * (0.5 + 0.5 * n(1.9, 2.4));
  return {
    bottom: r - i,
    top: r + i,
    low: r - i - a,
    high: r + i + a,
  };
}
var $u = [true, false, true, true, false];
var ed = {
  width: 1024,
  height: 64,
  slots: 8,
};
function td(e) {
  let { ctx: t } = e;
  let { width: n, height: r, slots: i } = ed;
  let a = W("meadow", "light");
  let o = W("roof", "light");
  t.fillStyle = W("iron", "dark");
  t.fillRect(0, 0, n, r);
  let s = ot(7);
  let c = n / i;
  let l = r / 2;
  t.textBaseline = "middle";
  t.textAlign = "left";
  for (let e = 0; e < i; e++) {
    let n = e * c;
    let r = s() > 0.42;
    t.fillStyle = r ? a : o;
    t.beginPath();
    r
      ? (t.moveTo(n + 14, l + 9),
        t.lineTo(n + 34, l + 9),
        t.lineTo(n + 24, l - 10))
      : (t.moveTo(n + 14, l - 9),
        t.lineTo(n + 34, l - 9),
        t.lineTo(n + 24, l + 10));
    t.closePath();
    t.fill();
    t.font = `700 26px ${Pu.mono}`;
    t.fillText((0.05 + s() * 2.9).toFixed(2), n + 40, l + 2);
    let i = n + 112;
    let u = 10 + s() * 14;
    t.fillRect(i - 0.75, l - u / 2 - 7, 1.5, u + 14);
    zu(t, i - 4, l - u / 2, 8, u, 1.5);
    t.fill();
    t.fillStyle = W("iron", "light");
    t.beginPath();
    t.arc(n + c - 4, l, 2.5, 0, Math.PI * 2);
    t.fill();
  }
}
var nd = 0.05;
var rd = {
  body: 0.075,
  wick: 0.014,
  beacon: 0.05,
};
var id = Gu.length * 2 + 1;
function Tower({ look: e, rt: t }) {
  let n = React.useRef(null);
  let r = React.useRef(null);
  let i = React.useMemo(() => Xu(), []);
  let a = React.useMemo(() => {
    let e = Fu(ed.width, ed.height);
    return (
      (e.texture.wrapS = Ge),
      e.texture.repeat.set(Uu.w / Uu.h / (ed.width / ed.height), 1),
      e
    );
  }, []);
  let o = React.useMemo(() => e.plain(a.texture, 0.9), [e, a]);
  jc([i.body, i.window, i.ticker, i.bar, a.texture, o]);
  Nc(t, n, [i.lamp]);
  let s = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      s: new N(),
    }),
    [],
  );
  let c = React.useRef(-1);
  React.useEffect(() => {
    let e = () => {
      td(a);
      Iu(a);
    };
    e();
    Lu(e, ["700 26px"]);
  }, [a]);
  let l = (e, t) => {
    let { m: n, q: r, p: i, s: a } = s;
    Gu.forEach((o, s) => {
      let c = Qu(t, s);
      let l = Wu.z + 0.02;
      e.setMatrixAt(
        s,
        n.compose(
          i.set(o, Wu.y + (c.bottom + c.top) / 2, l),
          r,
          a.set(rd.body, c.top - c.bottom, rd.body * 0.6),
        ),
      );
      e.setMatrixAt(
        Gu.length + s,
        n.compose(
          i.set(o, Wu.y + (c.low + c.high) / 2, l - 0.005),
          r,
          a.set(rd.wick, c.high - c.low, rd.wick),
        ),
      );
    });
    let o = +(t % 1.6 < 0.3);
    e.setMatrixAt(
      id - 1,
      n.compose(i.set(...Zu), r, a.setScalar(rd.beacon * o)),
    );
    e.instanceMatrix.needsUpdate = true;
  };
  return (
    React.useLayoutEffect(() => {
      let e = r.current;
      if (!e) return;
      let t = new S();
      Gu.forEach((n, r) => {
        d($u[r] ? "meadow" : "roof", "light", t);
        e.setColorAt(r, t);
        e.setColorAt(Gu.length + r, t);
      });
      e.setColorAt(id - 1, d("roof", "light", t));
      e.instanceColor.needsUpdate = true;
      l(e, 0);
    }, []),
    A(() => {
      let e = r.current;
      e &&
        t.storyOn &&
        t.storyTime !== c.current &&
        ((c.current = t.storyTime),
        a.texture.offset.setX((t.storyTime * nd) % 1),
        l(e, t.storyTime));
    }),
    jsxRuntime.jsxs("group", {
      ref: n,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: i.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: i.window,
          material: e.window,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: i.ticker,
          material: o,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: r,
          args: [i.bar, e.glow, id],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var od = 0.08;
var sd = {
  half: 0.9,
  z0: -0.8,
  z1: 0.4,
  h: 0.95,
};
var cd = od + sd.h;
var G = {
  w: 0.44,
  h: 0.6,
  z: sd.z1 + 0.01,
};
var ld = [-1, 1].map((e) => [(e * G.w) / 2, od + G.h / 2, G.z]);
var ud = 0.36;
var dd = [
  {
    at: [-0.6, 0.64, sd.z1 + 0.035],
    normal: "front",
    cell: [0, 0],
  },
  {
    at: [0.6, 0.64, sd.z1 + 0.035],
    normal: "front",
    cell: [1, 0],
  },
  {
    at: [sd.half + 0.035, 0.64, -0.2],
    normal: "right",
    cell: [0, 1],
  },
  {
    at: [-sd.half - 0.035, 0.64, -0.2],
    normal: "left",
    cell: [1, 1],
  },
];
var fd = {
  front: 0,
  right: Math.PI / 2,
  left: -Math.PI / 2,
};
var pd = 3;
var md = {
  h: 0.28,
};
function hd() {
  let e = sd.z1 - sd.z0;
  let t = (sd.z0 + sd.z1) / 2;
  let n = ["stone", "light"];
  let r = [
    E(
      D(2 * sd.half + 0.3, od, e + 0.4, 0.02),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, od / 2, t + 0.08],
      },
    ),
    E(
      new k(2 * sd.half, sd.h, e),
      (e, { centroid: t }) => ["cream", t.y < 0.18 ? "base" : "light"],
      {
        at: [0, od + sd.h / 2, t],
      },
    ),
    E(new k(2 * sd.half + 0.08, 0.06, e + 0.08), n, {
      at: [0, cd + 0.03, t],
    }),
    ...[-1, 1].map((e) =>
      E(new k(0.07, G.h + 0.05, 0.06), n, {
        at: [(e * (G.w + 0.07)) / 2, od + (G.h + 0.05) / 2, G.z + 0.02],
      }),
    ),
    E(new k(G.w + 0.36, 0.05, 0.26), n, {
      at: [0, od + G.h + 0.07, G.z + 0.12],
    }),
    E(new k(G.w + 0.2, 0.05, 0.2), ["stone", "base"], {
      at: [0, 0.10500000000000001, G.z + 0.2],
    }),
    ...[-1, 1].map((e, t) =>
      E(Pe(91 + t, [0.12, 0.11, 0.12], 12), ["moss", "base"], {
        at: [e * 0.38, 0.18, G.z + 0.16],
      }),
    ),
  ];
  for (let e of dd) {
    let t = fd[e.normal];
    let n = 0.21;
    let i = (n, r) => [
      e.at[0] + Math.cos(t) * n,
      e.at[1] + r,
      e.at[2] - Math.sin(t) * n,
    ];
    for (let e of [-1, 1])
      (r.push(
        E(new k(0.48, 0.06, 0.05), ["brass", "base"], {
          at: i(0, e * n),
          rot: [0, t, 0],
        }),
      ),
        r.push(
          E(new k(0.06, ud, 0.05), ["brass", "base"], {
            at: i(e * n, 0),
            rot: [0, t, 0],
          }),
        ));
  }
  let i = [
    E(new k(G.w, G.h, 0.02), ["lantern", "light"], {
      at: [0, od + G.h / 2, G.z - 0.04],
    }),
  ];
  return (
    i.push(
      E(new k(0.08, 0.05, 0.08), ["lantern", "base"], {
        at: [0, od + G.h + 0.02, G.z + 0.16],
      }),
    ),
    {
      body: r,
      window: i,
    }
  );
}
function gd() {
  let e = (sd.z1 - sd.z0) / pd;
  let t = sd.half - 0.02;
  let n = [];
  let r = [];
  for (let i = 0; i < pd; i++) {
    let a = sd.z0 + i * e;
    let o = a + e;
    let s = cd + 0.06;
    n.push(
      E(
        Ye([
          new N(-t, s, a),
          new N(t, s, a),
          new N(-t, s, o),
          new N(t, s, o),
          new N(-t, s + md.h, o - 0.02),
          new N(t, s + md.h, o - 0.02),
        ]),
        (e, { normal: t }) =>
          t.y > 0.3 ? ["iron", "light"] : ["cream", "base"],
      ),
    );
    r.push(
      E(new k(2 * t - 0.16, md.h * 0.62, 0.02), ["lantern", "light"], {
        at: [0, s + md.h * 0.45, o - 0.005],
      }),
    );
  }
  return {
    body: n,
    window: r,
  };
}
function _d() {
  let e = dd.map((e) => {
    let t = he(new a(ud, ud));
    let n = t.getAttribute("uv");
    for (let t = 0; t < n.count; t++)
      n.setXY(t, (e.cell[0] + n.getX(t)) / 2, (e.cell[1] + n.getY(t)) / 2);
    return t.applyMatrix4(
      ke({
        at: e.at,
        rot: [0, fd[e.normal], 0],
      }),
    );
  });
  return O(e);
}
function vd() {
  let e = hd();
  let t = gd();
  let n = G.w / 2;
  return {
    body: O([...e.body, ...t.body]),
    window: O([...e.window, ...t.window]),
    canvases: _d(),
    leaves: [1, -1].map((e) =>
      O([
        E(new k(n - 0.01, G.h - 0.02, 0.035), ["teal", "dark"], {
          at: [(e * n) / 2, 0, 0],
        }),
        E(new k(n - 0.08, 0.2, 0.01), ["teal", "base"], {
          at: [(e * n) / 2, 0.12, 0.02],
        }),
        E(new k(0.02, 0.08, 0.03), ["brass", "light"], {
          at: [e * (n - 0.05), -0.03, 0.03],
        }),
      ]),
    ),
    sweep: he(
      new a(0.05, 1).applyMatrix4(
        ke({
          rot: [0, 0, -0.35],
        }),
      ),
    ),
    lamp: {
      at: [0, 0.55, G.z + 0.5],
      radius: 1.2,
    },
  };
}
var yd = {
  every: 6.5,
  across: 1.3,
};
function bd(e, t) {
  let n = (e + t * (yd.every / dd.length) * 0.6) % yd.every;
  if (n > yd.across)
    return {
      x: 0,
      strength: 0,
    };
  let r = n / yd.across;
  return {
    x: -0.42 + 0.84 * r,
    strength: Math.sin(r * Math.PI),
  };
}
var xd = {
  size: 512,
};
var Sd = [
  {
    cell: [0, 0],
    paint: (e, t) => {
      let n = e.createLinearGradient(0, 0, 0, t);
      n.addColorStop(0, W("sky-plum", "light"));
      n.addColorStop(0.65, W("lantern", "light"));
      e.fillStyle = n;
      e.fillRect(0, 0, t, t);
      e.fillStyle = W("sunflower", "light");
      e.beginPath();
      e.arc(t * 0.62, t * 0.5, t * 0.13, 0, Math.PI * 2);
      e.fill();
      let r = (n, r, i) => {
        e.fillStyle = i;
        e.beginPath();
        e.moveTo(0, t);
        for (let i = 0; i <= t; i += t / 16)
          e.lineTo(i, n + Math.sin((i / t) * Math.PI * 2.2 + n) * r);
        e.lineTo(t, t);
        e.fill();
      };
      r(t * 0.62, t * 0.05, W("moss", "base"));
      r(t * 0.76, t * 0.04, W("leaf", "base"));
    },
  },
  {
    cell: [1, 0],
    paint: (e, t) => {
      e.fillStyle = W("cream", "light");
      e.fillRect(0, 0, t, t);
      e.fillStyle = W("teal", "light");
      e.fillRect(0, t * 0.6, t, t * 0.4);
      e.fillStyle = W("deep", "base");
      e.fillRect(0, t * 0.78, t, t * 0.22);
      e.fillStyle = W("roof", "base");
      e.beginPath();
      e.moveTo(t * 0.32, t * 0.6);
      e.lineTo(t * 0.7, t * 0.6);
      e.lineTo(t * 0.62, t * 0.68);
      e.lineTo(t * 0.38, t * 0.68);
      e.fill();
      e.fillStyle = W("snow", "light");
      e.beginPath();
      e.moveTo(t * 0.5, t * 0.22);
      e.lineTo(t * 0.5, t * 0.57);
      e.lineTo(t * 0.68, t * 0.57);
      e.fill();
      e.fillStyle = W("sunflower", "base");
      e.beginPath();
      e.arc(t * 0.2, t * 0.24, t * 0.07, 0, Math.PI * 2);
      e.fill();
    },
  },
  {
    cell: [0, 1],
    paint: (e, t) => {
      e.fillStyle = W("teal", "light");
      e.fillRect(0, 0, t, t);
      e.fillStyle = W("stone", "base");
      e.beginPath();
      e.moveTo(0, t * 0.85);
      e.lineTo(t * 0.45, t * 0.25);
      e.lineTo(t, t * 0.8);
      e.lineTo(t, t);
      e.lineTo(0, t);
      e.fill();
      e.fillStyle = W("snow", "light");
      e.beginPath();
      e.moveTo(t * 0.31, t * 0.44);
      e.lineTo(t * 0.45, t * 0.25);
      e.lineTo(t * 0.6, t * 0.45);
      e.lineTo(t * 0.5, t * 0.4);
      e.lineTo(t * 0.42, t * 0.47);
      e.fill();
      e.fillStyle = W("pine", "base");
      e.fillRect(0, t * 0.86, t, t * 0.14);
    },
  },
  {
    cell: [1, 1],
    paint: (e, t) => {
      e.fillStyle = W("sky-indigo", "light");
      e.fillRect(0, 0, t, t);
      e.strokeStyle = W("leaf", "base");
      e.lineWidth = t * 0.02;
      let n = [
        [0.36, 0.3, W("petal", "base")],
        [0.52, 0.22, W("sunflower", "base")],
        [0.66, 0.34, W("petal", "light")],
      ];
      for (let [r, i] of n)
        (e.beginPath(),
          e.moveTo(t * 0.5, t * 0.66),
          e.lineTo(t * r, t * i),
          e.stroke());
      for (let [r, i, a] of n)
        ((e.fillStyle = a),
          e.beginPath(),
          e.arc(t * r, t * i, t * 0.075, 0, Math.PI * 2),
          e.fill());
      e.fillStyle = W("teal", "base");
      e.beginPath();
      e.moveTo(t * 0.4, t * 0.62);
      e.lineTo(t * 0.6, t * 0.62);
      e.lineTo(t * 0.56, t * 0.86);
      e.lineTo(t * 0.44, t * 0.86);
      e.fill();
      e.fillStyle = W("wood", "base");
      e.fillRect(0, t * 0.86, t, t * 0.14);
    },
  },
];
function Cd(e, t, n) {
  let r = xd.size / 2;
  let {
    sx: i,
    sy: a,
    sw: o,
    sh: s,
  } = Pt(n.naturalWidth, n.naturalHeight, r, r);
  e.ctx.drawImage(n, i, a, o, s, t[0] * r, (1 - t[1]) * r, r, r);
}
function wd(e) {
  let { ctx: t } = e;
  let n = xd.size / 2;
  for (let { cell: e, paint: r } of Sd)
    (t.save(),
      t.translate(e[0] * n, (1 - e[1]) * n),
      t.beginPath(),
      t.rect(0, 0, n, n),
      t.clip(),
      r(t, n),
      t.restore());
}
var Td = 1.7;
var Ed = 1500;
var Dd = new N(0, 1, 0);
var Od = (e) => e * e * (3 - 2 * e);
function GalleryHouse({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useRef(null);
  let c = React.useMemo(() => vd(), []);
  let l = React.useMemo(() => Fu(xd.size, xd.size), []);
  let u = React.useMemo(() => e.plain(l.texture, 0.25), [e, l]);
  let f = React.useMemo(
    () =>
      new Ce({
        color: d("cream", "light"),
        transparent: true,
        opacity: 0.55,
        blending: 2,
        depthWrite: false,
        side: 2,
      }),
    [],
  );
  jc([c.body, c.window, c.canvases, ...c.leaves, c.sweep, l.texture, u, f]);
  Nc(t, r, [c.lamp]);
  let p = React.useRef(new pr());
  let m = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      s: new N(),
    }),
    [],
  );
  let h = s((e) => e.invalidate);
  return (
    React.useEffect(() => {
      wd(l);
      Iu(l);
      let e = true;
      let t = window.setTimeout(() => {
        portfolio.gallery.slice(0, dd.length).forEach((t, n) => {
          let r = new Image();
          r.decoding = "async";
          r.onload = () => {
            e && r.naturalWidth !== 0 && (Cd(l, dd[n].cell, r), Iu(l), h());
          };
          r.src = t.thumb;
        });
      }, Ed);
      return () => {
        e = false;
        window.clearTimeout(t);
      };
    }, [l, h]),
    A((e, r) => {
      let s =
        Od(
          p.current.step(
            Math.min(r, 0.1),
            t.present && t.pose.story,
            0.7,
            0.5,
            !n,
          ),
        ) * Td;
      i.current?.rotation.set(0, -s, 0);
      a.current?.rotation.set(0, s, 0);
      let c = o.current;
      if (!c) return;
      let { m: l, q: u, p: d, s: f } = m;
      let h = t.pose.story && n;
      dd.forEach((e, n) => {
        let r = h
          ? bd(t.storyTime, n)
          : {
              x: 0,
              strength: 0,
            };
        let i = fd[e.normal];
        let a = r.x * ud;
        u.setFromAxisAngle(Dd, i);
        d.set(
          e.at[0] + Math.cos(i) * a + Math.sin(i) * 0.004,
          e.at[1],
          e.at[2] - Math.sin(i) * a + Math.cos(i) * 0.004,
        );
        c.setMatrixAt(
          n,
          l.compose(
            d,
            u,
            r.strength > 0.01
              ? f.set(r.strength, ud * 0.92, 1)
              : f.setScalar(0),
          ),
        );
      });
      c.instanceMatrix.needsUpdate = true;
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: c.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: c.window,
          material: e.window,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: c.canvases,
          material: u,
        }),
        c.leaves.map((t, n) =>
          jsxRuntime.jsx(
            "group",
            {
              ref: n ? a : i,
              position: ld[n],
              children: jsxRuntime.jsx("mesh", {
                geometry: t,
                material: e.body,
                receiveShadow: true,
              }),
            },
            n,
          ),
        ),
        jsxRuntime.jsx("instancedMesh", {
          ref: o,
          args: [c.sweep, f, dd.length],
          frustumCulled: false,
          renderOrder: 3,
        }),
      ],
    })
  );
}
function Ad(e, t = 12) {
  return e.toUpperCase().slice(0, t).padEnd(t, " ");
}
var jd = (e) => portfolio.stops.find((t) => t.id === e).boardName;
function Md(e) {
  return e.destination
    ? {
        now: Ad(portfolio.ui.board.departing),
        next: Ad(jd(e.destination)),
      }
    : {
        now: Ad(jd(e.currentStop)),
        next: Ad(jd(jt(e, 1))),
      };
}
var Nd = (e) => e * 0.035;
var Pd = 0.14;
var Fd = 2.05;
var Id = {
  y: 1.72,
  z: 0.88,
};
var Ld = 1.05;
var Rd = 0.6;
var zd = -0.62;
var Bd = {
  w: 1.6,
  h: 0.26,
  at: [0, 2.5, 0.045],
};
var Vd = {
  w: 1.08,
  h: 0.36,
  at: [0, 1.33, 0.645],
};
var Hd = (() => {
  let e = Math.round((512 * Bd.h) / Bd.w);
  let t = Math.round((512 * Vd.h) / Vd.w);
  return {
    width: 512,
    height: 256,
    sign: {
      y: 0,
      h: e,
    },
    board: {
      y: e,
      h: t,
    },
  };
})();
function Ud(e, t, n, r) {
  let i = he(new a(e, t));
  i.applyMatrix4(
    ke({
      at: n,
    }),
  );
  let o = i.getAttribute("uv");
  let s = 1 - r.y / Hd.height;
  let c = 1 - (r.y + r.h) / Hd.height;
  for (let e = 0; e < o.count; e++) o.setY(e, c + o.getY(e) * (s - c));
  return i;
}
var Wd = {
  at: [-1.12, Pd, 0.78],
  scale: 0.62,
};
var Gd = {
  pole: [1.15, Fd, 0],
  top: 2.72,
  length: 0.42,
  height: 0.26,
};
function Kd() {
  let e = ["wood", "base"];
  let t = ["wood-dark", "base"];
  let n = [
    E(
      D(2.5, Pd, 1.8, 0.04),
      (e, { normal: t }) => (t.y > 0.7 ? ["wood", "light"] : ["wood", "dark"]),
      {
        at: [0, Pd / 2, 0],
      },
    ),
    E(new k(2.2, 1.5, 0.1), e, {
      at: [0, 0.89, zd],
    }),
    ...[-0.8, -0.4, 0, 0.4, 0.8].map((e) =>
      E(new k(0.05, 1.5, 0.03), t, {
        at: [e, 0.89, -0.5549999999999999],
      }),
    ),
    ...[-1, 1].map((t) =>
      E(new k(0.1, 1.5, 0.66), e, {
        at: [t * Ld, 0.89, -0.29],
      }),
    ),
    ...[-1, 1].map((e) =>
      E(new k(0.1, 1.56, 0.1), t, {
        at: [e * Ld, 0.92, Rd],
      }),
    ),
    E(new k(2.3, 0.1, 0.1), t, {
      at: [0, 1.67, Rd],
    }),
    E(new k(2.3, 0.1, 0.1), t, {
      at: [0, 1.67, zd],
    }),
    E(new k(1, 0.06, 0.3), ["wood", "light"], {
      at: [0, 0.5, -0.38],
    }),
    E(new k(1, 0.2, 0.05), e, {
      at: [0, 0.74, -0.52],
      rot: [-0.12, 0, 0],
    }),
    ...[-0.42, 0.42].map((e) =>
      E(new k(0.06, 0.34, 0.26), t, {
        at: [e, 0.31000000000000005, -0.38],
      }),
    ),
  ];
  let r = Id.z;
  let i = Fd - Id.y;
  let a = Math.atan2(i, r);
  let o = Math.hypot(r, i) + 0.05;
  for (let e of [1, -1])
    n.push(
      E(D(2.6, 0.08, o, 0.025), ["roof", e > 0 ? "base" : "dark"], {
        at: [0, (Fd + Id.y) / 2 + 0.04, (e * r) / 2],
        rot: [e * a, 0, 0],
      }),
    );
  return (
    n.push(
      E(new k(2.64, 0.08, 0.14), t, {
        at: [0, 2.11, 0],
      }),
    ),
    n.push(
      E(new k(2.62, 0.09, 0.03), ["cream", "light"], {
        at: [0, Id.y - 0.04, Id.z + 0.03],
      }),
    ),
    n
  );
}
function qd() {
  let e = ["wood-dark", "base"];
  let t = ["iron", "base"];
  let [n, r, i] = Bd.at;
  let [a, o, s] = Vd.at;
  return [
    ...[-0.62, 0.62].map((t) =>
      E(new k(0.05, 0.3, 0.05), e, {
        at: [t, 2.25, 0],
      }),
    ),
    E(D(Bd.w + 0.1, Bd.h + 0.08, 0.07, 0.02), e, {
      at: [n, r, i - 0.04],
    }),
    ...[-0.4, 0.4].map((e) =>
      E(new k(0.025, 0.12, 0.025), t, {
        at: [e, o + Vd.h / 2 + 0.09, s - 0.04],
      }),
    ),
    E(D(Vd.w + 0.08, Vd.h + 0.08, 0.07, 0.02), t, {
      at: [a, o, s - 0.04],
    }),
  ];
}
function Jd() {
  let [e, t, n] = Gd.pole;
  let r = Gd.top - t;
  return [
    E(new P(0.022, 0.03, r, 6), ["iron", "base"], {
      at: [e, t + r / 2, n],
    }),
    E(new Te(0.045), ["brass", "light"], {
      at: [e, Gd.top + 0.03, n],
    }),
  ];
}
function Yd() {
  let { length: e, height: t } = Gd;
  let n = (e) => Math.abs(e) < t / 6;
  return E(
    new k(t, e, 0.012, 1, 6, 1),
    (e, { centroid: t }) => (n(t.x) ? ["cream", "light"] : ["roof", "base"]),
    {
      at: [0, e / 2, 0],
    },
  );
}
function Xd() {
  let e = fe();
  let t = ke({
    at: Wd.at,
    scale: [Wd.scale, Wd.scale, Wd.scale],
  });
  e.body.applyMatrix4(t);
  e.glow.applyMatrix4(t);
  let [n, r, i] = Wd.at;
  let a = Wd.scale;
  return {
    body: O([...Kd(), ...qd(), ...Jd(), e.body]),
    glow: e.glow,
    faces: O([Ud(Bd.w, Bd.h, Bd.at, Hd.sign), Ud(Vd.w, Vd.h, Vd.at, Hd.board)]),
    flag: Yd(),
    flagAt: [Gd.pole[0], Gd.top - Gd.height / 2 - 0.02, Gd.pole[2]],
    lamp: {
      at: [n + Oe[0] * a, r + Oe[1] * a, i + Oe[2] * a],
      radius: 2.2,
    },
  };
}
var Zd = portfolio.stops.find((e) => e.id === "home").title;
function Qd(e) {
  let { ctx: t } = e;
  let { y: n, h: r } = Hd.sign;
  let i = Hd.width;
  t.fillStyle = W("cream", "light");
  t.fillRect(0, n, i, r);
  t.strokeStyle = W("wood", "base");
  t.lineWidth = 4;
  t.strokeRect(6, n + 6, i - 12, r - 12);
  t.fillStyle = W("wood-dark", "base");
  t.textAlign = "center";
  t.textBaseline = "middle";
  Ru(t, Zd, i / 2, n + r / 2 + 2, i - 48, Math.round(r * 0.56), 700, Pu.title);
}
function $d(e, t) {
  let { ctx: n } = e;
  let { y: r, h: i } = Hd.board;
  let a = Hd.width;
  n.fillStyle = W("iron", "dark");
  n.fillRect(0, r, a, i);
  let o = (i - 30) / 2;
  let s = t.now.length;
  let c = (a - 20 - 74) / s;
  [
    [portfolio.ui.board.now, t.now],
    [portfolio.ui.board.next, t.next],
  ].forEach(([e, t], i) => {
    let a = r + 10 + i * (o + 10);
    n.textAlign = "left";
    n.textBaseline = "middle";
    n.fillStyle = W("sunflower", "base");
    Ru(n, e, 12, a + o / 2, 64, 22, 600, Pu.mono);
    n.textAlign = "center";
    for (let e = 0; e < s; e++) {
      let r = 84 + e * c;
      n.fillStyle = W("iron", "base");
      zu(n, r + 1.5, a, c - 3, o, 4);
      n.fill();
      n.fillStyle = W("iron", "light");
      n.fillRect(r + 1.5, a + 2, c - 3, o / 2 - 2);
      n.fillStyle = W("iron", "dark");
      n.fillRect(r + 1.5, a + o / 2 - 0.5, c - 3, 1.5);
      n.fillStyle = W("cream", "light");
      n.font = `700 ${Math.round(o * 0.62)}px ${Pu.mono}`;
      n.fillText(t[e] ?? " ", r + c / 2, a + o / 2 + 2);
    }
  });
}
function ef(e) {
  let t = it.uWindDir.value.clone();
  let n = t
    .addScaledVector(e.up, -t.dot(e.up))
    .applyQuaternion(e.quaternion.clone().invert())
    .setY(0);
  let r = n.lengthSq() > 1e-6 ? n.normalize() : new N(1, 0, 0);
  let i = new N(0, 1, 0);
  return new M().setFromRotationMatrix(
    new T().makeBasis(i, r, new N().crossVectors(i, r)),
  );
}
function Station({ spot: e, look: t, rt: n }) {
  let r = React.useRef(null);
  let i = React.useMemo(() => Xd(), []);
  let a = React.useMemo(() => Fu(Hd.width, Hd.height), []);
  let o = React.useMemo(() => t.plain(a.texture, 0.3), [t, a]);
  let s = t.flutter({
    length: Gd.length,
    amount: 0.05,
  });
  let c = React.useMemo(() => ef(e), [e]);
  return (
    jc([i.body, i.glow, i.faces, i.flag, a.texture, o]),
    Nc(n, r, [i.lamp]),
    React.useEffect(() => {
      let e = "";
      let t = (t = false) => {
        let n = Md(useJourney.getState());
        let r = n.now + n.next;
        (t || r !== e) && ((e = r), $d(a, n), Iu(a));
      };
      let n = () => {
        Qd(a);
        t(true);
      };
      return (n(), Lu(n), useJourney.subscribe(() => t()));
    }, [a]),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: i.body,
          material: t.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: i.glow,
          material: t.glow,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: i.faces,
          material: o,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: i.flag,
          material: s,
          position: i.flagAt,
          quaternion: c,
        }),
      ],
    })
  );
}
var nf = 0.05;
var rf = 0.2;
var af = 0.085;
var of = [-0.44, 0, 0.44].map((e) => ({
  shed: [-0.93, 0, e],
  from: [-0.74, rf, e],
  to: [-0.24, rf, e * 0.36],
}));
var K = {
  at: [0.03, 0, 0],
  r: 0.27,
  h: 1,
};
var sf = {
  from: [0.32, rf, 0.12],
  to: [0.86, rf, 0.12],
};
var cf = [0.97, 0, 0.12];
var q = {
  at: [0.66, 0.78, -0.5],
  w: 0.66,
  h: 0.46,
};
var lf = [-0.42, 0, -0.6];
var uf = {
  at: [lf[0], 0.43, lf[2] + 0.125],
  r: 0.085,
};
function df(e, t) {
  let n = new N(e[0], e[1] - 0.02, e[2]);
  let r = new N(t[0], t[1] - 0.02, t[2]);
  let i = new N(0, 1, 0);
  let a = [
    E(
      new k(1, 0.04, 0.13),
      (e, { normal: t }) => (t.y > 0.7 ? ["iron", "dark"] : ["iron", "base"]),
      dt(n, r, i),
    ),
  ];
  for (let e of [0.2, 0.8]) {
    let t = n.clone().lerp(r, e);
    a.push(
      E(new k(0.03, t.y, 0.1), ["iron", "light"], {
        at: [t.x, t.y / 2, t.z],
      }),
    );
  }
  return a;
}
function ff(e, t, n, r, i, a) {
  return [
    E(new k(t, n, r), [...i], {
      at: [e[0], e[1] + n / 2, e[2]],
    }),
    E(st(t + 0.06, r + 0.08, n * 0.45), [a, "base"], {
      at: [e[0], e[1] + n, e[2]],
    }),
  ];
}
function pf() {
  let e = ["iron", "base"];
  let [t, , n] = K.at;
  let r = [
    E(
      D(2.24, nf, 1.44, 0.02),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, nf / 2, 0],
      },
    ),
    E(new P(K.r + 0.04, K.r + 0.05, 0.1, 10), ["stone", "base"], {
      at: [t, 0.1, n],
    }),
    E(
      new P(K.r, K.r, K.h, 10, 3),
      (e, { centroid: t, normal: n }) =>
        Math.abs(n.y) > 0.7
          ? ["iron", "base"]
          : ["teal", Math.floor((t.y - nf) / (K.h / 3)) % 2 ? "base" : "dark"],
      {
        at: [t, nf + K.h / 2, n],
      },
    ),
    E(new P(K.r + 0.03, K.r + 0.03, 0.05, 10), ["brass", "base"], {
      at: [t, nf + K.h, n],
    }),
    E(new de(K.r + 0.05, 0.3, 10), ["iron", "light"], {
      at: [t, nf + K.h + 0.17, n],
    }),
    E(new P(0.012, 0.012, 0.22, 4), e, {
      at: [t, nf + K.h + 0.42, n],
    }),
    E(new P(0.13, 0.08, 0.16, 6), ["brass", "dark"], {
      at: [cf[0], 0.14, cf[2]],
    }),
    E(new k(0.05, 0.08, 0.05), e, {
      at: [cf[0], 0.04, cf[2]],
    }),
    ...df(sf.from, sf.to),
    ...[-1, 1].map((e) =>
      E(new k(0.05, q.at[1], 0.05), ["wood-dark", "base"], {
        at: [q.at[0] + e * (q.w / 2 - 0.05), q.at[1] / 2, q.at[2] - 0.03],
      }),
    ),
    E(D(q.w + 0.06, q.h + 0.06, 0.05, 0.015), ["wood-dark", "base"], {
      at: [q.at[0], q.at[1], q.at[2] - 0.03],
    }),
    E(new k(q.w - 0.02, q.h - 0.02, 0.01), ["sky-indigo", "base"], {
      at: q.at,
    }),
    E(new k(q.w * 0.84, 0.012, 0.006), ["cream", "base"], {
      at: [q.at[0], q.at[1] - q.h * 0.4, q.at[2] + 0.008],
    }),
    E(new k(0.012, q.h * 0.8, 0.006), ["cream", "base"], {
      at: [q.at[0] - q.w * 0.42, q.at[1], q.at[2] + 0.008],
    }),
    ...ff(lf, 0.28, 0.36, 0.24, ["cream", "light"], "roof"),
    E(new P(uf.r + 0.02, uf.r + 0.02, 0.02, 8), ["brass", "base"], {
      at: [uf.at[0], uf.at[1], uf.at[2] - 0.005],
      rot: [Math.PI / 2, 0, 0],
    }),
    E(new P(uf.r, uf.r, 0.02, 8), ["cream", "light"], {
      at: [uf.at[0], uf.at[1], uf.at[2]],
      rot: [Math.PI / 2, 0, 0],
    }),
  ];
  return (
    of.forEach(({ shed: e, from: i, to: a }, o) => {
      r.push(
        ...ff(
          e,
          0.34,
          0.3,
          0.3,
          o === 1 ? ["wood", "base"] : ["cream", "base"],
          o === 1 ? "teal" : "roof",
        ),
      );
      r.push(
        E(new k(0.02, 0.17, 0.14), ["wood-dark", "dark"], {
          at: [e[0] + 0.171, 0.12, e[2]],
        }),
      );
      r.push(...df(i, a));
      let s = Math.atan2(a[2] - n, a[0] - t);
      r.push(
        E(new k(0.04, 0.13, 0.15), ["iron", "dark"], {
          at: [
            t + Math.cos(s) * (K.r - 0.005),
            0.26,
            n + Math.sin(s) * (K.r - 0.005),
          ],
          rot: [0, -s, 0],
        }),
      );
    }),
    r.push(
      E(new k(0.04, 0.13, 0.15), ["iron", "dark"], {
        at: [t + K.r - 0.005, 0.26, sf.from[2]],
      }),
    ),
    {
      body: O(r),
      box: E(new k(1, 1, 1), ["snow", "light"]),
      lamp: {
        at: [sf.to[0], 0.5, 0.75],
        radius: 1.1,
      },
    }
  );
}
var J = {
  every: 3,
  first: 0.3,
  speed: 0.32,
  inside: 0.6,
  gap: 0.38,
  wave: 0.5,
  drop: 0.25,
  reset: 20,
  fall: 0.4,
  perBar: 6,
  hold: 17.2,
};
var mf = (e) => 4 + (e % 3);
var hf = of.map(({ from: e, to: t }) => Math.hypot(t[0] - e[0], t[2] - e[2]));
var gf = Math.hypot(sf.to[0] - sf.from[0], sf.to[2] - sf.from[2]);
function _f(e, t) {
  let n = (t + e) % 3;
  let r = J.first + e * J.every + Math.floor(t / 3) * J.wave;
  let i = r + hf[n] / J.speed;
  let a =
    J.first +
    e * J.every +
    J.wave +
    Math.max(...hf) / J.speed +
    J.inside +
    t * J.gap;
  return {
    producer: n,
    leave: r,
    enter: i,
    emerge: a,
    consumed: a + gf / J.speed + J.drop,
  };
}
var vf = (e, t, n) => [
  e[0] + (t[0] - e[0]) * n,
  e[1] + (t[1] - e[1]) * n,
  e[2] + (t[2] - e[2]) * n,
];
var yf = af / 2;
function bf(e) {
  let t = [];
  let n = [, , , , , ,].fill(0);
  let r = [false, false, false];
  let i = Math.floor(e / J.reset) * J.reset;
  let a = Math.min(1, (i + J.reset - e) / J.fall);
  let o = Math.floor((e - J.first) / J.every);
  for (let a = Math.max(0, o - Math.ceil(J.reset / J.every) - 3); a <= o; a++)
    for (let o = 0; o < mf(a); o++) {
      let s = _f(a, o);
      if (
        (s.consumed >= i && s.consumed <= e && (n[o % 6] += 1),
        e >= s.enter && e - s.enter < 0.3 && (r[s.producer] = true),
        e < s.leave || e >= s.consumed)
      )
        continue;
      let c = of[s.producer];
      let l;
      let u = 1;
      if (e < s.enter)
        ((l = vf(c.from, c.to, (e - s.leave) / (s.enter - s.leave))),
          (u = Math.min(1, (e - s.leave) / 0.15)));
      else if (e < s.emerge) continue;
      else {
        let t = s.consumed - J.drop;
        if (e < t) l = vf(sf.from, sf.to, (e - s.emerge) / (t - s.emerge));
        else {
          let n = (e - t) / J.drop;
          l = [
            sf.to[0] + (cf[0] - sf.to[0]) * n,
            sf.to[1] - 0.05 * n,
            sf.to[2],
          ];
          u = 1 - n;
        }
      }
      t.push({
        at: [l[0], l[1] + yf, l[2]],
        scale: u,
        producer: s.producer,
      });
    }
  return {
    boxes: t,
    bars: n.map((e) => Math.min(1, e / J.perBar) * a),
    slots: r,
    hand: ((e - J.first) / J.every) * Math.PI * 2,
  };
}
var xf = ["teal", "petal", "sunflower"];
var Sf = 18;
var Cf = 19;
var wf = 6 + of.length;
var Tf = new N(0, 0, 1);
function Yard({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useMemo(() => pf(), []);
  jc([o.body, o.box]);
  Nc(t, r, [o.lamp]);
  let s = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      s: new N(),
    }),
    [],
  );
  let c = React.useRef({
    shown: true,
    at: -1,
  });
  let l = (e, t, n, r) => {
    let { m: i, q: a, p: o, s: c } = s;
    let l = r ? bf(n) : null;
    let u = new S();
    for (let t = 0; t < 18; t++) {
      let n = l?.boxes[t];
      n
        ? (e.setMatrixAt(
            t,
            i.compose(o.set(...n.at), a.identity(), c.setScalar(af * n.scale)),
          ),
          e.setColorAt(t, d(xf[n.producer], "base", u)))
        : e.setMatrixAt(
            t,
            i.compose(o.set(0, 0, 0), a.identity(), c.setScalar(0)),
          );
    }
    let f = l?.hand ?? 0;
    a.setFromAxisAngle(Tf, -f);
    let p = uf.r * 0.8;
    o.set(
      uf.at[0] + Math.sin(f) * p * 0.5,
      uf.at[1] + Math.cos(f) * p * 0.5,
      uf.at[2] + 0.015,
    );
    e.setMatrixAt(Sf, i.compose(o, a, c.set(0.012, p, 0.006)));
    e.instanceMatrix.needsUpdate = true;
    e.instanceColor.needsUpdate = true;
    a.identity();
    let m = q.w * 0.8;
    let h = q.h * 0.76;
    let g = q.at[1] - q.h * 0.4 + 0.006;
    for (let e = 0; e < 6; e++) {
      let n = (l?.bars[e] ?? 0) * h;
      let r = q.at[0] - m / 2 + 0.03 + (e + 0.5) * (m / 6);
      t.setMatrixAt(
        e,
        i.compose(
          o.set(r, g + n / 2, q.at[2] + 0.012),
          a,
          n > 0.002 ? c.set(m / 6 - 0.03, n, 0.01) : c.setScalar(0),
        ),
      );
    }
    of.forEach(({ to: e }, n) => {
      let r = Math.atan2(e[2] - K.at[2], e[0] - K.at[0]);
      let s = K.r + 0.01;
      let u = l?.slots[n] ?? false;
      t.setMatrixAt(
        6 + n,
        i.compose(
          o.set(
            K.at[0] + Math.cos(r) * s,
            rf + 0.17,
            K.at[2] + Math.sin(r) * s,
          ),
          a,
          c.setScalar(u ? 0.045 : 0),
        ),
      );
    });
    t.instanceMatrix.needsUpdate = true;
  };
  return (
    React.useLayoutEffect(() => {
      let e = i.current;
      let r = a.current;
      if (!e || !r) return;
      let o = new S();
      for (let t = 0; t < 18; t++) e.setColorAt(t, d("teal", "base", o));
      e.setColorAt(Sf, d("iron", "dark", o));
      for (let e = 0; e < 6; e++)
        r.setColorAt(e, d(e % 2 ? "sunflower" : "lantern", "base", o));
      of.forEach((e, t) => r.setColorAt(6 + t, d(xf[t], "light", o)));
      r.instanceColor.needsUpdate = true;
      let s = n ? t.storyTime : J.hold;
      l(e, r, s, t.pose.story);
      c.current = {
        shown: t.pose.story,
        at: s,
      };
    }, []),
    A(() => {
      let e = i.current;
      let r = a.current;
      if (!e || !r) return;
      let o = t.pose.story;
      let s = n ? t.storyTime : J.hold;
      let u = c.current;
      (o !== u.shown || (t.storyOn && s !== u.at)) &&
        ((u.shown = o), (u.at = s), l(e, r, s, o));
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: o.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: i,
          args: [o.box, e.body, Cf],
          frustumCulled: false,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: a,
          args: [o.box, e.glow, wf],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var Df = 0;
function Of(e) {
  Df = Math.max(0, Df + e);
  document.body.style.cursor = Df > 0 ? "pointer" : "";
}
var kf = [0.57, 0.82];
var Af = [-0.82, 0.57];
var jf = [
  {
    at: [-0.93, -0.8],
    half: 0.27,
    colour: "teal",
    glow: 1,
    seed: 81,
  },
  {
    at: [-1.14, 0.09],
    half: 0.17,
    colour: "sunflower",
    glow: 0.7,
    seed: 82,
  },
  {
    at: [-0.58, 0.95],
    half: 0.22,
    colour: "petal",
    glow: 0.85,
    seed: 83,
  },
];
var Mf = {
  height: 0.55,
  radius: 0.075,
  lean: 0.32,
  stagger: 0.06,
  jitter: 0.06,
};
var Nf = 0.07;
function Pf(e) {
  let t = [];
  let n = new N(0, 1, 0);
  return (
    e.forEach((e, r) => {
      let i = jf[r % jf.length];
      let a = e.skills.length;
      e.skills.forEach((e, o) => {
        let s = a > 1 ? (2 * o) / (a - 1) - 1 : 0;
        let c = a > 2 && o % 2 ? -Mf.stagger : Mf.stagger * 0.5;
        let l = i.at[0] + kf[0] * s * i.half + Af[0] * c;
        let u = i.at[1] + kf[1] * s * i.half + Af[1] * c;
        let d = Mf.lean * s;
        let f = new N(
          kf[0] * Math.sin(d),
          Math.cos(d),
          kf[1] * Math.sin(d),
        ).normalize();
        let p = new M()
          .setFromUnitVectors(n, f)
          .multiply(new M().setFromAxisAngle(n, 1.9 * (t.length + 1)));
        let m = 1 + Mf.jitter * Math.sin(t.length * 2.39 + r * 1.3);
        t.push({
          skillId: e.id,
          bed: r,
          at: new N(l, Nf, u),
          quaternion: p,
          size: m,
        });
      });
    }),
    t
  );
}
function Ff() {
  return O(
    jf.map((e) => {
      let t = Math.atan2(kf[1], kf[0]);
      return E(
        Pe(e.seed, [e.half + 0.14, 0.1, 0.17]),
        (e, { normal: t }) =>
          t.y > 0.55 ? ["snow", "base"] : ["stone", "base"],
        {
          at: [e.at[0], 0.02, e.at[1]],
          rot: [0, -t, 0],
        },
      );
    }),
  );
}
function If(e, t) {
  let n = [new N(0, e, 0)];
  for (let r = 0; r < 6; r++) {
    let i = (r / 6) * Math.PI * 2;
    n.push(new N(Math.cos(i) * t, -0.06, Math.sin(i) * t));
    n.push(new N(Math.cos(i) * t * 0.92, e * 0.68, Math.sin(i) * t * 0.92));
  }
  return Ye(n);
}
function Lf(e) {
  let t = [0.5, 0, 0.25];
  return O([
    E(If(Mf.height, Mf.radius), (t, { normal: n }) => [
      e,
      n.y > 0.4 ? "light" : "base",
    ]),
    E(
      Ye([
        new N(0, Mf.height * 0.42, 0),
        new N(0, -0.05, 0),
        ...[0, 1, 2, 3, 4, 5].map(
          (e) =>
            new N(Math.cos(e * 1.047) * 0.04, 0.05, Math.sin(e * 1.047) * 0.04),
        ),
      ]),
      [e, "base"],
      {
        at: [0.07, 0, 0],
        rot: t,
      },
    ),
  ]);
}
var Rf = {
  rest: 0.5,
  each: 0.32,
  open: 2.8,
  close: 1.2,
};
var zf = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - 2 * t);
};
function Bf(e, t, n) {
  return zf((e - (n > 1 ? (t / (n - 1)) * (1 - Rf.each) : 0)) / Rf.each);
}
var Vf = {
  emissive: 1.6,
  dim: 0.42,
  bright: 1,
  lit: 1.55,
  shimmer: 0.14,
  period: 3.4,
  grow: 0.16,
};
function Hf(e, t) {
  return Math.sin((e / Vf.period) * Math.PI * 2 - t * 0.7);
}
function Uf(e, t, n) {
  let r = (Vf.dim + (Vf.bright - Vf.dim) * e) * (1 + Vf.shimmer * t * e);
  return r + (Vf.lit - r) * n;
}
function Wf(e, t, n) {
  return e.size * (Rf.rest + (1 - Rf.rest) * t) * (1 + Vf.grow * n);
}
var { skills: Gf, ui: Kf } = portfolio;
var qf = {
  anchor: 18,
  edge: 8,
};
function Jf(e) {
  for (let t of Gf) {
    let n = t.skills.find((t) => t.id === e);
    if (!n) continue;
    let r = n.usedIn.filter((e) => !Nt(e)).map(At);
    return {
      name: n.name,
      used: r.length ? `${Kf.skills.usedIn}: ${r.join(", ")}` : "",
    };
  }
  return {
    name: "",
    used: "",
  };
}
var Yf = (e, t) =>
  Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)) *
  Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
function Xf(e, t, n, r, i) {
  if (
    i.some(
      (t) => e.x >= t.left && e.x <= t.right && e.y >= t.top && e.y <= t.bottom,
    )
  )
    return null;
  let { anchor: a, edge: o } = qf;
  let s = (e) => Math.min(r.width - t / 2 - o, Math.max(t / 2 + o, e));
  let c = (e) => Math.min(r.height - n / 2 - o, Math.max(n / 2 + o, e));
  let l = [
    e.x,
    ...i.flatMap((e) => [e.left - o - t / 2, e.right + o + t / 2]),
  ].sort((t, n) => Math.abs(t - e.x) - Math.abs(n - e.x));
  let u = [];
  for (let t of [e.y - a - n / 2, e.y + a + n / 2])
    for (let e of l)
      u.push({
        x: s(e),
        y: c(t),
      });
  for (let n of [e.x - a - t / 2, e.x + a + t / 2])
    u.push({
      x: s(n),
      y: c(e.y),
    });
  let d = (e) => ({
    left: e.x - t / 2,
    top: e.y - n / 2,
    right: e.x + t / 2,
    bottom: e.y + n / 2,
  });
  let f = {
    left: e.x - 4,
    top: e.y - 4,
    right: e.x + 4,
    bottom: e.y + 4,
  };
  let p = (e) => {
    let t = d(e);
    return i.reduce((e, n) => e + Yf(t, n), 0) + Yf(t, f) * 100;
  };
  let m = u[0];
  let h = 1 / 0;
  for (let e of u) {
    let t = p(e);
    if (t === 0) return e;
    t < h && ([m, h] = [e, t]);
  }
  return m;
}
function Zf(e) {
  let t = e.getBoundingClientRect();
  return [...document.querySelectorAll("[data-hud-panel]")]
    .map((e) => e.getBoundingClientRect())
    .filter((e) => e.width > 0 && e.height > 0)
    .map((e) => ({
      left: e.left - t.left,
      top: e.top - t.top,
      right: e.right - t.left,
      bottom: e.bottom - t.top,
    }));
}
function Qf(e) {
  let t = $f(e);
  return {
    show: (e, n, r, i) => {
      let a = Jf(e);
      t.show(
        e,
        {
          title: a.name,
          detail: a.used,
        },
        n,
        r,
        i,
      );
    },
    hide: t.hide,
    remove: t.remove,
  };
}
function $f(e) {
  let t = document.createElement("div");
  t.setAttribute("role", "status");
  t.setAttribute("aria-live", "polite");
  Object.assign(t.style, {
    position: "absolute",
    top: "0",
    left: "0",
    maxWidth: "240px",
    padding: "9px 14px 10px",
    borderRadius: "16px",
    background: "color-mix(in srgb, var(--sky-indigo) 78%, transparent)",
    color: "var(--cream-light)",
    boxShadow:
      "inset 0 0 0 1px color-mix(in srgb, var(--snow-light) 22%, transparent), 0 8px 20px rgb(var(--sky-indigo-dark-rgb) / 0.4)",
    backdropFilter: "blur(10px)",
    pointerEvents: "none",
    visibility: "hidden",
    zIndex: "25",
  });
  let n = document.createElement("div");
  Object.assign(n.style, {
    font: "600 15px/1.25 var(--font-title)",
  });
  let r = document.createElement("div");
  Object.assign(r.style, {
    marginTop: "3px",
    font: "500 12.5px/1.35 var(--font-ui)",
    color: "var(--ink-muted)",
  });
  t.append(n, r);
  e.appendChild(t);
  let i = "";
  let a = () => {
    t.style.visibility !== "hidden" && (t.style.visibility = "hidden");
  };
  return {
    show(o, s, c, l, u) {
      i !== o &&
        ((n.textContent = s.title),
        (r.textContent = s.detail),
        (r.style.display = s.detail ? "" : "none"),
        (i = o));
      let d = Xf(
        {
          x: c,
          y: l,
        },
        t.offsetWidth,
        t.offsetHeight,
        u,
        Zf(e),
      );
      if (!d) return a();
      t.style.transform = `translate3d(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      t.style.visibility !== "visible" && (t.style.visibility = "visible");
    },
    hide: a,
    remove() {
      t.remove();
    },
  };
}
var ep = we ? 0.26 : 0.17;
var tp = 0.25;
var np = new N(0, 1, 0);
function rp({ rt: e, look: t, animate: n, pool: r }) {
  let a = s((e) => e.gl);
  let o = React.useMemo(() => Pf(portfolio.skills), []);
  let c = React.useMemo(
    () =>
      jf
        .map((e, t) => ({
          geometry: Lf(e.colour),
          glow: e.glow,
          crystals: o.flatMap((e, n) => (e.bed === t ? [n] : [])),
        }))
        .filter((e) => e.crystals.length > 0),
    [o],
  );
  let l = React.useMemo(
    () =>
      i({
        palette: ae,
        emissive: Vf.emissive,
        wake: t.wake,
      }),
    [t],
  );
  let u = React.useMemo(() => new qe(ep, 8, 6), []);
  let d = React.useMemo(
    () =>
      new Ce({
        visible: false,
      }),
    [],
  );
  jc([...c.map((e) => e.geometry), l, u, d]);
  let f = React.useMemo(
    () =>
      o.map((e) => {
        let t = np.clone().applyQuaternion(e.quaternion);
        return {
          middle: e.at.clone().addScaledVector(t, Mf.height * e.size * 0.45),
          axis: t,
        };
      }),
    [o],
  );
  let p = React.useRef(null);
  let m = React.useRef([]);
  let h = React.useRef(new pr());
  let g = React.useRef({
    lit: new Float32Array(o.length),
    drawn: "",
    taps: false,
    hovered: false,
  });
  let [_, v] = React.useState(false);
  let y = React.useRef(null);
  let b = React.useMemo(
    () => ({
      m: new T(),
      s: new N(),
      c: new S(),
      p: new N(),
    }),
    [],
  );
  return (
    React.useEffect(
      () => () => {
        g.current.hovered && Of(-1);
      },
      [],
    ),
    React.useLayoutEffect(() => {
      let e = a.domElement.parentElement;
      if (e)
        return (
          (y.current = Qf(e)),
          () => {
            y.current?.remove();
            y.current = null;
          }
        );
    }, [a]),
    React.useEffect(() => {
      let e = (e) => {
        e.key === "Escape" &&
          useJourney.getState().skill !== null &&
          (e.preventDefault(),
          e.stopPropagation(),
          useJourney.getState().showSkill(null));
      };
      return (
        window.addEventListener("keydown", e, true),
        () => window.removeEventListener("keydown", e, true)
      );
    }, []),
    A(({ camera: t, size: i }, a) => {
      let s = g.current;
      let l = Math.min(a, 0.1);
      let u = e.present && e.pose.story;
      u !== s.taps && ((s.taps = u), v(u));
      let d = h.current.step(l, u, Rf.open, Rf.close, !n);
      Mc(r, 0.45 + 0.55 * d);
      let _ = u ? useJourney.getState().skill : null;
      let ee = false;
      o.forEach((e, t) => {
        let r = +(e.skillId === _);
        let i = n
          ? s.lit[t] +
            Math.sign(r - s.lit[t]) * Math.min(Math.abs(r - s.lit[t]), l / tp)
          : r;
        i !== s.lit[t] && (ee = true);
        s.lit[t] = i;
      });
      let te = n && e.storyOn && d > 0;
      let ne = `${d.toFixed(4)}|${_}`;
      if (ne !== s.drawn || ee || te) {
        s.drawn = ne;
        let { m: t, s: n, c: r } = b;
        c.forEach((i, a) => {
          let c = m.current[a];
          c &&
            (i.crystals.forEach((a, l) => {
              let u = o[a];
              let f = Bf(d, a, o.length);
              c.setMatrixAt(
                l,
                t.compose(u.at, u.quaternion, n.setScalar(Wf(u, f, s.lit[a]))),
              );
              c.setColorAt(
                l,
                r.setScalar(
                  i.glow * Uf(f, te ? Hf(e.storyTime, a) : 0, s.lit[a]),
                ),
              );
            }),
            (c.instanceMatrix.needsUpdate = true),
            c.instanceColor && (c.instanceColor.needsUpdate = true));
        });
      }
      let x = y.current;
      if (!x) return;
      let re = _ ? o.findIndex((e) => e.skillId === _) : -1;
      if (re < 0 || !p.current) return x.hide();
      let ie = o[re];
      let S = b.p
        .copy(ie.at)
        .addScaledVector(
          f[re].axis,
          Mf.height * Wf(ie, Bf(d, re, o.length), s.lit[re]),
        )
        .applyMatrix4(p.current.matrixWorld)
        .project(t);
      if (S.z >= 1 || Math.abs(S.x) > 1.05 || Math.abs(S.y) > 1.05)
        return x.hide();
      x.show(
        ie.skillId,
        ((S.x + 1) / 2) * i.width,
        ((1 - S.y) / 2) * i.height,
        i,
      );
    }),
    jsxRuntime.jsxs("group", {
      ref: p,
      children: [
        c.map((e, t) =>
          jsxRuntime.jsx(
            "instancedMesh",
            {
              ref: (e) => {
                m.current[t] = e;
              },
              args: [e.geometry, l, e.crystals.length],
              frustumCulled: false,
            },
            t,
          ),
        ),
        _ &&
          jsxRuntime.jsx("group", {
            onClick: (e) => {
              if (e.delta > 6) return;
              e.stopPropagation();
              let t = e.object.userData.skillId;
              let { skill: n, showSkill: r } = useJourney.getState();
              r(n === t ? null : t);
            },
            onPointerOver: (e) => {
              e.stopPropagation();
              g.current.hovered || Of(1);
              g.current.hovered = true;
            },
            onPointerOut: () => {
              g.current.hovered && Of(-1);
              g.current.hovered = false;
            },
            onPointerMissed: () => {
              useJourney.getState().skill !== null &&
                useJourney.getState().showSkill(null);
            },
            children: o.map((e, t) =>
              jsxRuntime.jsx(
                "mesh",
                {
                  position: f[t].middle,
                  geometry: u,
                  material: d,
                  userData: {
                    skillId: e.skillId,
                    tapTarget: true,
                  },
                },
                e.skillId,
              ),
            ),
          }),
      ],
    })
  );
}
var ip = 0.12;
var ap = {
  r: 0.6,
  h: 0.78,
};
var op = {
  at: [0, ip + ap.h + 0.02, -0.05],
  r: 0.64,
};
var sp = [0.12, 0.42, 0.72, 1.02, 1.32, 1.56];
var cp = 0.2;
var lp = {
  closedPitch: 0.3,
  openPitch: 0.9,
  closedSlide: -0.16,
  openSlide: 0.1,
  length: 0.92,
};
var up = [0, 0.04, 0];
var dp = 1.5;
var fp = 0.35;
function pp(e, t, n, r) {
  return sp.map((i) =>
    E(new k(t, cp * e * 1.05, n), [...r], {
      at: [0, e * Math.sin(i), e * Math.cos(i)],
      rot: [-i, 0, 0],
    }),
  );
}
function mp() {
  let e = ap.r * Math.cos(Math.PI / 10);
  let t = [
    E(
      new P(0.8, 0.84, ip, 8),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, ip / 2, -0.05],
        rot: [0, Math.PI / 8, 0],
      },
    ),
    E(
      new P(ap.r, ap.r + 0.03, ap.h, 10),
      (e, { centroid: t }) => [
        "stone",
        t.y > ip + ap.h * 0.55 ? "light" : "base",
      ],
      {
        at: [0, ip + ap.h / 2, -0.05],
        rot: [0, Math.PI / 10, 0],
      },
    ),
    E(new P(ap.r + 0.05, ap.r + 0.05, 0.06, 10), ["brass", "base"], {
      at: [0, ip + ap.h, -0.05],
      rot: [0, Math.PI / 10, 0],
    }),
    E(new k(0.38, 0.5, 0.3), ["stone", "light"], {
      at: [0, 0.37, e + 0.06],
    }),
    E(
      st(0.3, 0.46, 0.2),
      (e, { normal: t }) =>
        Math.abs(t.z) > 0.7 ? ["stone", "light"] : ["iron", "base"],
      {
        at: [0, 0.62, e + 0.06],
        rot: [0, Math.PI / 2, 0],
      },
    ),
    E(new k(0.2, 0.36, 0.02), ["wood-dark", "base"], {
      at: [0, 0.3, e + 0.215],
    }),
    E(new k(0.5, 0.06, 0.2), ["stone", "base"], {
      at: [0, 0.03, e + 0.3],
    }),
  ];
  let n = [];
  for (let e of [-0.9, 0.9]) {
    let r = ap.r + 0.01;
    n.push(
      E(new k(0.12, 0.2, 0.02), ["lantern", "base"], {
        at: [Math.sin(e) * r, 0.6, -0.05 + Math.cos(e) * r],
        rot: [0, e, 0],
      }),
    );
    t.push(
      E(new k(0.17, 0.04, 0.05), ["stone", "light"], {
        at: [Math.sin(e) * r, 0.72, -0.05 + Math.cos(e) * r],
        rot: [0, e, 0],
      }),
    );
  }
  return (
    n.push(
      E(new k(0.06, 0.08, 0.06), ["lantern", "base"], {
        at: [0.22, 0.54, e + 0.24],
      }),
    ),
    {
      body: t,
      window: n,
    }
  );
}
function hp() {
  let e = mp();
  let t = E(
    new qe(op.r, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2),
    (e, { centroid: t }) => ["teal", t.y > op.r * 0.55 ? "light" : "base"],
  );
  return {
    body: O([...e.body, Ff()]),
    window: O(e.window),
    dome: O([
      t,
      ...pp(op.r + 0.004, 0.17, 0.012, ["iron", "dark"]),
      E(new Te(0.05), ["brass", "light"], {
        at: [0, op.r + 0.03, 0],
      }),
    ]),
    shutter: O(pp(op.r + 0.02, 0.22, 0.02, ["teal", "dark"])),
    scope: O([
      E(new P(0.055, 0.075, lp.length, 8), ["brass", "base"], {
        at: [0, 0, lp.length / 2 - 0.25],
        rot: [Math.PI / 2, 0, 0],
      }),
      E(new P(0.08, 0.08, 0.05, 8), ["iron", "base"], {
        at: [0, 0, lp.length - 0.27],
        rot: [Math.PI / 2, 0, 0],
      }),
      E(new k(0.06, 0.06, 0.12), ["iron", "base"], {
        at: [0, 0.07, 0.05],
      }),
    ]),
    lamps: [
      {
        at: [0.22, 0.54, ap.r + 0.45],
        radius: 1,
      },
      {
        at: [jf[1].at[0], 0.4, jf[1].at[1]],
        radius: 1.3,
      },
    ],
  };
}
var gp = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - 2 * t);
};
function Observatory({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useRef(null);
  let s = React.useMemo(() => hp(), []);
  jc([s.body, s.window, s.dome, s.shutter, s.scope]);
  let [, c] = Nc(t, r, s.lamps);
  let l = React.useRef(new pr());
  return (
    A((e, r) => {
      let s = Math.min(r, 0.1);
      let c = t.present && t.pose.story;
      let u = l.current.step(s, c, 1.6, 1.1, !n);
      let d = gp(u / 0.55);
      let f = gp((u - 0.4) / 0.6);
      i.current && (i.current.rotation.x = -d * dp);
      a.current &&
        (a.current.rotation.x = -(
          lp.closedPitch +
          (lp.openPitch - lp.closedPitch) * f
        ));
      o.current &&
        (o.current.position.z =
          lp.closedSlide + (lp.openSlide - lp.closedSlide) * f);
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: s.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: s.window,
          material: e.window,
        }),
        jsxRuntime.jsxs("group", {
          position: op.at,
          "rotation-y": fp,
          children: [
            jsxRuntime.jsx("mesh", {
              geometry: s.dome,
              material: e.body,
              castShadow: true,
              receiveShadow: true,
            }),
            jsxRuntime.jsx("group", {
              ref: i,
              children: jsxRuntime.jsx("mesh", {
                geometry: s.shutter,
                material: e.body,
                receiveShadow: true,
              }),
            }),
            jsxRuntime.jsx("group", {
              ref: a,
              position: up,
              "rotation-x": -lp.closedPitch,
              children: jsxRuntime.jsx("group", {
                ref: o,
                "position-z": lp.closedSlide,
                children: jsxRuntime.jsx("mesh", {
                  geometry: s.scope,
                  material: e.body,
                }),
              }),
            }),
          ],
        }),
        jsxRuntime.jsx(rp, {
          rt: t,
          look: e,
          animate: n,
          pool: c,
        }),
      ],
    })
  );
}
var vp = 0.06;
var Y = {
  pivot: [0.42, 0.86, 0.32],
  head: 0.5,
  tail: 0.34,
  crank: [0.78, 0.34, 0.32],
  crankRadius: 0.13,
  nod: 0.22,
  period: 2.6,
};
var yp = [Y.pivot[0] - Y.head - 0.02, vp, Y.pivot[2]];
var X = {
  x0: -0.98,
  x1: -0.08,
  z0: -0.86,
  z1: -0.08,
  wall: 0.78,
};
var bp = X.z1;
var xp = (X.x0 + X.x1) / 2;
var Sp = {
  at: [xp - 0.12, 0.5, bp],
  w: 0.44,
  h: 0.3,
  spines: 10,
};
var Cp = {
  at: [-0.22, 0.86, 0.36],
  w: 0.62,
  h: 0.4,
};
var wp = new _([
  new N(yp[0], 0.16, yp[2] - 0.05),
  new N(yp[0] - 0.12, 0.12, yp[2] - 0.3),
  new N(X.x1 + 0.24, 0.12, -0.3),
  new N(X.x1 + 0.02, 0.18, -0.44),
]);
function Tp() {
  return [
    E(new k(1.05, vp, 0.95), ["soil", "light"], {
      at: [0.45, vp / 2, 0.38],
    }),
    E(new k(1, vp * 0.8, 1), ["stone", "light"], {
      at: [xp, vp * 0.4, X.z0 + 0.5],
    }),
    E(new k(0.34, vp * 0.8, 0.5), ["stone", "base"], {
      at: [xp, vp * 0.4, 0.17],
    }),
  ];
}
function Ep() {
  let e = ["iron", "base"];
  let [t, n, r] = Y.pivot;
  let [i, a, o] = Y.crank;
  let s = [
    E(new k(0.86, 0.07, 0.3), ["iron", "dark"], {
      at: [0.5, 0.095, r],
    }),
    E(D(0.2, 0.2, 0.2, 0.03), ["roof", "dark"], {
      at: [i, a - 0.06, o],
    }),
    E(new k(0.06, 0.06, 0.06), ["brass", "base"], {
      at: [t, n, r],
    }),
    E(new P(0.06, 0.07, 0.22, 6), e, {
      at: [yp[0], 0.16999999999999998, yp[2]],
    }),
    E(new k(0.2, 0.05, 0.05), e, {
      at: [yp[0], 0.22, yp[2]],
    }),
    ...[-1, 1].map((e) =>
      E(new P(0.04, 0.04, 0.015, 6), ["brass", "base"], {
        at: [yp[0] + e * 0.1, 0.22, yp[2]],
        rot: [0, 0, Math.PI / 2],
      }),
    ),
    E(new P(0.17, 0.17, 0.42, 8), ["stone", "light"], {
      at: [0.82, 0.27, -0.32],
    }),
    E(new P(0.18, 0.18, 0.04, 8), ["roof", "base"], {
      at: [0.82, 0.5, -0.32],
    }),
  ];
  for (let i of [-1, 1])
    for (let a of [-0.16, 0.14])
      s.push(
        me(
          new N(t + a, 0.13, r + i * 0.13),
          new N(t, n - 0.02, r + i * 0.035),
          0.035,
          e,
        ),
      );
  return s;
}
function Dp() {
  let e = X.x1 - X.x0;
  let t = X.z1 - X.z0;
  let n = (X.z0 + X.z1) / 2;
  let [r, i, a] = Sp.at;
  let o = X.x1 - 0.2;
  let s = ["iron", "base"];
  return {
    body: [
      E(new k(e + 0.06, 0.08, t + 0.06), ["stone", "base"], {
        at: [xp, 0.04, n],
      }),
      E(
        new k(e, X.wall, t),
        (e, { centroid: t }) => ["cream", t.y > 0.55 ? "light" : "base"],
        {
          at: [xp, X.wall / 2 + 0.04, n],
        },
      ),
      ...[X.x0, X.x1].map((e) =>
        E(new k(0.08, X.wall, 0.08), ["stone", "light"], {
          at: [e, X.wall / 2 + 0.04, bp],
        }),
      ),
      E(new k(e + 0.12, 0.06, t + 0.12), ["stone", "light"], {
        at: [xp, X.wall + 0.07, n],
      }),
      E(
        st(e + 0.14, t + 0.2, 0.4),
        (e, { normal: t }) =>
          Math.abs(t.x) > 0.7 ? ["stone", "light"] : ["iron", "light"],
        {
          at: [xp, X.wall + 0.1, n],
        },
      ),
      E(new k(Sp.w, Sp.h, 0.02), ["wood-dark", "dark"], {
        at: [r, i, a + 0.005],
      }),
      ...[-1, 1].map((e) =>
        E(new k(Sp.w + 0.08, 0.04, 0.05), ["wood-dark", "base"], {
          at: [r, i + (e * (Sp.h + 0.04)) / 2, a + 0.02],
        }),
      ),
      ...[-1, 1].map((e) =>
        E(new k(0.04, Sp.h, 0.05), ["wood-dark", "base"], {
          at: [r + (e * (Sp.w + 0.04)) / 2, i, a + 0.02],
        }),
      ),
      E(new k(Sp.w, 0.025, 0.04), ["wood", "base"], {
        at: [r, i - 0.1, a + 0.02],
      }),
      E(new k(0.22, 0.42, 0.03), ["wood-dark", "base"], {
        at: [o, 0.29, bp + 0.01],
      }),
      E(new k(0.3, 0.05, 0.12), ["stone", "light"], {
        at: [o, 0.06, bp + 0.06],
      }),
      E(new k(0.03, 0.03, 0.1), s, {
        at: [o + 0.17, 0.58, bp + 0.05],
      }),
      E(new Te(0.03), ["brass", "base"], {
        at: [o + 0.17, 0.66, bp + 0.09],
      }),
    ],
    window: [
      E(new k(0.06, 0.08, 0.06), ["lantern", "base"], {
        at: [o + 0.17, 0.6, bp + 0.09],
      }),
    ],
  };
}
function Op() {
  let [e, t, n] = Cp.at;
  let r = ["wood-dark", "base"];
  return [
    ...[-1, 1].map((i) =>
      E(new k(0.05, t, 0.05), r, {
        at: [e + i * (Cp.w / 2 - 0.04), t / 2, n - 0.03],
      }),
    ),
    E(D(Cp.w + 0.06, Cp.h + 0.06, 0.05, 0.015), r, {
      at: [e, t, n - 0.03],
    }),
    E(new k(Cp.w - 0.02, Cp.h - 0.02, 0.01), ["sky-indigo", "base"], {
      at: [e, t, n],
    }),
  ];
}
function kp() {
  let e = Dp();
  let t = ["iron", "base"];
  let n = O([
    E(new k(Y.head + Y.tail + 0.06, 0.07, 0.06), ["roof", "base"], {
      at: [(Y.tail - Y.head) / 2, 0, 0],
    }),
    E(
      Ye([
        new N(-Y.head + 0.02, 0.1, -0.05),
        new N(-Y.head + 0.02, -0.18, -0.05),
        new N(-Y.head - 0.09, 0.05, -0.05),
        new N(-Y.head - 0.1, -0.08, -0.05),
        new N(-Y.head + 0.02, 0.1, 0.05),
        new N(-Y.head + 0.02, -0.18, 0.05),
        new N(-Y.head - 0.09, 0.05, 0.05),
        new N(-Y.head - 0.1, -0.08, 0.05),
      ]),
      ["roof", "dark"],
    ),
    E(new k(0.05, 0.05, 0.2), t, {
      at: [Y.tail, -0.03, 0],
    }),
  ]);
  let r = O([
    E(new k(0.05, Y.crankRadius + 0.1, 0.04), t, {
      at: [0, -(Y.crankRadius - 0.1) / 2 - 0.05, 0.12],
    }),
    E(D(0.16, 0.1, 0.06, 0.02), ["iron", "dark"], {
      at: [0, -Y.crankRadius - 0.02, 0.12],
    }),
    E(new k(0.05, Y.crankRadius + 0.1, 0.04), t, {
      at: [0, -(Y.crankRadius - 0.1) / 2 - 0.05, -0.12],
    }),
    E(D(0.16, 0.1, 0.06, 0.02), ["iron", "dark"], {
      at: [0, -Y.crankRadius - 0.02, -0.12],
    }),
  ]);
  return {
    body: O([
      ...Tp(),
      ...Ep(),
      ...e.body,
      ...Op(),
      m(wp, 0.025, ["iron", "light"], 10, 4),
      E(Pe(41, [0.13, 0.08, 0.11]), ["stone", "base"], {
        at: [0.92, 0.09, 0.68],
      }),
    ]),
    window: O(e.window),
    beam: n,
    crank: r,
    rod: E(new k(0.025, 1, 0.025), t, {
      at: [0, 0.5, 0],
    }),
    spark: E(new k(1, 1, 1), ["snow", "light"]),
    lamp: {
      at: [X.x1 - 0.03, 0.55, bp + 0.4],
      radius: 1.1,
    },
  };
}
function Ap(e) {
  let t = (e / Y.period) * Math.PI * 2;
  return {
    nod: Y.nod * Math.sin(t),
    crank: t,
  };
}
var jp = {
  cycle: 10,
  spines: [0.4, 4.2],
  wave: [3.6, 5.6],
  bars: [5.4, 7],
  fade: 0.6,
  hold: 8,
};
var Mp = {
  count: 5,
  travel: 2.2,
  size: 0.05,
};
function Np(e, t) {
  let n = (e / Mp.travel + t / Mp.count) % 1;
  return {
    u: Math.min(1, n / 0.92),
    scale: n < 0.92 ? 1 : 1 - (n - 0.92) / 0.08,
  };
}
var Pp = (e, [t, n]) => Math.min(1, Math.max(0, (e - t) / (n - t)));
function Fp(e) {
  let t = ((e % jp.cycle) + jp.cycle) % jp.cycle;
  let n = Math.min(1, (jp.cycle - t) / jp.fade);
  return {
    spines: Pp(t, jp.spines) * Sp.spines,
    wave: Pp(t, jp.wave),
    bars: Pp(t, jp.bars),
    fade: n,
  };
}
function Ip(e) {
  let t = e / 10;
  return [
    t - 0.5,
    0.1 +
      0.22 *
        Math.sin(t * Math.PI * 4 - 0.6) *
        (0.75 + 0.25 * Math.cos(t * Math.PI)),
  ];
}
var Lp = [0.45, 0.7, 0.55, 0.9, 0.65, 0.8];
var Rp = [
  ["lantern", "base"],
  ["teal", "light"],
  ["petal", "base"],
  ["sunflower", "base"],
  ["cream", "light"],
  ["roof", "light"],
];
var zp = Mp.count;
var Bp = zp + Sp.spines;
var Vp = Bp + 11 - 1;
var Hp = Vp + Lp.length;
var Up = 0.22;
var Wp = new N(0, 1, 0);
var Gp = new N(0, 0, 1);
function Lab({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useRef(null);
  let s = React.useRef(null);
  let c = React.useRef(null);
  let l = React.useMemo(() => kp(), []);
  jc([l.body, l.window, l.beam, l.crank, l.rod, l.spark]);
  Nc(t, r, [l.lamp]);
  let u = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      a: new N(),
      b: new N(),
      s: new N(),
      c: new S(),
      lit: new S(),
    }),
    [],
  );
  let f = React.useRef({
    shown: true,
    at: -1,
  });
  let p = (e) => {
    let { nod: t, crank: n } = Ap(e);
    let [r, c, l] = Y.pivot;
    let [d, f, p] = Y.crank;
    i.current && (i.current.rotation.z = -t);
    a.current && (a.current.rotation.z = -n);
    let { a: m, b: h, q: g } = u;
    let _ = (e) => {
      if (!e) return;
      let t = h.clone().sub(m);
      e.position.copy(m);
      e.quaternion.copy(g.setFromUnitVectors(Wp, t.clone().normalize()));
      e.scale.set(1, t.length(), 1);
    };
    m.set(
      d + Math.sin(n) * Y.crankRadius * 0.8,
      f - Math.cos(n) * Y.crankRadius * 0.8,
      p + 0.16,
    );
    h.set(r + Math.cos(t) * Y.tail, c - Math.sin(t) * Y.tail - 0.03, l + 0.16);
    _(o.current);
    let v = r - Math.cos(t) * (Y.head + 0.05);
    let y = c + Math.sin(t) * (Y.head + 0.05) - 0.14;
    m.set(v, 0.25, l);
    h.set(v, Math.max(0.3, y), l);
    _(s.current);
  };
  let m = (e, t, n) => {
    let { m: r, q: i, p: a, s: o, c: s, lit: c } = u;
    i.identity();
    let l = Fp(t);
    let f = (t) =>
      e.setMatrixAt(t, r.compose(a.set(0, 0, 0), i, o.setScalar(0)));
    for (let s = 0; s < Mp.count; s++) {
      if (!n) {
        f(s);
        continue;
      }
      let c = Np(t, s);
      wp.getPoint(c.u, a);
      a.setY(a.y + 0.035);
      e.setMatrixAt(s, r.compose(a, i, o.setScalar(Mp.size * c.scale)));
    }
    let [p, m, h] = Sp.at;
    for (let t = 0; t < Sp.spines; t++) {
      let u = 0.13 + ((t * 37) % 5) * 0.012;
      let f = p - Sp.w / 2 + 0.035 + t * ((Sp.w - 0.07) / (Sp.spines - 1));
      e.setMatrixAt(
        zp + t,
        r.compose(
          a.set(f, m - 0.0875 + u / 2, h + 0.02),
          i,
          o.set(0.032, u, 0.03),
        ),
      );
      let [g, _] = Rp[(t * 5) % Rp.length];
      d(g, _, c);
      let v = n ? Math.min(1, Math.max(0, l.spines - t)) * l.fade : 0;
      e.setColorAt(zp + t, s.copy(c).multiplyScalar(Up + 0.78 * v));
    }
    let [g, _, v] = Cp.at;
    let y = Cp.w * 0.82;
    let b = Cp.h * 0.82;
    for (let t = 0; t < 10; t++) {
      let [s, c] = Ip(t);
      let [u, d] = Ip(t + 1);
      let p = n ? Math.min(1, Math.max(0, l.wave * 10 - t)) * l.fade : 0;
      if (p <= 0) {
        f(Bp + t);
        continue;
      }
      let m = g + s * y;
      let h = _ + c * b;
      let ee = (u - s) * y * p;
      let te = (d - c) * b * p;
      let ne = Math.hypot(ee, te);
      i.setFromAxisAngle(Gp, Math.atan2(te, ee));
      e.setMatrixAt(
        Bp + t,
        r.compose(
          a.set(m + ee / 2, h + te / 2, v + 0.012),
          i,
          o.set(ne + 0.012, 0.016, 0.01),
        ),
      );
      i.identity();
    }
    let ee = _ - b / 2;
    Lp.forEach((t, s) => {
      let c = n ? t * b * 0.42 * l.bars * l.fade : 0;
      if (c <= 0.002) {
        f(Vp + s);
        return;
      }
      let u = g - y / 2 + (s + 0.5) * (y / Lp.length);
      e.setMatrixAt(
        Vp + s,
        r.compose(
          a.set(u, ee + c / 2, v + 0.012),
          i,
          o.set(y / Lp.length - 0.03, c, 0.01),
        ),
      );
    });
    e.instanceMatrix.needsUpdate = true;
    e.instanceColor.needsUpdate = true;
  };
  return (
    React.useLayoutEffect(() => {
      let e = c.current;
      if (!e) return;
      let r = new S();
      for (let t = 0; t < Mp.count; t++)
        e.setColorAt(t, d("lantern", "base", r));
      for (let t = 0; t < Sp.spines; t++) e.setColorAt(zp + t, r);
      for (let t = 0; t < 10; t++) e.setColorAt(Bp + t, d("teal", "light", r));
      Lp.forEach((t, n) =>
        e.setColorAt(Vp + n, d(n % 2 ? "sunflower" : "lantern", "base", r)),
      );
      let i = n ? t.storyTime : jp.hold;
      m(e, i, t.pose.story);
      p(i);
      f.current = {
        shown: t.pose.story,
        at: i,
      };
    }, []),
    A(() => {
      let e = c.current;
      if (!e) return;
      let r = t.pose.story;
      let i = n ? t.storyTime : jp.hold;
      let a = f.current;
      (r !== a.shown || (t.storyOn && i !== a.at)) &&
        ((a.shown = r), (a.at = i), m(e, i, r), p(i));
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: l.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: l.window,
          material: e.window,
        }),
        jsxRuntime.jsx("group", {
          ref: i,
          position: Y.pivot,
          children: jsxRuntime.jsx("mesh", {
            geometry: l.beam,
            material: e.body,
            receiveShadow: true,
          }),
        }),
        jsxRuntime.jsx("group", {
          ref: a,
          position: Y.crank,
          children: jsxRuntime.jsx("mesh", {
            geometry: l.crank,
            material: e.body,
            receiveShadow: true,
          }),
        }),
        jsxRuntime.jsx("mesh", {
          ref: o,
          geometry: l.rod,
          material: e.body,
        }),
        jsxRuntime.jsx("mesh", {
          ref: s,
          geometry: l.rod,
          material: e.body,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: c,
          args: [l.spark, e.glow, Hp],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var qp = 3;
function PostOffice({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useMemo(() => tl(), []);
  let s = React.useMemo(() => Fc(), []);
  return (
    jc([o.body, o.window, o.glow, s.body, s.prop, s.light]),
    Nc(t, r, o.lamps),
    A((e, r) => {
      let o = i.current;
      if (o) {
        let e = nl.parked;
        o.visible = e > 0.001;
        o.scale.setScalar(Math.max(0.001, e * e * (3 - 2 * e)));
      }
      a.current &&
        n &&
        t.pose.story &&
        (a.current.rotation.z += qp * Math.min(r, 0.1));
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: o.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: o.window,
          material: e.window,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: o.glow,
          material: e.glow,
        }),
        jsxRuntime.jsxs("group", {
          ref: i,
          position: Xc,
          "rotation-y": Math.PI,
          children: [
            jsxRuntime.jsx("mesh", {
              geometry: s.body,
              material: e.body,
            }),
            jsxRuntime.jsx("mesh", {
              ref: a,
              geometry: s.prop,
              material: e.body,
              position: s.propAt,
            }),
            jsxRuntime.jsx("mesh", {
              geometry: s.light,
              material: e.glow,
            }),
          ],
        }),
      ],
    })
  );
}
var Yp = {
  at: [0.705, 0, 0.06],
  length: 1.56,
  width: 0.84,
  net: 0.36,
};
var Xp = 0.62;
var Z = {
  x0: -1.46,
  x1: -0.36,
  z0: -0.78,
  z1: 0.06,
  wall: 0.72,
};
var Zp = 0.07;
var Qp = Zp * 2;
var $p = 0.42;
var em = (Z.x0 + Z.x1) / 2;
var tm = {
  at: [em, 0.56, Z.z1],
  w: 0.62,
  h: 0.36,
};
var nm = [
  {
    x: -0.2,
    paint: ["brass", "light"],
    ribbon: ["roof", "base"],
  },
  {
    x: 0,
    paint: ["snow", "base"],
    ribbon: ["teal", "base"],
  },
  {
    x: 0.2,
    paint: ["wood", "base"],
    ribbon: ["petal", "base"],
  },
];
var rm = tm.at[1] - 0.06;
function im() {
  let [e, , t] = Yp.at;
  let n = Yp.length;
  let r = Yp.width;
  let i = ["snow", "light"];
  return [
    E(new k(n + 0.24, 0.04, r + 0.24), ["sand", "light"], {
      at: [e, 0.02, t],
    }),
    ...[-1, 1].map((a) =>
      E(new k(n, 0.006, 0.025), i, {
        at: [e, 0.043, t + (a * r) / 2],
      }),
    ),
    ...[-1, 1].map((a) =>
      E(new k(0.025, 0.006, r), i, {
        at: [e + (a * n) / 2, 0.043, t],
      }),
    ),
    ...[-1, 1].map((n) =>
      E(new P(0.022, 0.026, Yp.net + 0.06, 6), ["wood-dark", "base"], {
        at: [e, (Yp.net + 0.06) / 2 + 0.02, t + n * (r / 2 + 0.08)],
      }),
    ),
    E(new k(0.012, 0.15, r + 0.14), ["iron", "base"], {
      at: [e, Yp.net - 0.08, t],
    }),
    E(new k(0.02, 0.025, r + 0.16), i, {
      at: [e, Yp.net, t],
    }),
  ];
}
function am() {
  let e = Z.x1 - Z.x0;
  let t = ["stone", "light"];
  let [n, r, i] = tm.at;
  let a = Qp + Z.wall;
  return {
    body: [
      E(new k(e + 0.22, Zp, $p - Z.z0 + 0.3), ["stone", "base"], {
        at: [em, Zp / 2, ($p + Z.z0) / 2 + 0.06],
      }),
      E(new k(e + 0.1, Zp, $p - Z.z0 + 0.16), t, {
        at: [em, Zp * 1.5, ($p + Z.z0) / 2 + 0.04],
      }),
      E(
        new k(e, Z.wall, Z.z1 - Z.z0),
        (e, { centroid: t }) => ["cream", t.y < 0.26 ? "base" : "light"],
        {
          at: [em, Qp + Z.wall / 2, (Z.z0 + Z.z1) / 2],
        },
      ),
      ...[0.16, 0.52, 0.88, 1.24].map((e) =>
        E(new P(0.05, 0.06, Z.wall, 6), t, {
          at: [Z.x0 - 0.12 + e * 1.02, Qp + Z.wall / 2, 0.37],
        }),
      ),
      E(D(e + 0.16, 0.1, $p - Z.z0 + 0.1, 0.02), t, {
        at: [em, a + 0.05, ($p + Z.z0) / 2],
      }),
      E(
        st($p - Z.z0 + 0.12, e + 0.2, 0.3),
        (e, { normal: t }) =>
          Math.abs(t.z) > 0.7 ? ["cream", "light"] : ["roof", "base"],
        {
          at: [em, a + 0.1, ($p + Z.z0) / 2],
          rot: [0, Math.PI / 2, 0],
        },
      ),
      E(new P(0.05, 0.07, 0.04, 6), ["brass", "dark"], {
        at: [em, a + 0.43, 0.44],
      }),
      E(new de(0.075, 0.13, 6), ["brass", "light"], {
        at: [em, a + 0.52, 0.44],
        rot: [Math.PI, 0, 0],
      }),
      ...[-1, 1].map((e) =>
        E(new k(0.025, 0.07, 0.025), ["brass", "base"], {
          at: [em + e * 0.085, a + 0.53, 0.44],
        }),
      ),
      E(new k(tm.w, tm.h, 0.02), ["sky-indigo", "base"], {
        at: [n, r, i + 0.005],
      }),
      ...[-1, 1].map((e) =>
        E(new k(tm.w + 0.08, 0.04, 0.05), t, {
          at: [n, r + (e * (tm.h + 0.04)) / 2, i + 0.02],
        }),
      ),
      ...[-1, 1].map((e) =>
        E(new k(0.04, tm.h, 0.05), t, {
          at: [n + (e * (tm.w + 0.04)) / 2, r, i + 0.02],
        }),
      ),
      ...nm.flatMap((e) => [
        E(new P(0.065, 0.065, 0.02, 8), e.paint, {
          at: [n + e.x, rm, i + 0.03],
          rot: [Math.PI / 2, 0, 0],
        }),
        E(new k(0.05, 0.14, 0.01), e.ribbon, {
          at: [n + e.x, rm + 0.12, i + 0.022],
        }),
      ]),
    ],
    window: [-1, 1].map((e) =>
      E(new k(0.06, 0.09, 0.06), ["lantern", "base"], {
        at: [n + e * (tm.w / 2 + 0.16), r + 0.12, i + 0.05],
      }),
    ),
  };
}
function om() {
  let e = am();
  return {
    body: O([...im(), ...e.body]),
    window: O(e.window),
    ball: E(new _e(0.035, 0), ["sunflower", "light"]),
    glint: O([
      E(new k(1, 0.12, 0.02), ["snow", "light"]),
      E(new k(0.12, 1, 0.02), ["snow", "light"]),
      E(new Te(0.16), ["snow", "light"]),
    ]),
    lamp: {
      at: [tm.at[0], 0.5, 0.9199999999999999],
      radius: 1.2,
    },
  };
}
var sm = {
  hit: 1.25,
  reach: 0.42,
  apex: 0.88,
  hop: 0.07,
  hopTime: 0.32,
  spread: 0.22,
};
var cm = [Yp.at[0] - 0.46, Yp.at[0] + 0.46];
function lm(e) {
  let t = ot(1e3 + Math.max(0, Math.floor(e)));
  return Yp.at[2] + (t() * 2 - 1) * sm.spread;
}
var um = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - 2 * t);
};
function dm(e) {
  let t = Math.max(0, Math.floor(e / sm.hit));
  let n = Math.max(0, e / sm.hit - t);
  let r = t % 2;
  let i = 1 - r;
  let a = lm(t);
  let o = lm(t + 1);
  let s = cm[r] + (r === 0 ? 0.06 : -0.06);
  let c = cm[i] + (i === 0 ? 0.06 : -0.06);
  let l = sm.reach + 4 * (sm.apex - sm.reach) * n * (1 - n);
  return {
    ball: [s + (c - s) * n, l, a + (o - a) * n],
    players: [0, 1].map((n) => {
      let i = n === r ? t : t - 1;
      let a = i + 2;
      let o = i * sm.hit;
      let s = lm(i < 0 ? a : i);
      let c = s + (lm(a) - s) * um((e - o - 0.2) / (sm.hit * 2 - 0.5));
      let l = Math.min(Math.abs(e - o), Math.abs(e - a * sm.hit));
      return {
        z: c,
        hop:
          l < sm.hopTime / 2
            ? sm.hop * Math.cos((l / sm.hopTime) * Math.PI)
            : 0,
        hitting: l < sm.hopTime / 2,
      };
    }),
  };
}
var fm = {
  every: 2.4,
  flash: 0.45,
};
function pm(e, t) {
  let n = (e + t * (fm.every / nm.length)) % fm.every;
  return n < fm.flash ? Math.sin((n / fm.flash) * Math.PI) : 0;
}
var mm = {
  ready: 0.35,
  hit: 2.7,
};
var hm = 0.15;
var gm = new N(0, 0, 1);
function TrophyHall({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = [React.useRef(null), React.useRef(null)];
  let o = [React.useRef(null), React.useRef(null)];
  let s = React.useRef(null);
  let c = React.useMemo(() => om(), []);
  let l = React.useMemo(
    () => [ct(["teal", "base"]), ct(["petal", "base"])],
    [],
  );
  jc([c.body, c.window, c.ball, c.glint, ...l.flatMap((e) => [e.body, e.arm])]);
  Nc(t, r, [c.lamp]);
  let u = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      p: new N(),
      s: new N(),
    }),
    [],
  );
  let d = React.useRef({
    at: -1,
    shown: true,
  });
  return (
    A(() => {
      let e = t.pose.story;
      let r = n ? t.storyTime : 0;
      let c = d.current;
      if (e === c.shown && (!t.storyOn || r === c.at) && c.at >= 0) return;
      c.shown = e;
      c.at = r;
      let l = dm(r);
      let f = t.pose.figures;
      a.forEach((e, t) => {
        let r = e.current;
        if (!r) return;
        let i = l.players[t];
        r.visible = f > 0.001;
        r.position.set(cm[t], i.hop, i.z);
        r.scale.setScalar(Xp * Math.max(0.001, f));
        let a = o[t].current;
        a && (a.rotation.z = i.hitting || !n ? mm.hit : mm.ready);
      });
      i.current && ((i.current.visible = e), i.current.position.set(...l.ball));
      let p = s.current;
      if (p) {
        let { m: t, q: i, p: a, s: o } = u;
        nm.forEach((s, c) => {
          let l = e && n ? pm(r, c) : 0;
          i.setFromAxisAngle(gm, 0.4 + r * 0.8);
          p.setMatrixAt(
            c,
            t.compose(
              a.set(tm.at[0] + s.x + 0.035, rm + 0.035, tm.at[2] + 0.05),
              i,
              o.setScalar(hm * l),
            ),
          );
        });
        p.instanceMatrix.needsUpdate = true;
      }
    }),
    jsxRuntime.jsxs("group", {
      ref: r,
      children: [
        jsxRuntime.jsx("mesh", {
          geometry: c.body,
          material: e.body,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("mesh", {
          geometry: c.window,
          material: e.window,
        }),
        l.map((t, n) =>
          jsxRuntime.jsxs(
            "group",
            {
              ref: a[n],
              "rotation-y": n === 0 ? Math.PI / 2 : -Math.PI / 2,
              visible: false,
              children: [
                jsxRuntime.jsx("mesh", {
                  geometry: t.body,
                  material: e.body,
                }),
                jsxRuntime.jsx("mesh", {
                  ref: o[n],
                  geometry: t.arm,
                  material: e.body,
                  position: t.shoulder,
                  "rotation-z": mm.ready,
                }),
              ],
            },
            n,
          ),
        ),
        jsxRuntime.jsx("mesh", {
          ref: i,
          geometry: c.ball,
          material: e.body,
          visible: false,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: s,
          args: [c.glint, e.glow, nm.length],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var vm = 0.14;
var ym = {
  r: 0.72,
  h: 1.1,
};
var bm = vm + ym.h;
var xm = ym.r * Math.cos(Math.PI / 12);
var Sm = {
  at: [0, 0.68, xm + 0.1],
  r: 0.36,
  depth: 0.12,
};
var Cm = [Sm.r + 0.04, Sm.at[1], Sm.at[2]];
var wm = {
  length: 1.5,
  far: 0.85,
  tilt: 0.32,
  opacity: 0.2,
};
function Tm() {
  let e = new P(wm.far, Sm.r, wm.length, 12, 1, true);
  return (
    e.translate(0, wm.length / 2, 0),
    e.rotateX(Math.PI / 2 + wm.tilt),
    e
  );
}
function Em() {
  let e = [0, Math.PI / 12, 0];
  return [
    E(
      new P(0.88, 0.9, vm, 12),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "dark"],
      {
        at: [0, vm / 2, 0],
        rot: e,
      },
    ),
    E(
      new P(ym.r, ym.r + 0.02, ym.h, 12, 4),
      (e, { centroid: t, normal: n }) =>
        Math.abs(n.y) > 0.7
          ? ["stone", "base"]
          : [
              "stone",
              Math.floor((t.y - vm) / (ym.h / 4)) % 2 ? "base" : "light",
            ],
      {
        at: [0, vm + ym.h / 2, 0],
        rot: e,
      },
    ),
    E(new P(ym.r + 0.03, ym.r + 0.03, 0.07, 12), ["brass", "base"], {
      at: [0, bm + 0.02, 0],
      rot: e,
    }),
    E(new P(0.26, ym.r + 0.04, 0.42, 12), ["stone", "light"], {
      at: [0, bm + 0.26, 0],
      rot: e,
    }),
    E(new P(0.28, 0.28, 0.05, 12), ["brass", "base"], {
      at: [0, bm + 0.49, 0],
      rot: e,
    }),
    E(new Te(0.09), ["brass", "light"], {
      at: [0, bm + 0.6, 0],
    }),
  ];
}
function Dm() {
  let [e, t, n] = Sm.at;
  let r = Sm.r + 0.02;
  let i = Sm.r + 0.13;
  let a = xm - 0.06;
  let o = n + Sm.depth / 2 + 0.03;
  let s = [
    new He(r, a),
    new He(i, a),
    new He(i, o),
    new He(r, o),
    new He(r, a),
  ];
  return [
    E(
      new y(s, 16),
      (e, { normal: t }) =>
        t.z > 0.7 ? ["stone", "light"] : ["stone", "dark"],
      {
        at: [e, t, 0],
        rot: [Math.PI / 2, 0, 0],
      },
    ),
    E(new P(r + 0.015, r + 0.015, 0.02, 16, 1, true), ["brass", "base"], {
      at: [e, t, o - 0.01],
      rot: [Math.PI / 2, 0, 0],
    }),
    E(new k(0.1, 0.34, 0.14), ["iron", "base"], {
      at: [Cm[0] + 0.03, t, n],
    }),
  ];
}
function Om() {
  let e = ["brass", "base"];
  let t = Sm.depth / 2;
  let n = [
    E(
      new P(Sm.r, Sm.r, Sm.depth, 16),
      (e, { normal: t }) =>
        t.z > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        rot: [Math.PI / 2, 0, 0],
      },
    ),
    E(new P(0.07, 0.07, 0.06, 8), e, {
      at: [0, 0, t + 0.06],
      rot: [Math.PI / 2, 0, 0],
    }),
  ];
  for (let r = 0; r < 8; r++) {
    let i = (r * Math.PI) / 4;
    let a = Sm.r - 0.05;
    n.push(
      E(new k(0.035, 0.035, 0.03), ["iron", "base"], {
        at: [Math.cos(i) * a, Math.sin(i) * a, t + 0.01],
      }),
    );
    let o = 0.2;
    let s = 2 * o * Math.sin(Math.PI / 8);
    n.push(
      E(new k(s + 0.02, 0.03, 0.03), e, {
        at: [
          Math.cos(i + Math.PI / 8) * o * Math.cos(Math.PI / 8),
          Math.sin(i + Math.PI / 8) * o * Math.cos(Math.PI / 8),
          t + 0.09,
        ],
        rot: [0, 0, i + Math.PI / 8 + Math.PI / 2],
      }),
    );
    r % 2 == 0 &&
      n.push(
        E(new k(o, 0.025, 0.025), e, {
          at: [(Math.cos(i) * o) / 2, (Math.sin(i) * o) / 2, t + 0.09],
          rot: [0, 0, i],
        }),
      );
  }
  return O(n);
}
function km() {
  let [e, t] = Sm.at;
  return {
    body: O([...Em(), ...Dm()]),
    door: Om(),
    inner: E(new P(Sm.r + 0.02, Sm.r + 0.02, 0.02, 16), ["lantern", "light"], {
      at: [e, t, xm + 0.01],
      rot: [Math.PI / 2, 0, 0],
    }),
    lamp: {
      at: [0, 0.35, xm + 0.9],
      radius: 2,
    },
  };
}
var Am = {
  unscrew: 0.95,
  swing: 0.9,
  close: 1.2,
  turns: 1.25,
  push: 0.16,
  swingDeg: 105,
};
var jm = (e) => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - 2 * t);
};
function Mm(e) {
  let t = Am.unscrew / (Am.unscrew + Am.swing);
  let n = jm(e / t);
  let r = jm((e - t) / (1 - t));
  return {
    spin: n * Am.turns * Math.PI * 2,
    push: n * Am.push,
    swing: r * ((Am.swingDeg * Math.PI) / 180),
    spill: jm((e - t * 0.8) / (1 - t * 0.8)),
  };
}
function Office({ look: e, rt: t, animate: n }) {
  let r = React.useRef(null);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let o = React.useRef(null);
  let s = React.useMemo(() => km(), []);
  let c = React.useMemo(() => Tm(), []);
  let l = React.useMemo(
    () =>
      new Ce({
        color: d("lantern", "light"),
        transparent: true,
        opacity: 0,
        blending: 2,
        depthWrite: false,
        side: 2,
      }),
    [],
  );
  jc([s.body, s.door, s.inner, c, l]);
  let [u] = Nc(t, r, [s.lamp]);
  let f = React.useRef(new pr());
  A((e, r) => {
    let s = t.present && t.pose.story;
    let c = Mm(
      f.current.step(Math.min(r, 0.1), s, Am.unscrew + Am.swing, Am.close, !n),
    );
    i.current && (i.current.rotation.y = c.swing);
    a.current &&
      ((a.current.position.z = c.push), (a.current.rotation.z = c.spin));
    Mc(u, c.spill);
    let l = o.current;
    if (l) {
      let e = wm.opacity * c.spill * t.pose.lights;
      l.material.opacity = e;
      l.visible = e > 0.005;
    }
  });
  let [p, m, h] = Sm.at;
  return jsxRuntime.jsxs("group", {
    ref: r,
    children: [
      jsxRuntime.jsx("mesh", {
        geometry: s.body,
        material: e.body,
        castShadow: true,
        receiveShadow: true,
      }),
      jsxRuntime.jsx("mesh", {
        geometry: s.inner,
        material: e.glow,
      }),
      jsxRuntime.jsx("group", {
        ref: i,
        position: Cm,
        children: jsxRuntime.jsx("group", {
          position: [p - Cm[0], m - Cm[1], h - Cm[2]],
          children: jsxRuntime.jsx("mesh", {
            ref: a,
            geometry: s.door,
            material: e.body,
            receiveShadow: true,
          }),
        }),
      }),
      jsxRuntime.jsx("mesh", {
        ref: o,
        geometry: c,
        material: l,
        position: [p, m, h - Sm.depth / 2],
        visible: false,
        renderOrder: 3,
      }),
    ],
  });
}
var Pm = {
  homeStation: Station,
  cottage: Cottage,
  campusHall: CampusHall,
  studio: Studio,
  office: Office,
  tower: Tower,
  lab: Lab,
  yard: Yard,
  observatory: Observatory,
  trophyHall: TrophyHall,
  galleryHouse: GalleryHouse,
  postOffice: PostOffice,
};
function Fm(e, t, n) {
  return Kn(e, t, n);
}
function Im(e, t) {
  e.traverse((e) => {
    let n = e;
    n.isMesh &&
      (n.userData.caster === void 0 && (n.userData.caster = n.castShadow),
      (n.castShadow = t && n.userData.caster === true));
  });
}
var Lm = new Ce({
  visible: false,
});
var Rm = new Ce({
  color: d("sunflower", "light"),
  wireframe: true,
});
var zm = {
  lift: 0.32,
  stiffness: 320,
  damping: 14,
};
var Bm = 0.05;
var Vm = Of;
var Hm = (e) =>
  e.intersections.some((e) => e.object.userData.tapTarget === true);
function Building({ spot: e, showHitBox: t, animate: n }) {
  let r = Pn(e.stopId);
  let i = lr(e.stopId);
  let a = Pm[e.kind];
  let o = Nn(e.kind);
  let s = Wn[e.kind][1];
  let [c, l] = React.useState(false);
  let u = React.useRef(false);
  let d = React.useRef(null);
  let f = React.useRef({
    x: 0,
    v: 0,
  });
  let p = React.useRef(null);
  let [m, h, g] = Wn[e.kind];
  return (
    ko(
      d,
      React.useMemo(
        () => e.position.clone().addScaledVector(e.up, h / 2),
        [e, h],
      ),
      Math.hypot(m, h, g) / 2 + zm.lift,
    ),
    React.useEffect(
      () => () => {
        u.current && Vm(-1);
      },
      [],
    ),
    A(({ camera: e, gl: t }, r) => {
      let a = d.current;
      if (!a) return;
      let o = Fm(i.centre, i.up, e.position);
      o !== p.current &&
        ((p.current = o), Im(a, o), (t.shadowMap.needsUpdate = true));
      let s = f.current;
      if (!n) ((s.x = 0), (s.v = 0));
      else {
        let e = c ? zm.lift : 0;
        let t = Math.min(r, 1 / 20) / 4;
        for (let n = 0; n < 4; n++)
          ((s.v += (zm.stiffness * (e - s.x) - zm.damping * s.v) * t),
            (s.x += s.v * t));
      }
      a.position.y = s.x - Bm;
      a.scale.setScalar(i.pose.scale);
    }),
    jsxRuntime.jsxs("group", {
      position: e.position,
      quaternion: e.quaternion,
      children: [
        jsxRuntime.jsx("group", {
          ref: d,
          position: [0, -0.05, 0],
          children: jsxRuntime.jsx(a, {
            spot: e,
            look: r,
            rt: i,
            animate: n,
          }),
        }),
        jsxRuntime.jsx("mesh", {
          position: [0, o.centreY, 0],
          material: t ? Rm : Lm,
          onPointerOver: (e) => {
            Hm(e) ||
              (e.stopPropagation(),
              u.current || ((u.current = true), l(true), Vm(1)));
          },
          onPointerOut: () => {
            u.current && ((u.current = false), l(false), Vm(-1));
          },
          onClick: (t) => {
            Hm(t) ||
              (t.stopPropagation(),
              t.delta > 6 ||
                useJourney
                  .getState()
                  .tapBuilding(e.stopId, e.id === e.stopId ? null : e.id));
          },
          children: jsxRuntime.jsx("boxGeometry", {
            args: o.size,
          }),
        }),
        jsxRuntime.jsx(wl, {
          text: e.label,
          stop: e.stopId,
          base: e.position,
          up: e.up,
          height: s + 0.75,
          hovered: c,
        }),
      ],
    })
  );
}
var Wm = Math.max(Ar.wake.total, Ar.wake.sleep) + 0.2;
function Gm({ animate: e }) {
  let t = s((e) => e.invalidate);
  let n = React.useRef(0);
  return (
    React.useEffect(() => {
      let e = useJourney.subscribe(() => t());
      let n = useLoader.subscribe(() => t());
      return () => {
        e();
        n();
      };
    }, [t]),
    A(({ camera: r }, i) => {
      let a = Math.min(i, 0.1);
      n.current += a;
      let o = n.current;
      let {
        visited: s,
        screen: c,
        destination: l,
        currentStop: u,
      } = useJourney.getState();
      let d = useLoader.getState().ready;
      let f = wt[x.getState().tier].storiesEverywhere;
      let p = false;
      for (let t of nr()) {
        let n = on.all || Tr(t.id, s);
        n !== t.awake && d && ((t.awake = n), (t.since = o));
        let i = o - t.since;
        i < Wm && (p = true);
        t.pose = t.awake ? kr(i, !e) : Er(i, !e);
        t.wake.uAwake.value = t.pose.colour;
        t.wake.uLights.value = t.pose.lights;
        t.present = c === "journey" && l === null && u === t.id;
        t.storyOn =
          t.pose.story && (f || t.id === u) && Kn(t.centre, t.up, r.position);
        t.storyOn && e && (t.storyTime += a);
        for (let e of t.glows) e.entry.level = t.pose.lights * e.gain;
      }
      Be(r.position);
      p && t();
    }, -0.5),
    null
  );
}
function Km() {
  let e = React.useMemo(() => {
    let e = Jn.platformHeight;
    return E(
      D(1, e, 1, 0.03),
      (e, { normal: t }) =>
        t.y > 0.7 ? ["stone", "light"] : ["stone", "base"],
      {
        at: [0, e / 2, 0],
      },
    );
  }, []);
  React.useEffect(() => () => e.dispose(), [e]);
  let t = React.useMemo(
    () =>
      yr.map(({ platform: e }) => {
        let t = new N(0, 1, 0).applyQuaternion(e.quaternion);
        let n = e.position.clone().addScaledVector(t, -0.04);
        return new T().compose(
          n,
          e.quaternion,
          new N(e.length, 1, Jn.platformWidth),
        );
      }),
    [],
  );
  return jsxRuntime.jsx(cl, {
    geometry: e,
    material: w,
    matrices: t,
    castShadow: true,
  });
}
var qm = new Ce({
  visible: false,
});
var Jm = (e) => e.stopPropagation();
function Ym() {
  return jsxRuntime.jsx("mesh", {
    material: qm,
    onPointerOver: Jm,
    onPointerMove: Jm,
    onClick: Jm,
    children: jsxRuntime.jsx("sphereGeometry", {
      args: [L.radius + 0.2, 32, 16],
    }),
  });
}
function Xm({ debug: e, animate: t }) {
  let n = xn((e) => e.hitBoxes) && e;
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      jsxRuntime.jsx(Gm, {
        animate: t,
      }),
      jsxRuntime.jsx(Km, {}),
      jsxRuntime.jsx(Sl, {}),
      yr
        .flatMap((e) => e.buildings)
        .map((e) =>
          jsxRuntime.jsx(
            Building,
            {
              spot: e,
              showHitBox: n,
              animate: t,
            },
            e.id,
          ),
        ),
      jsxRuntime.jsx(fl, {
        animate: t,
      }),
      jsxRuntime.jsx(sl, {
        animate: t,
      }),
      jsxRuntime.jsx(Ym, {}),
    ],
  });
}
var Zm = 32;
var Qm = {
  cls: 1,
  distance: Zm,
};
function $m() {
  let e = React.useMemo(() => xr(), []);
  let t = React.useMemo(() => _o(br(En, nn), Ka()), []);
  return (
    React.useEffect(() => () => e.dispose(), [e]),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx(wo, {
          chunked: Cc(),
          material: w,
          castShadow: true,
          receiveShadow: true,
          nearShadow: Qm,
        }),
        jsxRuntime.jsx(Eo, {
          geometry: e,
          material: w,
          chunked: t,
          castShadow: true,
          shadowDistance: Zm,
        }),
      ],
    })
  );
}
var eh = new T();
function th({ arch: e }) {
  let t = React.useRef(null);
  let n = React.useRef({
    serial: 0,
    geometry: null,
    matrix: new T(),
  });
  return (
    React.useEffect(() => () => n.current.geometry?.dispose(), []),
    A(({ gl: r }) => {
      let i = t.current;
      if (!i) return;
      let a = n.current;
      if (e.serial !== a.serial) {
        let t = or(En, nn, e.s, e.facing);
        a.geometry?.dispose();
        a.geometry = t.geometry;
        a.matrix = t.matrix;
        a.serial = e.serial;
        i.geometry = t.geometry;
      }
      let o = e.scale > 0.001 && a.geometry !== null;
      if (o) {
        let t = e.scale;
        i.matrix.multiplyMatrices(a.matrix, eh.makeScale(t, t, t));
        i.matrixWorldNeedsUpdate = true;
      }
      (o || i.visible) && (r.shadowMap.needsUpdate = true);
      i.visible = o;
    }),
    jsxRuntime.jsx("mesh", {
      ref: t,
      material: w,
      matrixAutoUpdate: false,
      visible: false,
      castShadow: true,
      receiveShadow: true,
      frustumCulled: false,
    })
  );
}
function nh() {
  let { trips: e } = ir();
  return jsxRuntime.jsx(jsxRuntime.Fragment, {
    children: e.arches.map((e, t) =>
      jsxRuntime.jsx(
        th,
        {
          arch: e,
        },
        t,
      ),
    ),
  });
}
function rh() {
  return jsxRuntime.jsx(wo, {
    chunked: Sc(),
    material: w,
    castShadow: true,
    receiveShadow: true,
  });
}
var Q = {
  stripes: 10,
  rows: 4,
  boundary: 36,
  rope: 0.05,
  lift: {
    field: 0.02,
    rope: 0.032,
    pitch: 0.04,
  },
  pitch: {
    length: 0.9,
    width: 0.17,
  },
  stumps: 0.42,
  sightscreen: {
    gap: 0.3,
    width: 0.9,
    height: 0.34,
    raised: 0.09,
  },
  pavilion: {
    u: 0.35,
    out: 0.45,
  },
  scoreboard: {
    u: -1.3,
    out: 0.35,
  },
};
var ih = [
  ["meadow", "base"],
  ["moss", "light"],
];
function ah() {
  let e = gn.long;
  let t = [-e, e];
  for (let n = 1; n < Q.stripes; n++) t.push(-e + (2 * e * n) / Q.stripes);
  let n = Q.boundary / 2;
  for (let r = 1; r < n; r++) t.push(e * Math.cos((r / n) * Math.PI));
  return (
    t.sort((e, t) => e - t),
    t.filter((e, n) => n === 0 || e - t[n - 1] > 1e-4)
  );
}
var oh = (e) => gn.short * Math.sqrt(Math.max(0, 1 - (e / gn.long) ** 2));
function sh(e, t) {
  let n = [];
  let r = [];
  let i = e.centre;
  let a = (n, r, i) => wr(e, n, r, t).multiplyScalar(t + e.level + i);
  let o = (e, t, a, o) => {
    let s = t.clone().sub(e).cross(a.clone().sub(e));
    if (!(s.lengthSq() < 1e-12)) {
      for (let r of s.dot(i) >= 0 ? [e, t, a] : [e, a, t])
        n.push(r.x, r.y, r.z);
      r.push(o);
    }
  };
  let s = (e, t, n, r, i) => {
    o(e, t, n, i);
    o(e, n, r, i);
  };
  let c = gn.long;
  let l = (2 * c) / Q.stripes;
  let u = ah();
  for (let e = 0; e < u.length - 1; e++) {
    let t = u[e];
    let n = u[e + 1];
    let r = ih[Math.min(Q.stripes - 1, Math.floor(((t + n) / 2 + c) / l)) % 2];
    let i = oh(t);
    let o = oh(n);
    for (let e = 0; e < Q.rows; e++) {
      let c = -1 + (2 * e) / Q.rows;
      let l = -1 + (2 * (e + 1)) / Q.rows;
      let u = Q.lift.field;
      s(a(t, i * c, u), a(n, o * c, u), a(n, o * l, u), a(t, i * l, u), r);
    }
  }
  let d = Q.boundary;
  let f = (e, t) => {
    let n = (e / d) * Math.PI * 2;
    return a(Math.cos(n) * (c - t), Math.sin(n) * (gn.short - t), Q.lift.rope);
  };
  for (let e = 0; e < d; e++)
    s(f(e, Q.rope), f(e + 1, Q.rope), f(e + 1, 0), f(e, 0), ["snow", "base"]);
  let p = new oe();
  p.setAttribute("position", new C(new Float32Array(n), 3));
  p.computeVertexNormals();
  pe(p, (e) => r[e]);
  let { length: m, width: h } = Q.pitch;
  let g = jo(wr(e, 0, 0, t), e.level + Q.lift.pitch - 0.006, t, e.heading);
  let _ = [
    E(new k(h, 0.012, m), ["sand", "light"]),
    ...[-1, 1].map((e) =>
      E(new k(h * 1.5, 0.012, 0.016), ["snow", "base"], {
        at: [0, 0.004, e * (Q.stumps - 0.07)],
      }),
    ),
  ].map((e) => {
    let t = Mo(e, g);
    return (e.dispose(), t);
  });
  return O([p, ..._]);
}
function ch() {
  return O(
    [-0.028, 0, 0.028].map((e) =>
      E(new k(0.014, 0.1, 0.014), ["cream", "light"], {
        at: [e, 0.05, 0],
      }),
    ),
  );
}
function lh() {
  let { width: e, height: t, raised: n } = Q.sightscreen;
  return O([
    E(new k(e, t, 0.05), ["snow", "base"], {
      at: [0, n + t / 2, 0],
    }),
    ...[-1, 1].map((t) =>
      E(new k(0.04, n, 0.04), ["iron", "base"], {
        at: [t * e * 0.4, n / 2, 0],
      }),
    ),
  ]);
}
function uh() {
  let e = [
    E(new k(0.58, 0.3, 0.05), ["iron", "base"], {
      at: [0, 0.4, 0],
    }),
    ...[-1, 1].map((e) =>
      E(new k(0.04, 0.26, 0.04), ["wood-dark", "base"], {
        at: [e * 0.22, 0.13, 0],
      }),
    ),
  ];
  for (let t of [0.46, 0.34])
    for (let n of [-0.17, 0, 0.17])
      e.push(
        E(new k(0.11, 0.08, 0.012), ["cream", "light"], {
          at: [n, t, 0.03],
        }),
      );
  return O(e);
}
function dh() {
  let e = [];
  for (let t of [-0.5, 0.5])
    for (let n of [-0.28, 0.32]) e.push(new N(t, 0.4, n));
  for (let t of [-0.22, 0.22]) e.push(new N(t, 0.62, 0.02));
  return O([
    E(new k(0.86, 0.04, 0.6), ["stone", "light"], {
      at: [0, 0.02, 0.02],
    }),
    E(new k(0.8, 0.38, 0.46), ["cream", "base"], {
      at: [0, 0.21, 0],
    }),
    E(new k(0.5, 0.24, 0.02), ["wood-dark", "base"], {
      at: [0, 0.16, 0.23],
    }),
    E(Ye(e), (e, { normal: t }) =>
      t.y < -0.5 ? ["cream", "dark"] : ["roof", "base"],
    ),
  ]);
}
function fh(e, t) {
  let n = t;
  let r = gn.long;
  let i = gn.short;
  let a = [];
  let o = (t, r, i, o) => a.push(Mo(t, jo(wr(e, r, i, n), e.level, n, o)));
  let s = e.heading;
  let c = e.heading.clone().negate();
  let l = ch();
  o(l, Q.stumps, 0, c);
  o(l, -Q.stumps, 0, s);
  let u = lh();
  o(u, r + Q.sightscreen.gap, 0, c);
  o(u, -r - Q.sightscreen.gap, 0, s);
  let d = uh();
  o(d, Q.scoreboard.u, -i - Q.scoreboard.out, e.across);
  let f = dh();
  return (
    o(f, Q.pavilion.u, -i - Q.pavilion.out, e.across),
    [l, u, d, f].forEach((e) => e.dispose()),
    {
      field: sh(e, n),
      props: O(a),
    }
  );
}
function ph(e, t, n) {
  let r = t;
  let i = ot(733);
  let a = e.heading;
  let o = e.length;
  let s = new N().crossVectors(e.centre, a).normalize();
  let c = (t, n) =>
    e.centre
      .clone()
      .addScaledVector(a, t / r)
      .addScaledVector(s, n / r)
      .normalize();
  let l = (e, t, n) => c(e, t).multiplyScalar(r + n);
  let u = an.deck;
  let d = [];
  let f = (e) =>
    e % 7 == 3
      ? ["wood-dark", "light"]
      : e % 2
        ? ["wood", "light"]
        : ["wood", "base"];
  let p = new k(1, 0.07, 0.07);
  for (let e of [-0.17, 0.17])
    for (let t = -0.15; t < o; t += 0.5) {
      let n = Math.min(o, t + 0.5);
      d.push(
        E(
          p.clone(),
          ["wood-dark", "base"],
          dt(l(t, e, u - 0.055), l(n, e, u - 0.055), c((t + n) / 2, e)),
        ),
      );
    }
  p.dispose();
  let m = D(0.115, 0.035, an.width, 0.012);
  for (let e = 0, t = -0.1; t <= o; e++, t += 0.135) {
    let n = jo(
      c(t, (i() - 0.5) * 0.03),
      u + (i() - 0.5) * 0.012,
      r,
      a.clone().addScaledVector(s, (i() - 0.5) * 0.06),
      new N(1, 1, 0.94 + i() * 0.1),
    );
    d.push(Mo(E(m.clone(), f(e)), n));
  }
  m.dispose();
  let h = (e, t, i, o) => {
    let s = c(e, t);
    let l = Math.min(n.heightAt(s), -0.05) - 0.15;
    let u = i - l;
    d.push(
      Mo(
        E(new P(o, o * 1.1, u, 6), ["wood-dark", "base"], {
          at: [0, u / 2, 0],
        }),
        jo(s, l, r, a),
      ),
    );
  };
  for (let e = 0.55; e < o - 0.2; e += 0.7) {
    for (let t of [-0.24, 0.24]) h(e, t, u - 0.02, 0.04);
    let t = new k(1, 0.05, 0.05);
    d.push(
      E(
        t,
        ["wood-dark", "light"],
        dt(l(e, -0.3, u - 0.11), l(e, 0.3, u - 0.11), c(e, 0)),
      ),
    );
  }
  for (let e of [-0.26, 0.26]) {
    let t = o - 0.06;
    h(t, e, u + 0.3, 0.05);
    d.push(
      Mo(
        E(new P(0.06, 0.06, 0.03, 6), ["brass", "base"], {
          at: [0, 0.015, 0],
        }),
        jo(c(t, e), u + 0.3, r, a),
      ),
    );
  }
  [
    [-0.25, 1.05, 0.62, 0.9],
    [0.15, 1.55, 0.42, 0.85],
    [-0.4, -1, 0.5, 0.8],
    [0.95, 0.85, 0.3, 0.7],
    [1.7, -0.78, 0.22, 0.75],
  ].forEach(([e, t, i, o], s) => {
    let l = c(e, t);
    let u = new N(i, i * o, i * 0.9);
    d.push(
      Mo(
        bi("boulder", s, "beige"),
        jo(
          l,
          Math.max(n.heightAt(l), -0.35) - 0.08 * i,
          r,
          a.clone().applyAxisAngle(l, s * 1.3),
          u,
        ),
      ),
    );
  });
  let g = n.toward
    .clone()
    .addScaledVector(e.centre, -n.toward.dot(e.centre))
    .normalize();
  let _ = new N().crossVectors(e.centre, g).normalize();
  for (let t = 0; t < 8; t++) {
    let a = 0.45 + t * 0.42;
    let o = (t % 2 ? 1 : -1) * 0.1 + (i() - 0.5) * 0.06;
    let s = e.centre
      .clone()
      .addScaledVector(g, a / r)
      .addScaledVector(_, o / r)
      .normalize();
    if (n.blocked(s) || n.heightAt(s) < 0.02) break;
    let c = 0.22 + i() * 0.08;
    let l = new N(c, 0.24, c * (0.75 + i() * 0.2));
    d.push(
      Mo(
        bi("slab", t % 4, "beige"),
        jo(
          s,
          n.heightAt(s) - 0.035,
          r,
          g.clone().applyAxisAngle(s, i() - 0.5),
          l,
        ),
      ),
    );
  }
  return {
    body: O(d),
  };
}
function mh() {
  let e = L.radius;
  let t = $t.find((e) => e.spec.id === "pond");
  let n = $t.find((e) => e.spec.id === "jetty");
  let r = $t.find((e) => e.spec.id === "cricket");
  let i = n && yr.find((e) => e.stop.id === n.spec.stop)?.buildings[0];
  return {
    pond: t ? Bs(t, e, I) : null,
    jetty:
      n && i
        ? ph(n, e, {
            heightAt: I,
            toward: i.up,
            blocked: (e) => wn.padWeight(e) > 0 || wn.trackDistance(e) < 2.9,
          })
        : null,
    cricket: r ? fh(r, e) : null,
  };
}
function hh() {
  let e = React.useMemo(
    () => ({
      ...mh(),
      reed: $e(51),
    }),
    [],
  );
  React.useEffect(
    () => () => {
      [
        e.pond?.body,
        e.pond?.water,
        e.jetty?.body,
        e.cricket?.field,
        e.cricket?.props,
        e.reed,
      ].forEach((e) => e?.dispose());
    },
    [e],
  );
  let { pond: t, jetty: n, cricket: r, reed: i } = e;
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      t &&
        jsxRuntime.jsxs(Ao, {
          geometries: [t.body, t.water],
          children: [
            jsxRuntime.jsx("mesh", {
              geometry: t.body,
              material: w,
              castShadow: true,
              receiveShadow: true,
            }),
            jsxRuntime.jsx("mesh", {
              geometry: t.water,
              material: c,
              receiveShadow: true,
              renderOrder: 1,
            }),
            jsxRuntime.jsx(cl, {
              geometry: i,
              material: ve,
              matrices: t.reeds,
            }),
          ],
        }),
      n &&
        jsxRuntime.jsx(Ao, {
          geometries: [n.body],
          children: jsxRuntime.jsx("mesh", {
            geometry: n.body,
            material: w,
            castShadow: true,
            receiveShadow: true,
          }),
        }),
      r &&
        jsxRuntime.jsxs(Ao, {
          geometries: [r.field, r.props],
          children: [
            jsxRuntime.jsx("mesh", {
              geometry: r.field,
              material: w,
              receiveShadow: true,
            }),
            jsxRuntime.jsx("mesh", {
              geometry: r.props,
              material: w,
              castShadow: true,
              receiveShadow: true,
            }),
          ],
        }),
    ],
  });
}
var gh = {
  count: 30,
  ring: bn.ring,
  lift: [0.34, 0.72],
  bob: 0.045,
  period: [3.2, 4.6],
};
var _h = {
  height: 0.2,
  radius: 0.075,
};
var vh = (e, t) => {
  let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
var yh = Math.PI * (3 - Math.sqrt(5));
function bh(e, t, n) {
  let { count: r, ring: i, lift: a, period: o } = gh;
  return Array.from(
    {
      length: r,
    },
    (s, c) => {
      let l = i * Math.sqrt((c + 0.5) / r);
      let u = c * yh + 0.6;
      let d = Cn(e, Math.cos(u) * l, Math.sin(u) * l, t);
      let f = n(d);
      let p = a[0] + (a[1] - a[0]) * vh(c, 1);
      return {
        at: d.clone().multiplyScalar(t + f + p),
        up: d,
        ground: f,
        phase: vh(c, 2) * 10,
        period: o[0] + (o[1] - o[0]) * vh(c, 3),
        turn: vh(c, 4) * Math.PI,
      };
    },
  );
}
var xh = [
  ["lantern", "base"],
  ["sunflower", "light"],
  ["petal", "light"],
  ["lantern", "light"],
];
function Sh(e, t) {
  let n = 0;
  for (let t = 0; t < e.length; t++) n = (n * 31 + e.charCodeAt(t)) >>> 0;
  let [r, i] = xh[n % xh.length];
  return d(r, i, t);
}
function Ch(e) {
  return d("cream", "light", e);
}
function wh() {
  let { height: e, radius: t } = _h;
  let n = [
    [t * 0.46, -e / 2],
    [t * 0.86, -e * 0.3],
    [t, 0],
    [t * 0.86, e * 0.3],
    [t * 0.46, e / 2],
  ].map(([e, t]) => new He(e, t));
  return O([
    E(new y(n, 6), ["cream", "light"]),
    E(new P(t * 0.5, t * 0.5, 0.022, 6), ["wood-dark", "base"], {
      at: [0, e / 2 + 0.006, 0],
    }),
    E(new P(t * 0.5, t * 0.42, 0.018, 6), ["wood-dark", "base"], {
      at: [0, -e / 2 - 0.004, 0],
    }),
  ]);
}
var Th = {
  width: 512,
  height: 224,
};
var Eh = (() => {
  let e = {
    w: 1.12,
    h: 0.5,
    d: 0.055,
    bottom: 0.3,
  };
  let t = 1.04;
  let n = {
    r: 0.038,
    x: 0.5,
    sink: 0.15,
    over: 0.05,
  };
  let r = e.bottom + e.h;
  let i = {
    length: 0.28,
    rise: 0.17,
    h: 0.034,
  };
  let a = r + n.over + i.rise - i.h / 2;
  let o = -n.x - i.length + 0.035;
  let s = 0.05;
  let c = 0.85;
  let l = a - i.h / 2 - s - (_h.height * c) / 2;
  return {
    board: e,
    face: {
      w: t,
      h: (t * Th.height) / Th.width,
    },
    post: n,
    top: r,
    arm: {
      ...i,
      y: a,
    },
    hook: {
      x: o,
      hang: s,
    },
    lantern: {
      at: [o, l, 0],
      scale: c,
    },
  };
})();
function Dh() {
  let { board: e, face: t, post: n, top: r, arm: i, hook: o } = Eh;
  let s = ["wood", "base"];
  let c = ["wood-dark", "base"];
  let l = (e, t) =>
    E(new P(n.r, n.r * 1.1, t + n.sink, 6), c, {
      at: [e, (t - n.sink) / 2, 0],
    });
  let u = O([
    l(n.x, r + n.over),
    l(-n.x, r + n.over + i.rise),
    E(D(e.w, e.h, e.d, 0.015), s, {
      at: [0, e.bottom + e.h / 2, 0],
    }),
    E(new k(e.w + 0.08, 0.032, e.d + 0.04), c, {
      at: [0, r + 0.016, 0],
    }),
    E(new k(i.length + n.r, i.h, i.h), c, {
      at: [-n.x - i.length / 2, i.y, 0],
    }),
    E(new k(0.012, o.hang + 0.01, 0.012), ["iron", "dark"], {
      at: [o.x, i.y - i.h / 2 - o.hang / 2, 0],
    }),
  ]);
  let d = he(new a(t.w, t.h));
  d.translate(0, e.bottom + e.h / 2, e.d / 2 + 0.003);
  let f = o.x - _h.radius - 0.06;
  let p = n.x + 0.08;
  let m = i.y + i.h;
  return {
    body: u,
    face: d,
    hit: {
      centre: [(f + p) / 2, m / 2, 0],
      size: [p - f, m, 0.3],
    },
  };
}
var Oh = Math.PI / 180;
function kh(e, t, n) {
  let r = wr(e, ln.u, ln.v, t);
  let i = r.clone().multiplyScalar(t + n(r));
  let a = ln.turn * Oh;
  let o = e.across
    .clone()
    .multiplyScalar(Math.cos(a))
    .addScaledVector(e.heading, -Math.sin(a));
  o.addScaledVector(r, -o.dot(r)).normalize();
  let s = new N().crossVectors(r, o);
  return {
    position: i,
    quaternion: new M().setFromRotationMatrix(new T().makeBasis(s, r, o)),
    up: r,
  };
}
function Ah(e, t = new N()) {
  return t
    .set(...Eh.lantern.at)
    .applyQuaternion(e.quaternion)
    .add(e.position);
}
var jh = portfolio.ui.lanterns.sign;
function Mh(e, t) {
  let { ctx: n } = e;
  let { width: r, height: i } = Th;
  n.fillStyle = W("cream", "light");
  n.fillRect(0, 0, r, i);
  n.strokeStyle = W("wood", "base");
  n.lineWidth = 6;
  n.strokeRect(9, 9, r - 18, i - 18);
  n.textAlign = "center";
  n.textBaseline = "middle";
  n.fillStyle = W("wood-dark", "base");
  Ru(n, jh.title, r / 2, i * 0.39, r - 56, 76, 700, Pu.title);
  n.fillStyle = W("roof", "base");
  Ru(n, t ? jh.tap : jh.click, r / 2, i * 0.72, r - 64, 44, 600, Pu.title);
}
var Nh = {
  rest: 0.35,
  hover: 0.55,
};
var Ph = new Ce({
  visible: false,
});
var Fh = we ? 0.25 : 0;
function Ih({ sign: e, onHover: t }) {
  let n = Pn("contact");
  let r = lr("contact");
  let i = React.useMemo(() => Dh(), []);
  let a = React.useMemo(() => Fu(Th.width, Th.height), []);
  let o = React.useMemo(() => n.plain(a.texture, Nh.rest), [n, a]);
  let s = React.useMemo(() => {
    let [e, t, n] = i.hit.size;
    return new k(e + 2 * Fh, t + 2 * Fh, n + 2 * Fh);
  }, [i]);
  jc([i.body, i.face, s, a.texture, o]);
  let c = React.useRef(null);
  let l = React.useRef(false);
  let u = React.useRef(null);
  React.useEffect(() => {
    let e = () => {
      Mh(a, we);
      Iu(a);
    };
    e();
    Lu(e);
  }, [a]);
  React.useEffect(
    () =>
      useJourney.subscribe((e) => {
        e.destination !== null &&
          e.destination !== "contact" &&
          bt.getState().stopAsking();
      }),
    [],
  );
  React.useEffect(
    () => () => {
      l.current && Of(-1);
    },
    [],
  );
  A(({ camera: e, gl: t }) => {
    let n = c.current;
    if (!n) return;
    let i = Fm(r.centre, r.up, e.position);
    i !== u.current &&
      ((u.current = i), Im(n, i), (t.shadowMap.needsUpdate = true));
  });
  let d = (e) => {
    l.current !== e &&
      ((l.current = e), Of(e ? 1 : -1), Qe(o, e ? Nh.hover : Nh.rest), t(e));
  };
  return jsxRuntime.jsxs("group", {
    ref: c,
    position: e.position,
    quaternion: e.quaternion,
    children: [
      jsxRuntime.jsx("mesh", {
        geometry: i.body,
        material: n.body,
        castShadow: true,
        receiveShadow: true,
      }),
      jsxRuntime.jsx("mesh", {
        geometry: i.face,
        material: o,
        receiveShadow: true,
      }),
      jsxRuntime.jsx("mesh", {
        position: i.hit.centre,
        geometry: s,
        material: Ph,
        userData: {
          tapTarget: true,
        },
        onPointerOver: (e) => {
          e.stopPropagation();
          d(true);
        },
        onPointerOut: () => d(false),
        onClick: (e) => {
          e.delta > 6 ||
            (e.stopPropagation(),
            bt.getState().askToWrite(),
            useJourney.getState().tapBuilding("contact"));
        },
      }),
    ],
  });
}
var Lh = $t.find((e) => e.spec.id === "lanternHill");
var Rh = we ? 0.24 : 0.16;
var zh = 0.05;
var Bh = {
  mid: 0.5,
  swing: 0.22,
};
var Vh = {
  rest: 1,
  hover: 1.7,
};
function Hh(e) {
  if (typeof requestIdleCallback == "function") {
    let t = requestIdleCallback(e, {
      timeout: 4e3,
    });
    return () => cancelIdleCallback(t);
  }
  let t = window.setTimeout(e, 1500);
  return () => window.clearTimeout(t);
}
function Uh({ animate: e }) {
  return Lh
    ? jsxRuntime.jsx(Wh, {
        animate: e,
      })
    : null;
}
function Wh({ animate: e }) {
  let t = Lh;
  let n = s((e) => e.gl);
  let r = Pn("contact");
  let i = lr("contact");
  let a = React.useMemo(() => bh(t, L.radius, I), [t]);
  let o = React.useMemo(() => wh(), []);
  let c = React.useMemo(() => new qe(Rh, 8, 6), []);
  let l = React.useMemo(
    () =>
      new Ce({
        visible: false,
      }),
    [],
  );
  jc([o, c, l]);
  let u = bt((e) => e.lit);
  let f = bt((e) => e.mine);
  let p = React.useMemo(() => vt(u, f), [u, f]);
  let m = React.useRef(null);
  let h = React.useRef(null);
  let g = React.useMemo(
    () => t.centre.clone().multiplyScalar(L.radius + t.level),
    [t],
  );
  let _ = React.useMemo(() => kh(t, L.radius, I), [t]);
  let v = React.useMemo(() => Ah(_), [_]);
  ko(m, g, Math.max(bn.ring, g.distanceTo(_.position) + Eh.top) + 0.6);
  let y = g.clone().addScaledVector(t.centre, 0.6);
  let b = Nc(i, m, [
    {
      at: [y.x, y.y, y.z],
      radius: 2.2,
    },
  ]);
  let [ee, te] = React.useState(false);
  let ne = React.useRef({
    taps: false,
    hovered: -1,
    drawn: null,
    signHover: false,
    signDrawn: null,
  });
  let x = React.useRef(null);
  let re = React.useMemo(
    () => ({
      m: new T(),
      p: new N(),
      push: new N(),
      s: new N(1, 1, 1),
      c: new S(),
    }),
    [],
  );
  let ie = React.useMemo(
    () =>
      a.map((e) =>
        new M()
          .setFromUnitVectors(new N(0, 1, 0), e.up)
          .multiply(new M().setFromAxisAngle(new N(0, 1, 0), e.turn)),
      ),
    [a],
  );
  React.useEffect(() => Hh(() => void bt.getState().load()), []);
  React.useLayoutEffect(() => {
    let e = n.domElement.parentElement;
    if (e)
      return (
        (x.current = $f(e)),
        () => {
          x.current?.remove();
          x.current = null;
        }
      );
  }, [n]);
  React.useEffect(
    () => () => {
      ne.current.hovered >= 0 && Of(-1);
    },
    [],
  );
  React.useEffect(() => {
    let e = (e) => {
      e.key === "Escape" &&
        bt.getState().reading !== null &&
        (e.preventDefault(), e.stopPropagation(), bt.getState().read(null));
    };
    return (
      window.addEventListener("keydown", e, true),
      () => window.removeEventListener("keydown", e, true)
    );
  }, []);
  let ae = (e, t, n, r) => {
    let i = a[e];
    return (
      r.copy(i.at),
      n
        ? (r.addScaledVector(
            i.up,
            gh.bob * Math.sin(((t + i.phase) / i.period) * Math.PI * 2),
          ),
          r.addScaledVector(Ue(i.at, Je(), re.push), zh))
        : r
    );
  };
  A(({ camera: t, size: n, clock: r }) => {
    let o = ne.current;
    let s = h.current;
    let c = i.present && i.pose.story;
    c !== o.taps && ((o.taps = c), te(c), c || bt.getState().read(null));
    let l = p.filter((e) => !e.waiting).length;
    if (
      (Mc(b[0], l > 0 ? Math.min(1, 0.45 + l / 12) : p.length > 0 ? 0.3 : 0),
      !s)
    )
      return;
    let u = e && i.storyOn;
    let f = r.elapsedTime;
    if (u || o.drawn !== p || o.signDrawn !== o.signHover) {
      o.drawn = u ? null : p;
      o.signDrawn = o.signHover;
      let { m: e, s: t, p: n, c: r } = re;
      p.forEach((i, a) => {
        if (
          (e.compose(ae(a, f, u, n), ie[a], t), s.setMatrixAt(a, e), i.waiting)
        ) {
          let e = u
            ? Bh.mid +
              Bh.swing *
                (0.6 * Math.sin(f * 6.3 + a) + 0.4 * Math.sin(f * 15.1 + 2 * a))
            : Bh.mid;
          s.setColorAt(a, Ch(r).multiplyScalar(e));
        } else s.setColorAt(a, Sh(i.id, r));
      });
      n.copy(v);
      u && n.addScaledVector(Ue(v, Je(), re.push), zh / 2);
      e.compose(n, _.quaternion, t.setScalar(Eh.lantern.scale));
      t.setScalar(1);
      s.setMatrixAt(p.length, e);
      s.setColorAt(
        p.length,
        d("lantern", "base", r).multiplyScalar(
          o.signHover ? Vh.hover : Vh.rest,
        ),
      );
      s.count = p.length + 1;
      s.instanceMatrix.needsUpdate = true;
      s.instanceColor && (s.instanceColor.needsUpdate = true);
    }
    let m = x.current;
    if (!m) return;
    let g = bt.getState().reading;
    let y =
      o.hovered >= 0 ? o.hovered : g ? p.findIndex((e) => e.id === g) : -1;
    let ee = c && y >= 0 ? p[y] : void 0;
    if (!ee) return m.hide();
    let S = ae(y, f, u, re.p)
      .addScaledVector(a[y].up, _h.height * 0.7)
      .project(t);
    if (S.z >= 1 || Math.abs(S.x) > 1.05 || Math.abs(S.y) > 1.05)
      return m.hide();
    m.show(
      `${ee.id}|${ee.waiting}`,
      {
        title: ee.message,
        detail: xt(ee),
      },
      ((S.x + 1) / 2) * n.width,
      ((1 - S.y) / 2) * n.height,
      n,
    );
  });
  React.useLayoutEffect(() => {
    let e = h.current;
    e && ((e.count = 0), e.setColorAt(0, re.c.setScalar(1)));
  }, [re]);
  let C = (e) => e.object.userData.lantern;
  return jsxRuntime.jsxs("group", {
    ref: m,
    children: [
      jsxRuntime.jsx("instancedMesh", {
        ref: h,
        args: [o, r.glow, gh.count + 1],
        frustumCulled: false,
      }),
      jsxRuntime.jsx(Ih, {
        sign: _,
        onHover: (e) => (ne.current.signHover = e),
      }),
      ee &&
        jsxRuntime.jsx("group", {
          onPointerOver: (e) => {
            e.stopPropagation();
            ne.current.hovered < 0 && Of(1);
            ne.current.hovered = C(e);
          },
          onPointerOut: (e) => {
            ne.current.hovered === C(e) && ((ne.current.hovered = -1), Of(-1));
          },
          onClick: (e) => {
            if (e.delta > 6) return;
            e.stopPropagation();
            let t = p[C(e)]?.id ?? null;
            let { reading: n, read: r } = bt.getState();
            r(n === t ? null : t);
          },
          onPointerMissed: () => {
            bt.getState().reading !== null && bt.getState().read(null);
          },
          children: p.map((e, t) =>
            jsxRuntime.jsx(
              "mesh",
              {
                position: a[t].at,
                geometry: c,
                material: l,
                userData: {
                  lantern: t,
                  tapTarget: true,
                },
              },
              e.id,
            ),
          ),
        }),
    ],
  });
}
var Gh = 19;
var Kh = ["grass", "beachGrass", "flowers"];
function qh() {
  let { plants: e } = vc();
  let t = x((e) => wt[e.tier].scatterStride);
  return jsxRuntime.jsx(jsxRuntime.Fragment, {
    children: e.map(({ kind: e, model: n, instances: r }) => {
      let i = Qo.includes(e);
      let a = Kh.includes(e);
      return jsxRuntime.jsx(
        Eo,
        {
          geometry: n,
          material: i ? v : a ? ft : ce,
          chunked: r,
          castShadow: i,
          maxDistance: a ? Gh : void 0,
          stride: t,
        },
        e,
      );
    }),
  });
}
var Jh = dn.find((e) => e.id === "swamp");
var Yh = Jh.centre.clone().multiplyScalar(L.radius + 0.5);
var Xh = (Jh.radius + Jh.edge) * L.radius + 1;
var Zh = 25;
var Qh = 0.18;
function $h({ animate: e }) {
  let { swamp: t, duck: n } = vc();
  let r = React.useRef(null);
  let i = React.useMemo(() => new T(), []);
  let a = React.useRef(0);
  ko(r, Yh, Xh);
  let o = (e) => {
    let n = r.current;
    n &&
      (t.ducks.forEach((t, r) => n.setMatrixAt(r, tc(t, e, i))),
      (n.instanceMatrix.needsUpdate = true));
  };
  return (
    React.useLayoutEffect(() => o(0)),
    A((t, n) => {
      e &&
        r.current?.visible &&
        ((a.current += Math.min(n, 0.1)), o(a.current));
    }),
    t.ducks.length === 0
      ? null
      : jsxRuntime.jsx("instancedMesh", {
          ref: r,
          args: [n, w, t.ducks.length],
          frustumCulled: false,
          receiveShadow: true,
        })
  );
}
function eg({ animate: e }) {
  let { swamp: t } = vc();
  let n = t.fireflies.length;
  let r = React.useMemo(() => {
    let e = pe(new Te(0.035), ["lantern", "light"]);
    return (
      e.setAttribute("instanceFade", new xe(new Float32Array(n).fill(0.5), 1)),
      e
    );
  }, [n]);
  let i = React.useRef(null);
  let a = React.useMemo(
    () => ({
      m: new T(),
      p: new N(),
      push: new N(),
    }),
    [],
  );
  let o = React.useRef(0);
  ko(i, Yh, Xh);
  let s = (e, n) => {
    let o = i.current;
    if (!o) return;
    let s = r.getAttribute("instanceFade");
    let c = Je();
    t.fireflies.forEach((t, r) => {
      let i = rc(t, e, a.p);
      n && a.p.addScaledVector(Ue(t.home, c, a.push), Qh);
      o.setMatrixAt(r, ic(a.p, 0.7 + i * 0.5, a.m));
      s.setX(r, n ? 0.15 + 0.85 * i : 0.6);
    });
    o.instanceMatrix.needsUpdate = true;
    s.needsUpdate = true;
  };
  return (
    React.useLayoutEffect(() => s(0, e)),
    A((t, n) => {
      e &&
        i.current?.visible &&
        ((o.current += Math.min(n, 0.1)), s(o.current, true));
    }),
    n === 0
      ? null
      : jsxRuntime.jsx("instancedMesh", {
          ref: i,
          args: [r, ie, n],
          frustumCulled: false,
          renderOrder: 2,
        })
  );
}
function tg({ animate: e }) {
  let { swamp: t } = vc();
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      t.water &&
        jsxRuntime.jsx(wo, {
          chunked: t.water,
          material: c,
        }),
      jsxRuntime.jsx(wo, {
        chunked: t.body,
        material: w,
        castShadow: true,
      }),
      jsxRuntime.jsx(Eo, {
        geometry: t.reedModel,
        material: b,
        chunked: t.reeds,
        maxDistance: Zh,
      }),
      jsxRuntime.jsx($h, {
        animate: e,
      }),
      jsxRuntime.jsx(eg, {
        animate: e,
      }),
    ],
  });
}
function ng() {
  let { lanterns: e } = vc();
  return (
    React.useEffect(() => {
      let t = e.spots.map((e) =>
        Ve(new Ne(e.glass.x, e.glass.y, e.glass.z, oc.pool), {
          rank: f,
        }),
      );
      return () => t.forEach((e) => e());
    }, [e]),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx(wo, {
          chunked: e.body,
          material: w,
        }),
        jsxRuntime.jsx(wo, {
          chunked: e.glass,
          material: ue,
          receiveShadow: false,
        }),
      ],
    })
  );
}
function rg(e) {
  let t = document.createElement("div");
  t.setAttribute("aria-hidden", "true");
  Object.assign(t.style, {
    position: "absolute",
    top: "0",
    left: "0",
    pointerEvents: "none",
    visibility: "hidden",
    zIndex: "25",
  });
  let n = document.createElement("div");
  Object.assign(n.style, {
    position: "relative",
    padding: "5px 12px",
    borderRadius: "14px",
    background: "color-mix(in srgb, var(--snow-light) 92%, transparent)",
    color: "var(--sky-indigo)",
    font: "600 13px/1.2 var(--font-ui)",
    whiteSpace: "nowrap",
    userSelect: "none",
    boxShadow: "0 4px 12px rgb(var(--sky-indigo-dark-rgb) / 0.35)",
    transformOrigin: "50% 100%",
    transition:
      "transform 220ms cubic-bezier(.34,1.56,.64,1), opacity 160ms ease-out",
  });
  let r = document.createElement("div");
  Object.assign(r.style, {
    position: "absolute",
    left: "50%",
    bottom: "-6px",
    width: "12px",
    height: "12px",
    marginLeft: "-6px",
    background: "inherit",
    transform: "rotate(45deg)",
    borderRadius: "2px",
  });
  n.appendChild(r);
  let i = document.createElement("span");
  return (
    (i.style.position = "relative"),
    n.appendChild(i),
    t.appendChild(n),
    e.appendChild(t),
    {
      show(e, r) {
        i.textContent = e;
        t.style.visibility = "visible";
        r
          ? ((n.style.transition = "none"),
            (n.style.transform = "scale(0.4)"),
            (n.style.opacity = "0"),
            n.offsetWidth,
            (n.style.transition =
              "transform 220ms cubic-bezier(.34,1.56,.64,1), opacity 160ms ease-out"),
            (n.style.transform = "scale(1)"),
            (n.style.opacity = "1"))
          : ((n.style.transition = "none"),
            (n.style.transform = "scale(1)"),
            (n.style.opacity = "1"));
      },
      place(e, n) {
        t.style.transform = `translate3d(${e.toFixed(1)}px, ${n.toFixed(1)}px, 0) translate(-50%, calc(-100% - 8px))`;
      },
      hide() {
        t.style.visibility = "hidden";
      },
      dispose() {
        t.remove();
      },
    }
  );
}
var ig = {
  dip: 0.16,
  speed: 0.45,
};
var ag = new N(0, 0.9, 0.25);
function og({ animate: e }) {
  let { sheep: t } = vc();
  let n = s((e) => e.gl);
  let r = s((e) => e.invalidate);
  let i = React.useRef(null);
  let a = t.spots.length;
  let o = React.useRef(new Float32Array(a).fill(-1));
  let c = React.useRef(null);
  let l = React.useRef(null);
  let u = React.useRef(0);
  let d = React.useMemo(
    () => ({
      m: new T(),
      r: new T(),
      s: new T(),
      out: new T(),
      p: new N(),
      ndc: new N(),
    }),
    [],
  );
  let f = React.useRef(false);
  let p = React.useRef(false);
  let m = React.useMemo(() => t.spots.map((e, t) => t * 2.39), [t]);
  let h = React.useMemo(
    () => [
      ...new Set(
        t.spots.flatMap((e) => oo(e.dir.clone().multiplyScalar(L.radius), 1)),
      ),
    ],
    [t],
  );
  React.useEffect(() => {
    let e = () => {
      i.current && (i.current.visible = ao(h));
    };
    return (e(), Ya(e));
  }, [h]);
  React.useLayoutEffect(() => {
    let e = n.domElement.parentElement;
    if (e)
      return (
        (c.current = rg(e)),
        () => {
          c.current?.dispose();
          c.current = null;
        }
      );
  }, [n]);
  let g = (n, r) => {
    let { m: i, r: a, s } = d;
    let { lift: c, stretch: l } = Lo(o.current[n]);
    let f = e
      ? ig.dip * Math.max(0, Math.sin(u.current * ig.speed + m[n])) ** 3
      : 0;
    let p = 1 / Math.sqrt(l);
    return (
      i.makeTranslation(0, c, 0),
      a.makeRotationX(f * (c > 0 ? 0 : 1)),
      s.makeScale(p, l, p),
      r.copy(t.spots[n].matrix).multiply(i).multiply(a).multiply(s)
    );
  };
  let _ = () => {
    let e = i.current;
    if (e) {
      for (let t = 0; t < a; t++) e.setMatrixAt(t, g(t, d.out));
      e.instanceMatrix.needsUpdate = true;
    }
  };
  return (
    React.useLayoutEffect(() => {
      _();
      i.current?.computeBoundingSphere();
    }),
    A(({ camera: t, size: n }, r) => {
      let s = i.current;
      if (!s) return;
      let m = Math.min(r, 0.1);
      if (e) {
        u.current += m;
        for (let e = 0; e < a; e++)
          o.current[e] >= 0 &&
            (o.current[e] =
              o.current[e] + m > Io.duration ? -1 : o.current[e] + m);
        s.visible && _();
      }
      let h = c.current;
      let v = l.current;
      if (!h || !v) return;
      let { p: y, ndc: b } = d;
      y.copy(ag).applyMatrix4(g(v.sheep, d.out));
      b.copy(y).project(t);
      performance.now() - v.at <= Io.bubble * 1e3 &&
      b.z < 1 &&
      Math.abs(b.x) <= 1 &&
      Math.abs(b.y) <= 1 &&
      Zt(t.position, y, L.radius + 0.3)
        ? (h.place(((b.x + 1) / 2) * n.width, ((1 - b.y) / 2) * n.height),
          f.current || h.show(portfolio.ui.scenery.baa, p.current),
          (f.current = true),
          (p.current = false))
        : (f.current && h.hide(),
          (f.current = false),
          performance.now() - v.at > Io.bubble * 1e3 && (l.current = null));
    }),
    a === 0
      ? null
      : jsxRuntime.jsx("instancedMesh", {
          ref: i,
          args: [t.model, w, a],
          receiveShadow: true,
          onClick: (t) => {
            if ((t.stopPropagation(), t.delta > 6 || t.instanceId === void 0))
              return;
            let n = t.instanceId;
            e && o.current[n] < 0 && (o.current[n] = 1e-4);
            l.current = {
              sheep: n,
              at: performance.now(),
            };
            f.current = false;
            p.current = e;
            r();
            window.setTimeout(() => r(), Io.bubble * 1e3 + 60);
          },
          onPointerOver: (e) => {
            e.stopPropagation();
            Of(1);
          },
          onPointerOut: () => Of(-1),
        })
  );
}
var sg = 0.35;
function cg({ animate: e }) {
  let { cloud: t, island: n } = vc();
  let r = React.useMemo(() => {
    let e = t.clone();
    return (
      e.setAttribute("instanceFade", new xe(new Float32Array(xs.count), 1)),
      e
    );
  }, [t]);
  let i = React.useMemo(() => As(), []);
  let a = React.useRef(null);
  let o = React.useRef(null);
  let s = React.useRef(0);
  let c = React.useMemo(
    () => ({
      state: {
        position: new N(),
        scale: 1,
        fade: 0,
      },
      m: new T(),
      q: new M(),
      s: new N(),
      up: new N(),
      push: new N(),
    }),
    [],
  );
  let l = (e) => {
    let t = s.current;
    let n = Je();
    let l = a.current;
    if (l) {
      let i = r.getAttribute("instanceFade");
      let { state: a, m: o, q: s, s: u, up: d, push: f } = c;
      for (let r = 0; r < xs.count; r++)
        (Os(r, t, n.dir, n.strength, a),
          a.position.addScaledVector(Ue(a.position, n, f), sg),
          d.copy(a.position).normalize(),
          s.setFromUnitVectors(lg, d),
          o.compose(a.position, s, u.set(a.scale, a.scale * 0.8, a.scale)),
          l.setMatrixAt(r, o),
          i.setX(r, a.fade * ks(a.position.distanceTo(e.position))));
      l.instanceMatrix.needsUpdate = true;
      i.needsUpdate = true;
    }
    let u = o.current;
    if (u) {
      let { m: n } = c;
      i.forEach((r, i) => {
        Fs(r, t, n);
        c.up.setFromMatrixPosition(n).distanceTo(e.position) < Ss.cameraHide &&
          n.scale(ug);
        u.setMatrixAt(i, n);
      });
      u.instanceMatrix.needsUpdate = true;
    }
  };
  let u = React.useRef(null);
  return (
    React.useLayoutEffect(() => {
      u.current && l(u.current);
    }),
    A((t, n) => {
      u.current = t.camera;
      e && (s.current += Math.min(n, 0.1));
      l(t.camera);
    }),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx("instancedMesh", {
          ref: a,
          args: [r, g, xs.count],
          frustumCulled: false,
          renderOrder: 1,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: o,
          args: [n, w, Ss.count],
          frustumCulled: false,
        }),
      ],
    })
  );
}
var lg = new N(0, 1, 0);
var ug = new N(0, 0, 0);
var dg = React.forwardRef(function (e, t) {
  let n = React.useRef(null);
  let r = React.useMemo(() => {
    let e = Ie();
    return (
      e.setAttribute("instanceFade", new xe(new Float32Array(Su.pool), 1)),
      e
    );
  }, []);
  React.useEffect(() => () => r.dispose(), [r]);
  let i = React.useMemo(() => new Du(), []);
  let a = React.useMemo(
    () => ({
      m: new T(),
      q: new M(),
      s: new N(),
      axis: new N(),
    }),
    [],
  );
  return (
    React.useImperativeHandle(
      t,
      () => ({
        update(e, t, o, s, c) {
          let l = n.current;
          if (!l) return;
          let u = Je();
          i.step(e, t, o, (e, t) => Ue(e, u, t), s);
          let d = r.getAttribute("instanceFade");
          let { m: f, q: p, s: m, axis: h } = a;
          i.puffs.forEach((e, t) => {
            let n = e.age / e.life;
            let r = e.alive ? Su.size * Cu(n) * (0.8 + 0.4 * e.seed) : 0;
            h.copy(e.pos).normalize();
            p.setFromAxisAngle(h, e.seed * 6.28 + e.age * (e.seed - 0.5));
            f.compose(e.pos, p, m.setScalar(r));
            l.setMatrixAt(t, f);
            d.setX(t, e.alive ? wu(n) * Eu(e.pos.distanceTo(c)) : 0);
          });
          l.instanceMatrix.needsUpdate = true;
          d.needsUpdate = true;
        },
      }),
      [i, r, a],
    ),
    jsxRuntime.jsx("instancedMesh", {
      ref: n,
      args: [r, be, Su.pool],
      frustumCulled: false,
      renderOrder: 2,
    })
  );
});
var fg = React.forwardRef(function ({ built: e }, t) {
  return jsxRuntime.jsxs("group", {
    ref: t,
    matrixAutoUpdate: false,
    children: [
      jsxRuntime.jsx("mesh", {
        geometry: e.body,
        material: w,
        castShadow: true,
        receiveShadow: true,
      }),
      e.glow &&
        jsxRuntime.jsx("mesh", {
          geometry: e.glow,
          material: ue,
        }),
      e.window &&
        jsxRuntime.jsx("mesh", {
          geometry: e.window,
          material: re,
        }),
    ],
  });
});
var pg = It.reduce((e, t) => e + t.wheels.length * 2, 0);
var mg = 0.38;
var hg = 1.3;
function gg({ animate: e }) {
  let t = React.useMemo(
    () => ({
      vehicles: [
        We({
          wheels: false,
        }),
        at(0, {
          wheels: false,
        }),
        at(1, {
          wheels: false,
        }),
      ],
      wheel: ut(),
      rods: Ee(),
      link: Le(),
    }),
    [],
  );
  React.useEffect(
    () => () => {
      for (let e of t.vehicles)
        [e.body, e.glow, e.window].forEach((e) => e?.dispose());
      [t.wheel, t.rods, t.link].forEach((e) => e.dispose());
    },
    [t],
  );
  let n = ir();
  let r = React.useRef([]);
  let i = React.useRef(null);
  let a = React.useRef(null);
  let c = React.useRef(null);
  let l = React.useRef(null);
  let u = s((e) => e.invalidate);
  let d = React.useRef(true);
  let f = React.useCallback(() => {
    let t = useJourney.getState();
    if (t.cab || t.destination !== null || n.trips.kind !== null) return;
    let r = Qn(t.currentStop);
    Math.abs(qt(n.sim.motion.s, r, En.length)) < 0.01 ||
      (e ? n.trips.go(r) : (n.trips.jumpTo(r), (d.current = true)), u());
  }, [n, e, u]);
  React.useEffect(
    () =>
      useJourney.subscribe((t, r) => {
        t.cab !== r.cab &&
          (t.destination !== null && t.destination === r.destination
            ? n.trips.retarget(Rn(t.destination, t.cab))
            : t.destination === null && f());
        let i = t.destination;
        i &&
          i !== r.destination &&
          (e
            ? t.loop
              ? n.trips.crawl(Rn(i, t.cab))
              : n.trips.go(Rn(i, t.cab))
            : (zr(() => {
                n.trips.jumpTo(Rn(i, useJourney.getState().cab));
                let e = useJourney.getState();
                e.destination === i && e.arrive(i);
                e.loop && e.stopLoop();
                d.current = true;
              }),
              u()));
      }),
    [n, e, u, f],
  );
  let p = React.useMemo(() => new Ne(0, 0, 0, hg), []);
  React.useEffect(
    () =>
      Ve(p, {
        pinned: true,
      }),
    [p],
  );
  let m = React.useMemo(
    () => ({
      poses: It.map(() => new T()),
      m: new T(),
      local: new T(),
      spin: new T(),
      size: new T(),
      a: new N(),
      b: new N(),
      up: new N(),
      stack: new N(),
    }),
    [],
  );
  return (
    A(({ gl: t, camera: s }, u) => {
      let { sim: h, grade: g, poser: _, trips: v } = n;
      if (e && v.update(u)) {
        let { destination: e, loop: t } = useJourney.getState();
        e && useJourney.getState().arrive(e);
        t && n.loop.arrived();
        f();
      }
      let y = useJourney.getState();
      y.loop &&
        y.destination === null &&
        n.loop.tick(u, y.card !== null) &&
        y.loopLeg();
      Rr(v.screen.fade);
      let {
        poses: b,
        m: ee,
        local: te,
        spin: ne,
        size: x,
        a: re,
        b: ie,
        up: S,
        stack: ae,
      } = m;
      let C = h.motion.v;
      It.forEach((t, n) => {
        let i = h.vehicleS(n);
        let a = {
          s: i,
          roll: h.rolls[n],
          grade: Mn(g, En.spacing, i),
          bob: e ? Un(i, C, n * 1.7, h.motion.cruise, _r.bob) : 0,
        };
        _.pose(a, b[n]);
        let o = r.current[n];
        o &&
          (n === 0
            ? _.pose(
                {
                  ...a,
                  squash: h.squash,
                },
                o.matrix,
              )
            : o.matrix.copy(b[n]),
          (o.matrixWorldNeedsUpdate = true));
      });
      let w = 0;
      if (
        (It.forEach((e, t) => {
          let n = h.vehicleS(t);
          for (let r of e.wheels) {
            ne.makeRotationZ(Sr(n, r.r));
            x.makeScale(r.r, r.r, 1);
            for (let e of [-1, 1])
              (te
                .makeTranslation(r.x, r.r, e * mt)
                .multiply(ne)
                .multiply(x),
                i.current?.setMatrixAt(w++, ee.multiplyMatrices(b[t], te)));
          }
        }),
        i.current && (i.current.instanceMatrix.needsUpdate = true),
        c.current)
      ) {
        let e = St.drivingRadius;
        let t = Sr(h.vehicleS(0), e);
        te.makeTranslation(
          St.crank * e * Math.cos(t),
          e + St.crank * e * Math.sin(t),
          0,
        );
        c.current.matrix.multiplyMatrices(b[0], te);
        c.current.matrixWorldNeedsUpdate = true;
      }
      for (let e = 1; e < It.length; e++)
        (re.set(-It[e - 1].rear, mg, 0).applyMatrix4(b[e - 1]),
          ie.set(It[e].front, mg, 0).applyMatrix4(b[e]),
          S.set(0, 1, 0).transformDirection(b[e]),
          a.current?.setMatrixAt(
            e - 1,
            dt(re, ie, S).multiply(x.makeScale(1, yt, yt)),
          ));
      a.current && (a.current.instanceMatrix.needsUpdate = true);
      let oe = re.set(...St.headlamp).applyMatrix4(b[0]);
      p.set(oe.x, oe.y, oe.z, hg);
      o();
      ae.set(...St.stack).applyMatrix4(b[0]);
      l.current?.update(Math.min(u, 0.1), ae, C, e, s.position);
      _n.s = h.motion.s;
      _n.v = C;
      (h.active || d.current) && (t.shadowMap.needsUpdate = true);
      d.current = false;
    }, -2),
    jsxRuntime.jsxs("group", {
      children: [
        t.vehicles.map((e, t) =>
          jsxRuntime.jsx(
            fg,
            {
              built: e,
              ref: (e) => {
                r.current[t] = e;
              },
            },
            t,
          ),
        ),
        jsxRuntime.jsx("mesh", {
          ref: c,
          geometry: t.rods,
          material: w,
          matrixAutoUpdate: false,
          castShadow: true,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: i,
          args: [t.wheel, w, pg],
          frustumCulled: false,
          castShadow: true,
          receiveShadow: true,
        }),
        jsxRuntime.jsx("instancedMesh", {
          ref: a,
          args: [t.link, w, It.length - 1],
          frustumCulled: false,
          castShadow: true,
        }),
        e &&
          jsxRuntime.jsx(dg, {
            ref: l,
          }),
      ],
    })
  );
}
import { Landing } from "./Landing.jsx";
function Intro() {
  return jsxRuntime.jsx(Landing, {
    ride: useJourney((e) => e.startJourney),
    express: () =>
      ht({
        kind: "text",
      }),
  });
}
var $ = {
  board: "board-board",
  rows: "board-rows",
  row: "board-row",
  caption: "board-caption",
  cells: "board-cells",
  cell: "board-cell",
  whole: "board-whole",
  half: "board-half",
  fadeIn: "board-fadeIn",
  top: "board-top",
  bottom: "board-bottom",
  foldDown: "board-foldDown",
  land: "board-land",
  arrowButton: "board-arrowButton",
  chevron: "board-chevron",
  left: "board-left",
};
var wg = portfolio.ui.board;
function FlipCell({ char: e, index: t, reduced: n }) {
  let [r, i] = React.useState({
    from: e,
    to: e,
    n: 0,
  });
  r.to !== e &&
    i({
      from: r.to,
      to: e,
      n: r.n + 1,
    });
  let { from: a, to: o, n: s } = r;
  let c = {
    "--d": `${Nd(t)}s`,
  };
  return n || s === 0
    ? jsxRuntime.jsx("span", {
        className: $.cell,
        children: jsxRuntime.jsx(
          "span",
          {
            className: `${$.whole} ${s > 0 ? $.fadeIn : ""}`,
            children: o,
          },
          s,
        ),
      })
    : jsxRuntime.jsxs("span", {
        className: $.cell,
        children: [
          jsxRuntime.jsx("span", {
            className: `${$.half} ${$.top}`,
            children: jsxRuntime.jsx("span", {
              children: o,
            }),
          }),
          jsxRuntime.jsx("span", {
            className: `${$.half} ${$.bottom}`,
            children: jsxRuntime.jsx("span", {
              children: a,
            }),
          }),
          jsxRuntime.jsx(
            "span",
            {
              className: `${$.half} ${$.top} ${$.foldDown}`,
              style: c,
              children: jsxRuntime.jsx("span", {
                children: a,
              }),
            },
            `a${s}`,
          ),
          jsxRuntime.jsx(
            "span",
            {
              className: `${$.half} ${$.bottom} ${$.land}`,
              style: c,
              children: jsxRuntime.jsx("span", {
                children: o,
              }),
            },
            `b${s}`,
          ),
        ],
      });
}
function FlipRow({ text: e, reduced: t }) {
  return jsxRuntime.jsx("span", {
    className: $.cells,
    "aria-hidden": "true",
    children: [...e].map((e, n) =>
      jsxRuntime.jsx(
        FlipCell,
        {
          char: e,
          index: n,
          reduced: t,
        },
        n,
      ),
    ),
  });
}
function DepartureBoard() {
  let e = useReducedMotion();
  let t = useJourney(
    h((e) => ({
      currentStop: e.currentStop,
      destination: e.destination,
      card: e.card,
      previous: e.previous,
      next: e.next,
      openCard: e.openCard,
    })),
  );
  let n = Md(t);
  let r = Vt(t.currentStop);
  let i = Vt(jt(t, -1));
  let a = Vt(jt(t, 1));
  let o = t.destination !== null;
  let s = t.destination
    ? Ot(wg.departingTo, {
        stop: Vt(t.destination).title,
      })
    : Ot(wg.arrived, {
        stop: r.title,
        platform: r.platform,
      });
  let c = `${wg.now}: ${o ? wg.departing : r.title}. ${wg.next}: ${o ? Vt(t.destination).title : a.title}.`;
  return jsxRuntime.jsxs("section", {
    className: `glass ${$.board}`,
    "aria-label": wg.label,
    "data-hud-panel": true,
    children: [
      jsxRuntime.jsx("button", {
        type: "button",
        className: $.arrowButton,
        onClick: t.previous,
        "aria-label": Ot(wg.previous, {
          stop: i.title,
        }),
        children: jsxRuntime.jsx("span", {
          "aria-hidden": "true",
          className: `${$.chevron} ${$.left}`,
        }),
      }),
      jsxRuntime.jsxs("div", {
        className: $.rows,
        children: [
          jsxRuntime.jsx("p", {
            className: "sr-only",
            children: c,
          }),
          jsxRuntime.jsxs("button", {
            type: "button",
            className: $.row,
            onClick: () => t.openCard(),
            disabled: o || t.card !== null,
            "aria-label": Ot(wg.openCard, {
              stop: r.title,
            }),
            children: [
              jsxRuntime.jsx("span", {
                className: $.caption,
                "aria-hidden": "true",
                children: wg.now,
              }),
              jsxRuntime.jsx(FlipRow, {
                text: n.now,
                reduced: e,
              }),
            ],
          }),
          jsxRuntime.jsxs("div", {
            className: $.row,
            "aria-hidden": "true",
            children: [
              jsxRuntime.jsx("span", {
                className: $.caption,
                children: wg.next,
              }),
              jsxRuntime.jsx(FlipRow, {
                text: n.next,
                reduced: e,
              }),
            ],
          }),
        ],
      }),
      jsxRuntime.jsx("button", {
        type: "button",
        className: $.arrowButton,
        onClick: t.next,
        "aria-label": Ot(wg.nextButton, {
          stop: a.title,
        }),
        children: jsxRuntime.jsx("span", {
          "aria-hidden": "true",
          className: $.chevron,
        }),
      }),
      jsxRuntime.jsx("p", {
        className: "sr-only",
        "aria-live": "polite",
        children: s,
      }),
    ],
  });
}
var Og = {
  group: "cab-group",
  button: "cab-button",
};
var kg = portfolio.ui.cab;
function Ag({ children: e }) {
  return jsxRuntime.jsx("svg", {
    viewBox: "0 0 24 24",
    width: "22",
    height: "22",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
    children: e,
  });
}
var jg = jsxRuntime.jsxs(Ag, {
  children: [
    jsxRuntime.jsx("path", {
      d: "M3 7.5h9.5",
    }),
    jsxRuntime.jsx("path", {
      d: "M4.5 7.5V17h7V7.5",
    }),
    jsxRuntime.jsx("rect", {
      x: "6.3",
      y: "9.5",
      width: "3.4",
      height: "3",
      rx: "0.6",
    }),
    jsxRuntime.jsx("path", {
      d: "M11.5 11h7.5a1.5 1.5 0 0 1 1.5 1.5V17h-9",
    }),
    jsxRuntime.jsx("path", {
      d: "M16.5 11V8h2v3",
    }),
    jsxRuntime.jsx("circle", {
      cx: "8",
      cy: "19",
      r: "1.4",
    }),
    jsxRuntime.jsx("circle", {
      cx: "16",
      cy: "19",
      r: "1.4",
    }),
  ],
});
var Mg = jsxRuntime.jsxs(Ag, {
  children: [
    jsxRuntime.jsx("path", {
      d: "M10 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h4",
    }),
    jsxRuntime.jsx("path", {
      d: "M10.5 12h9M16 8.5l3.5 3.5-3.5 3.5",
    }),
  ],
});
var Ng = jsxRuntime.jsxs(Ag, {
  children: [
    jsxRuntime.jsx("path", {
      d: "M17.5 7.5H8a4.5 4.5 0 0 0 0 9h8a4.5 4.5 0 0 0 3.6-7.2",
    }),
    jsxRuntime.jsx("path", {
      d: "M15 5l2.5 2.5L15 10",
    }),
  ],
});
var Pg = jsxRuntime.jsx(Ag, {
  children: jsxRuntime.jsx("rect", {
    x: "7",
    y: "7",
    width: "10",
    height: "10",
    rx: "2.2",
  }),
});
function CabControls() {
  let e = useReducedMotion();
  let {
    cab: t,
    loop: n,
    destination: r,
    enterCab: i,
    leaveCab: a,
    rideLoop: o,
    stopLoop: s,
  } = useJourney(
    h((e) => ({
      cab: e.cab,
      loop: e.loop,
      destination: e.destination,
      enterCab: e.enterCab,
      leaveCab: e.leaveCab,
      rideLoop: e.rideLoop,
      stopLoop: e.stopLoop,
    })),
  );
  let c = n !== null;
  let [l, u] = React.useState({
    cab: t,
    text: "",
  });
  return (
    l.cab !== t &&
      u({
        cab: t,
        text: t ? kg.entered : kg.left,
      }),
    jsxRuntime.jsxs("div", {
      className: Og.group,
      role: "group",
      "aria-label": kg.label,
      children: [
        jsxRuntime.jsx("button", {
          type: "button",
          className: Og.button,
          "data-on": t || void 0,
          "aria-label": t ? kg.leave : kg.seat,
          title: t ? kg.leaveHint : kg.seatHint,
          onClick: t ? a : i,
          children: t ? Mg : jg,
        }),
        t &&
          !e &&
          jsxRuntime.jsx("button", {
            type: "button",
            className: Og.button,
            "data-on": c || void 0,
            "aria-label": c ? kg.stop : kg.ride,
            title: c ? kg.stopHint : kg.rideHint,
            disabled: !c && r !== null,
            onClick: c ? s : o,
            children: c ? Pg : Ng,
          }),
        jsxRuntime.jsx("p", {
          className: "sr-only",
          "aria-live": "polite",
          children: l.text,
        }),
      ],
    })
  );
}
var Ig = {
  bar: "stops-bar",
  list: "stops-list",
  stop: "stops-stop",
  dot: "stops-dot",
  reset: "stops-reset",
};
var Lg = portfolio.ui.hotbar;
function Rg() {
  return jsxRuntime.jsxs("svg", {
    viewBox: "0 0 24 24",
    width: "22",
    height: "22",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      jsxRuntime.jsx("path", {
        d: "M4.5 12a7.5 7.5 0 1 0 2.2-5.3",
      }),
      jsxRuntime.jsx("path", {
        d: "M4.5 4v4h4",
      }),
    ],
  });
}
function StopBar() {
  let {
    currentStop: e,
    destination: t,
    visited: n,
    travelTo: r,
    resetJourney: i,
  } = useJourney(
    h((e) => ({
      currentStop: e.currentStop,
      destination: e.destination,
      visited: e.visited,
      travelTo: e.travelTo,
      resetJourney: e.resetJourney,
    })),
  );
  let a = Or(n);
  let o = t ?? e;
  let s = React.useRef(null);
  return (
    React.useEffect(() => {
      s.current?.querySelector("[aria-current]")?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }, [o]),
    jsxRuntime.jsxs("nav", {
      className: `glass ${Ig.bar}`,
      "aria-label": Lg.label,
      "data-hud-panel": true,
      children: [
        jsxRuntime.jsx(CabControls, {}),
        jsxRuntime.jsx("ol", {
          ref: s,
          className: Ig.list,
          children: portfolio.stops.map((e) => {
            let t = e.id === o;
            let i = n.includes(e.id);
            let a = [e.title, t ? Lg.current : "", i && !t ? Lg.visited : ""]
              .filter(Boolean)
              .join(", ");
            return jsxRuntime.jsx(
              "li",
              {
                children: jsxRuntime.jsxs("button", {
                  type: "button",
                  className: Ig.stop,
                  "aria-current": t ? "location" : void 0,
                  "aria-label": a,
                  title: e.title,
                  onClick: () => r(e.id),
                  children: [
                    jsxRuntime.jsx(Mt, {
                      icon: e.icon,
                    }),
                    jsxRuntime.jsx("span", {
                      className: Ig.dot,
                      "data-lit": i || void 0,
                      "aria-hidden": "true",
                    }),
                  ],
                }),
              },
              e.id,
            );
          }),
        }),
        a &&
          jsxRuntime.jsx("button", {
            type: "button",
            className: Ig.reset,
            "aria-label": Lg.reset,
            title: Lg.resetHint,
            onClick: () => {
              i();
              s.current?.querySelector("[aria-current]")?.focus();
            },
            children: jsxRuntime.jsx(Rg, {}),
          }),
      ],
    })
  );
}
var Bg = {
  card: "panel-card",
  dock: "panel-dock",
  slideIn: "panel-slideIn",
  sheet: "panel-sheet",
  rise: "panel-rise",
  fade: "panel-fade",
  handle: "panel-handle",
  head: "panel-head",
  titleRow: "panel-titleRow",
  title: "panel-title",
  platform: "panel-platform",
  scroll: "panel-scroll",
  footer: "panel-footer",
  primary: "panel-primary",
};
var Vg = portfolio.ui.card;
var Hg = 6;
var Ug = () => ({
  id: -1,
  x0: 0,
  y0: 0,
  t0: 0,
  share0: 0,
  lastY: 0,
  lastT: 0,
  v: 0,
  axis: null,
  peek: 0,
});
function Wg(e, t) {
  let n = Gt({
    dx: e,
    dy: 0,
    ms: t,
    width: window.innerWidth || 1,
    height: window.innerHeight || 1,
  });
  return n === "next" || n === "previous" ? n : null;
}
function Gg(e) {
  let t = e.closest('[role="dialog"]');
  let n = t?.querySelector("[data-sheet-handle]");
  let r = t?.querySelector("header");
  let i = (t && parseFloat(getComputedStyle(t).paddingBottom)) || 0;
  let a = (n?.offsetHeight ?? 24) + (r?.offsetHeight ?? 56) + i + 2;
  return Math.min(zn.snaps[0] - 0.1, a / (window.innerHeight || 1));
}
function useSheet(e, t) {
  let [n, r] = React.useState(zn.snaps[0]);
  let [i, a] = React.useState(0);
  let [o, s] = React.useState(null);
  let [c, l] = React.useState(0);
  let u = React.useRef(Ug());
  let d = React.useRef(false);
  let f = i > 0 && n === i;
  let p = () =>
    r((e) =>
      e === zn.snaps[1]
        ? zn.snaps[0]
        : e === zn.snaps[0]
          ? zn.snaps[1]
          : zn.snaps[0],
    );
  return {
    share: o ?? n,
    dragging: o !== null || c !== 0,
    peeked: f && o === null,
    swipe: c,
    dragProps: {
      onPointerDown: (e) => {
        (e.pointerType !== "mouse" || e.button === 0) &&
          (e.currentTarget.setPointerCapture(e.pointerId),
          (d.current = false),
          (u.current = {
            ...Ug(),
            id: e.pointerId,
            x0: e.clientX,
            y0: e.clientY,
            t0: e.timeStamp,
            share0: n,
            lastY: e.clientY,
            lastT: e.timeStamp,
            peek: Gg(e.currentTarget),
          }));
      },
      onPointerMove: (e) => {
        let t = u.current;
        if (
          t.id !== e.pointerId ||
          ((t.axis ??= sr(e.clientX - t.x0, e.clientY - t.y0, Hg)),
          t.axis === "x" && l(e.clientX - t.x0),
          t.axis !== "y")
        )
          return;
        let n = window.innerHeight || 1;
        let r = Math.max((e.timeStamp - t.lastT) / 1e3, 0.001);
        t.v += ((t.lastY - e.clientY) / n / r - t.v) * 0.5;
        t.lastY = e.clientY;
        t.lastT = e.timeStamp;
        s(Math.min(0.96, Math.max(0.03, t.share0 + (t.y0 - e.clientY) / n)));
      },
      onPointerUp: (i) => {
        let c = u.current;
        if (c.id !== i.pointerId || ((c.id = -1), !c.axis)) return;
        if (((d.current = true), c.axis === "x")) {
          l(0);
          let e = Wg(i.clientX - c.x0, i.timeStamp - c.t0);
          e && t(e);
          return;
        }
        let f = tr(o ?? n, c.v, c.peek);
        s(null);
        f === 0 ? e() : (f === c.peek && a(c.peek), r(f));
      },
      onPointerCancel: () => {
        u.current.id = -1;
        s(null);
        l(0);
      },
    },
    toggle: p,
    click: () => {
      d.current ? (d.current = false) : p();
    },
    headClick: () => {
      d.current ? (d.current = false) : f && r(zn.snaps[0]);
    },
    reveal: () => {
      f && r(zn.snaps[0]);
    },
  };
}
function qg(e) {
  let [t, n] = React.useState(0);
  let r = React.useRef(Ug());
  return {
    swipe: t,
    dragProps: {
      onPointerDown: (e) => {
        e.pointerType === "touch" &&
          (r.current = {
            ...Ug(),
            id: e.pointerId,
            x0: e.clientX,
            y0: e.clientY,
            t0: e.timeStamp,
          });
      },
      onPointerMove: (e) => {
        let t = r.current;
        t.id === e.pointerId &&
          ((t.axis ??= sr(e.clientX - t.x0, e.clientY - t.y0, Hg)),
          t.axis === "x"
            ? (e.currentTarget.hasPointerCapture(e.pointerId) ||
                e.currentTarget.setPointerCapture(e.pointerId),
              n(e.clientX - t.x0))
            : t.axis === "y" && (t.id = -1));
      },
      onPointerUp: (t) => {
        let i = r.current;
        if (i.id !== t.pointerId || ((i.id = -1), i.axis !== "x")) return;
        n(0);
        let a = Wg(t.clientX - i.x0, t.timeStamp - i.t0);
        a && e(a);
      },
      onPointerCancel: () => {
        r.current.id = -1;
        n(0);
      },
    },
  };
}
function SheetHandle({ sheet: e }) {
  let t = e.share > (zn.snaps[0] + zn.snaps[1]) / 2;
  return jsxRuntime.jsx("button", {
    type: "button",
    className: Bg.handle,
    "data-sheet-handle": true,
    "aria-expanded": t,
    "aria-label": t ? Vg.shrink : Vg.expand,
    onClick: e.click,
    ...e.dragProps,
    children: jsxRuntime.jsx("span", {
      "aria-hidden": "true",
    }),
  });
}
var Yg =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Xg(e) {
  return [...e.querySelectorAll(Yg)].filter(
    (e) => !e.hidden && e.offsetParent !== null,
  );
}
var Zg = [];
function useFocusTrap(e, t) {
  React.useEffect(() => {
    let n = e.current;
    if (!n) return;
    let r = {};
    Zg.push(r);
    let i =
      document.activeElement instanceof HTMLElement &&
      !n.contains(document.activeElement)
        ? document.activeElement
        : null;
    n.focus({
      preventScroll: true,
    });
    let a = (e) => {
      if (Zg[Zg.length - 1] !== r) return;
      if (e.key === "Escape") {
        e.preventDefault();
        t();
        return;
      }
      if (e.key !== "Tab") return;
      let i = Xg(n);
      if (i.length === 0) {
        e.preventDefault();
        n.focus();
        return;
      }
      let a = i[0];
      let o = i[i.length - 1];
      let s = document.activeElement;
      s instanceof Node && n.contains(s)
        ? e.shiftKey && (s === a || s === n)
          ? (e.preventDefault(), o.focus())
          : !e.shiftKey && s === o && (e.preventDefault(), a.focus())
        : (e.preventDefault(), (e.shiftKey ? o : a).focus());
    };
    return (
      document.addEventListener("keydown", a),
      () => {
        Zg.splice(Zg.indexOf(r), 1);
        document.removeEventListener("keydown", a);
        i?.isConnected &&
          i.focus({
            preventScroll: true,
          });
      }
    );
  }, [e, t]);
}
function $g(e) {
  return (
    window.addEventListener("resize", e),
    () => window.removeEventListener("resize", e)
  );
}
function e_() {
  return React.useSyncExternalStore(
    $g,
    () => window.innerWidth,
    () => 1280,
  );
}
function t_() {
  return React.useSyncExternalStore(
    $g,
    () => window.innerHeight,
    () => 800,
  );
}
var n_ = portfolio.ui;
var r_ = (e) => `card-item-${e}`;
function i_() {
  let { card: e, screen: t } = useJourney(
    h((e) => ({
      card: e.card,
      screen: e.screen,
    })),
  );
  let n = e_();
  let r = t_();
  if (!e || t !== "journey") return null;
  let i = Hn(n, r);
  return i.kind === "side"
    ? jsxRuntime.jsx(
        StopCard,
        {
          card: e,
          width: i.cardWidth,
        },
        e.stop,
      )
    : jsxRuntime.jsx(
        o_,
        {
          card: e,
        },
        e.stop,
      );
}
function a_() {
  let e = useJourney((e) => e.next);
  let t = useJourney((e) => e.previous);
  return (n) => (n === "next" ? e() : t());
}
function o_({ card: e }) {
  let t = useSheet(
    useJourney((e) => e.closeCard),
    a_(),
  );
  let n = bt((e) => e.composing);
  let { reveal: r } = t;
  return (
    React.useEffect(() => {
      n && r();
    }, [n, r]),
    jsxRuntime.jsx(StopCard, {
      card: e,
      sheet: t,
    })
  );
}
function StopCard({ card: e, width: t, sheet: n }) {
  let r = useReducedMotion();
  let i = qg(a_());
  let a = n ? n.swipe : i.swipe;
  let o = n ? n.dragProps : i.dragProps;
  let s = React.useId();
  let c = React.useRef(null);
  let l = React.useRef(null);
  let {
    closeCard: u,
    next: d,
    setCardItem: f,
    travelTo: p,
    nextStop: m,
    skill: g,
    showSkill: _,
    openGallery: v,
  } = useJourney(
    h((e) => ({
      closeCard: e.closeCard,
      next: e.next,
      setCardItem: e.setCardItem,
      travelTo: e.travelTo,
      nextStop: jt(e, 1),
      skill: e.skill,
      showSkill: e.showSkill,
      openGallery: e.openGallery,
    })),
  );
  let y = Vt(e.stop);
  let b = React.useCallback(() => u(), [u]);
  useFocusTrap(c, b);
  React.useEffect(() => {
    if (!e.item) return;
    let t = document.getElementById(r_(e.item));
    let n = l.current;
    t &&
      n &&
      n.scrollTo({
        top: t.offsetTop - n.offsetTop - 8,
        behavior: r ? "auto" : "smooth",
      });
  }, [e.item, r]);
  let ee = (t) => f(e.item === t ? null : t);
  let te = (e) => {
    let t = zt(e);
    t && p(t, e);
  };
  let ne = n
    ? {
        "--sheet": n.share,
      }
    : {
        width: t,
      };
  let x = n?.peeked ?? false;
  return jsxRuntime.jsxs("div", {
    ref: c,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": s,
    tabIndex: -1,
    className: `glass ${Bg.card} ${n ? Bg.sheet : Bg.dock}`,
    "data-dragging": n?.dragging || void 0,
    "data-reduced": r || void 0,
    "data-hud-panel": true,
    style: ne,
    children: [
      n &&
        jsxRuntime.jsx(SheetHandle, {
          sheet: n,
        }),
      jsxRuntime.jsx("header", {
        className: Bg.head,
        ...o,
        onClick: n?.headClick,
        "data-swiping": a !== 0 || void 0,
        children: jsxRuntime.jsxs("div", {
          className: Bg.titleRow,
          style: a
            ? {
                "--swipe": `${a}px`,
              }
            : void 0,
          children: [
            jsxRuntime.jsx("h2", {
              id: s,
              className: Bg.title,
              children: y.title,
            }),
            jsxRuntime.jsx("p", {
              className: Bg.platform,
              children: Ot(n_.card.platform, {
                platform: y.platform,
              }),
            }),
          ],
        }),
      }),
      jsxRuntime.jsx("div", {
        ref: l,
        className: Bg.scroll,
        inert: x,
        children: jsxRuntime.jsx(Rt, {
          stop: y,
          mode: "card",
          openItem: e.item,
          onToggleItem: ee,
          onRelated: te,
          anchorPrefix: "card-item-",
          selectedSkill: g,
          onSkill: (e) => _(g === e ? null : e),
          onGallery: v,
          homeActions: jsxRuntime.jsx("p", {
            children: jsxRuntime.jsx("button", {
              type: "button",
              className: "btn btn-ghost",
              onClick: () =>
                ht({
                  kind: "text",
                }),
              children: n_.landing.express,
            }),
          }),
        }),
      }),
      jsxRuntime.jsxs("footer", {
        className: Bg.footer,
        inert: x,
        children: [
          jsxRuntime.jsxs("button", {
            type: "button",
            className: `btn btn-primary ${Bg.primary}`,
            onClick: d,
            children: [
              Ot(n_.card.continue, {
                stop: Vt(m).title,
              }),
              jsxRuntime.jsx("span", {
                "aria-hidden": "true",
                className: "btn-arrow",
              }),
            ],
          }),
          jsxRuntime.jsx("button", {
            type: "button",
            className: "btn btn-ghost",
            onClick: b,
            children: n_.card.close,
          }),
        ],
      }),
    ],
  });
}
var c_ = 900;
var l_ = () => Ft(() => import("./Gallery.js"), []);
var u_ = React.lazy(l_);
function JourneyOverlay() {
  let {
    screen: e,
    card: t,
    travelTo: n,
    galleryOpen: r,
  } = useJourney(
    h((e) => ({
      screen: e.screen,
      card: e.card,
      travelTo: e.travelTo,
      galleryOpen: e.galleryOpen,
    })),
  );
  let i = useLoader((e) => e.ready);
  let a = e_();
  let o = Hn(a, t_());
  let s = e === "journey" && t !== null;
  let c = s && o.kind === "side" ? o.footprint : 0;
  let l = s && Dt(t.stop);
  React.useEffect(() => {
    l && l_().catch(() => void 0);
  }, [l]);
  let u = {
    "--dock-w": `${c}px`,
    "--board-top": a - c >= c_ ? "12px" : "66px",
  };
  return jsxRuntime.jsxs("div", {
    style: u,
    children: [
      jsxRuntime.jsx(Hr, {}),
      i && e === "landing" && jsxRuntime.jsx(Intro, {}),
      i && e === "journey" && jsxRuntime.jsx(DepartureBoard, {}),
      i &&
        e === "journey" &&
        !(s && o.kind === "sheet") &&
        jsxRuntime.jsx(StopBar, {}),
      i && jsxRuntime.jsx(i_, {}),
      i &&
        l &&
        r &&
        jsxRuntime.jsx(React.Suspense, {
          fallback: null,
          children: jsxRuntime.jsx(u_, {}),
        }),
      jsxRuntime.jsx(Bt, {
        onContact: () => n("contact"),
      }),
    ],
  });
}
function f_(e) {
  if (!e || typeof e != "object") return false;
  let t = e;
  let n = t.tagName?.toUpperCase();
  if (
    n === "INPUT" ||
    n === "TEXTAREA" ||
    n === "SELECT" ||
    t.isContentEditable
  )
    return true;
  let r = t.getAttribute?.("role");
  return (
    r === "slider" || r === "textbox" || r === "listbox" || r === "tablist"
  );
}
function p_(e) {
  return e.repeat ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    f_(e.target)
    ? null
    : e.key === "ArrowRight"
      ? "next"
      : e.key === "ArrowLeft"
        ? "previous"
        : null;
}
function useJourneyKeys() {
  React.useEffect(() => {
    let e = (e) => {
      if (useJourney.getState().galleryOpen) return;
      let t = p_(e);
      t && (e.preventDefault(), useJourney.getState()[t]());
    };
    return (
      window.addEventListener("keydown", e),
      () => window.removeEventListener("keydown", e)
    );
  }, []);
}
function h_(e, t) {
  return t && e.key === "Escape" && !e.repeat && !e.defaultPrevented;
}
function g_() {
  React.useEffect(() => {
    let e = (e) => {
      let t = useJourney.getState();
      h_(e, t.cab) && (e.preventDefault(), t.leaveCab());
    };
    return (
      window.addEventListener("keydown", e),
      () => window.removeEventListener("keydown", e)
    );
  }, []);
}
function __() {
  let e = React.useRef(null);
  let t = Se((e) => e.skyBottom);
  return (
    A(({ camera: t }) => {
      let n = e.current;
      if (!n) return;
      let r = t.position.length();
      let i = L.radius;
      let a = Math.max(r - i, 0.1);
      let o = Math.sqrt(Math.max(r * r - i * i, 0));
      n.near = a;
      n.far = a + Math.max(o - a, 0.5) / Li;
    }),
    jsxRuntime.jsx("fog", {
      ref: e,
      attach: "fog",
      args: [Ut["sky-plum"], 1, 100],
      color: t,
    })
  );
}
var v_ = React.createContext(null);
function y_({
  iterations: e = 10,
  ms: t = 250,
  threshold: n = 0.75,
  step: r = 0.1,
  factor: i = 0.5,
  flipflops: a = 1 / 0,
  bounds: o = (e) => (e > 100 ? [60, 100] : [40, 60]),
  onIncline: s,
  onDecline: c,
  onChange: l,
  onFallback: u,
  children: d,
}) {
  let [f, p] = React.useState(() => ({
    fps: 0,
    index: 0,
    factor: i,
    flipped: 0,
    refreshrate: 0,
    fallback: false,
    frames: [],
    averages: [],
    subscriptions: new Map(),
    subscribe: (e) => {
      let t = Symbol();
      return (
        f.subscriptions.set(t, e.current),
        () => void f.subscriptions.delete(t)
      );
    },
  }));
  let m = 0;
  return (
    A(() => {
      let { frames: i, averages: d } = f;
      if (!f.fallback && d.length < e) {
        i.push(performance.now());
        let p = i[i.length - 1] - i[0];
        if (p >= t) {
          if (
            ((f.fps = Math.round((i.length / p) * 1e3 * 1) / 1),
            (f.refreshrate = Math.max(f.refreshrate, f.fps)),
            (d[f.index++ % e] = f.fps),
            d.length === e)
          ) {
            let [t, i] = o(f.refreshrate);
            let p = d.filter((e) => e >= i);
            let h = d.filter((e) => e < t);
            p.length > e * n &&
              ((f.factor = Math.min(1, f.factor + r)),
              f.flipped++,
              s && s(f),
              f.subscriptions.forEach((e) => e.onIncline && e.onIncline(f)));
            h.length > e * n &&
              ((f.factor = Math.max(0, f.factor - r)),
              f.flipped++,
              c && c(f),
              f.subscriptions.forEach((e) => e.onDecline && e.onDecline(f)));
            m !== f.factor &&
              ((m = f.factor),
              l && l(f),
              f.subscriptions.forEach((e) => e.onChange && e.onChange(f)));
            f.flipped > a &&
              !f.fallback &&
              ((f.fallback = true),
              u && u(f),
              f.subscriptions.forEach((e) => e.onFallback && e.onFallback(f)));
            f.averages = [];
          }
          f.frames = [];
        }
      }
    }),
    React.createElement(
      v_.Provider,
      {
        value: f,
      },
      d,
    )
  );
}
function b_({ view: e }) {
  let t = s((e) => e.camera);
  let n = React.useMemo(() => {
    let [n, r = "0", i = "35", a = "23"] = e.split(":");
    let o = yr.find((e) => e.stop.id === n);
    let s = $t.find((e) => e.spec.id === n);
    if (!o && !s) return null;
    let c;
    let l;
    let u;
    o
      ? ((c = o.frame.up.clone()),
        (l = o.frame.right.clone().multiplyScalar(-o.side)),
        (u = o.buildings[0].position.clone()))
      : ((c = s.centre.clone()),
        (l = s.east.clone()),
        (u = c.clone().multiplyScalar(L.radius + I(c))));
    let d = (Number(r) * Math.PI) / 180;
    let f = (Number(i) * Math.PI) / 180;
    let p = l
      .applyAxisAngle(c, d)
      .multiplyScalar(Math.cos(f))
      .addScaledVector(c, Math.sin(f))
      .normalize();
    return (
      t.up.copy(c),
      {
        target: u,
        position: u.clone().addScaledVector(p, Number(a)),
      }
    );
  }, [e, t]);
  return (
    React.useLayoutEffect(() => {
      if (n)
        return (
          t.position.copy(n.position),
          t.lookAt(n.target),
          () => {
            t.up.set(0, 1, 0);
          }
        );
    }, [n, t]),
    n
      ? jsxRuntime.jsx(
          tt,
          {
            makeDefault: true,
            target: n.target,
            enableDamping: true,
            minDistance: 3,
            maxDistance: L.radius * 4,
          },
          e,
        )
      : null
  );
}
var x_ = portfolio.stops.map((e) => e.id);
var S_ = ["distance", "height", "yawDeg"];
function C_(e) {
  if (!e) return null;
  let [t = "", ...n] = e.split(":");
  if (!x_.includes(t)) return null;
  let r = {};
  return (
    n.forEach((e, t) => {
      let n = Number(e);
      let i = S_[t];
      i && e !== "" && Number.isFinite(n) && (r[i] = n);
    }),
    {
      stop: t,
      override: r,
    }
  );
}
var w_ = "";
function T_(e = window.location.hash) {
  let t = _t(e);
  hn.dockPreview = t.dock === true;
  on.all = t.awake === true;
  let n = C_(t.frame);
  let r = n ? `${t.frame}${t.cab ? "&cab" : ""}` : "";
  r !== w_ &&
    ((w_ = r),
    n &&
      (Object.keys(n.override).length &&
        ((hn.overrides[n.stop] = n.override), hn.version++),
      dr(n.stop, t.cab === true),
      useJourney.setState({
        cab: t.cab === true,
        loop: null,
      })));
}
function E_() {
  let e = s((e) => e.gl);
  let t = s((e) => e.scene);
  let n = s((e) => e.camera);
  let r = s((e) => e.invalidate);
  return (
    React.useEffect(() => {
      let i = true;
      return (
        e
          .compileAsync(t, n)
          .catch(() => void 0)
          .then(() => (r(), Kt()))
          .then(() => {
            i && Tt("compile");
          }),
        () => {
          i = false;
        }
      );
    }, [e, t, n, r]),
    null
  );
}
var D_ = 2e3;
var O_ = (e) => pt(we, e);
function k_({ enabled: e }) {
  let t = x((e) => e.tier);
  let n = x((e) => e.forced);
  let r = x((e) => e.settled);
  let i = useLoader((e) => e.ready);
  let [a, o] = React.useState(false);
  if (
    (React.useEffect(() => {
      if (!i) return;
      let e = window.setTimeout(() => o(true), D_);
      return () => window.clearTimeout(e);
    }, [i]),
    React.useEffect(() => {
      let e = document.documentElement;
      return (
        (e.dataset.quality = t),
        (qa.shadows = wt[t].shadowMap > 0),
        () => {
          delete e.dataset.quality;
          qa.shadows = true;
        }
      );
    }, [t]),
    !e || n || r || !a)
  )
    return null;
  let { decline: s, incline: c } = x.getState();
  return jsxRuntime.jsx(y_, {
    bounds: O_,
    onDecline: s,
    onIncline: c,
  });
}
function A_({ animate: e }) {
  return (
    A((t, n) => {
      e && je(Math.min(n, 0.1));
    }),
    null
  );
}
function j_({ animate: e, debug: t, view: n, frame: r }) {
  let {
    hemiSky: i,
    hemiGround: a,
    hemiIntensity: o,
  } = Se(
    h((e) => ({
      hemiSky: e.hemiSky,
      hemiGround: e.hemiGround,
      hemiIntensity: e.hemiIntensity,
    })),
  );
  return (
    React.useLayoutEffect(() => (nt(true), () => nt(false)), []),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        jsxRuntime.jsx(A_, {
          animate: e,
        }),
        jsxRuntime.jsx(k_, {
          enabled: e,
        }),
        jsxRuntime.jsx(yo, {}),
        jsxRuntime.jsx(Sa, {}),
        jsxRuntime.jsx(Da, {}),
        jsxRuntime.jsx(Ma, {}),
        jsxRuntime.jsx(Ia, {}),
        jsxRuntime.jsx("hemisphereLight", {
          color: i,
          groundColor: a,
          intensity: o,
        }),
        jsxRuntime.jsx(uo, {}),
        jsxRuntime.jsx(Dc, {}),
        jsxRuntime.jsx(Oc, {}),
        jsxRuntime.jsx(Ac, {}),
        jsxRuntime.jsx(rh, {}),
        jsxRuntime.jsx(hh, {}),
        jsxRuntime.jsx(Uh, {
          animate: e,
        }),
        jsxRuntime.jsx(qh, {}),
        jsxRuntime.jsx(tg, {
          animate: e,
        }),
        jsxRuntime.jsx(og, {
          animate: e,
        }),
        jsxRuntime.jsx($m, {}),
        jsxRuntime.jsx(ng, {}),
        jsxRuntime.jsx(nh, {}),
        jsxRuntime.jsx(gg, {
          animate: e,
        }),
        jsxRuntime.jsx(Xm, {
          debug: t,
          animate: e,
        }),
        jsxRuntime.jsx(cg, {
          animate: e,
        }),
        jsxRuntime.jsx(__, {}),
        t && n
          ? jsxRuntime.jsx(b_, {
              view: n,
            })
          : jsxRuntime.jsx(
              xa,
              {
                animate: e,
                startFraming: !!C_(r),
              },
              r ?? "",
            ),
        jsxRuntime.jsx(Br, {}),
        jsxRuntime.jsx(E_, {}),
      ],
    })
  );
}
function PlanetView({ debug: e, view: t, frame: n }) {
  let r = useReducedMotion();
  let i = Mr();
  let a = useJourney(
    (e) =>
      e.galleryOpen &&
      e.screen === "journey" &&
      e.card !== null &&
      Dt(e.card.stop),
  );
  return (
    useJourneyKeys(),
    g_(),
    jsxRuntime.jsx(Xe, {
      debug: e,
      mode: "planet",
      frameloop: i || a ? "never" : e || !r ? "always" : "demand",
      camera: {
        position: Fi.start.toArray(),
        fov: Fi.fov,
        near: Fi.near,
        far: Fi.far,
      },
      overlay: jsxRuntime.jsx(JourneyOverlay, {}),
      children: jsxRuntime.jsx(j_, {
        animate: !r,
        debug: e,
        view: t,
        frame: n,
      }),
    })
  );
}
var N_ = null;
var P_ = (e) => !!(e.view || C_(e.frame));
function restoreRoute(e = window.location.hash) {
  N_ = e;
  let t = _t(e);
  T_(e);
  let n = useJourney.getState();
  P_(t)
    ? useJourney.setState({
        screen: "journey",
        card: null,
      })
    : t.stop
      ? (dr(t.stop), n.land(t.stop, t.item ?? null))
      : n.showLanding();
}
function I_(e = window.location.hash) {
  if (e === N_) return;
  N_ = e;
  T_(e);
  let t = _t(e);
  if (t.route !== "planet" || P_(t)) return;
  let n = useJourney.getState();
  t.stop ? n.travelTo(t.stop, t.item ?? null) : n.showLanding();
}
function L_(e) {
  return e.screen !== "journey" || e.destination
    ? null
    : {
        stop: e.currentStop,
        item: e.card?.item ?? null,
      };
}
function R_(e, t) {
  return e || t ? "replace" : "push";
}
function z_(e, t) {
  let n = _t(window.location.hash);
  if (P_(n)) return;
  let r = L_(e);
  if (!r || (n.stop === r.stop && (n.item ?? null) === r.item)) return;
  let i = e.loop !== null || (t?.loop ?? null) !== null;
  let a = n.stop === r.stop;
  Ht(
    {
      kind: "stop",
      stop: r.stop,
      item: r.item,
    },
    R_(a, i),
  );
  N_ = window.location.hash;
  kt(N_, i && !a);
}
function syncRoutes() {
  let e = () => I_();
  window.addEventListener("hashchange", e);
  window.addEventListener("popstate", e);
  let t = useJourney.subscribe(z_);
  return (
    z_(useJourney.getState()),
    () => {
      window.removeEventListener("hashchange", e);
      window.removeEventListener("popstate", e);
      t();
    }
  );
}
var V_ = t({
  default: () => PlanetApp,
});
function PlanetApp({ debug: e, view: t, frame: n }) {
  let [r, i] = React.useState(false);
  return (
    React.useLayoutEffect(
      () => (
        useLoader.getState().reset("compile"),
        restoreRoute(),
        syncRoutes()
      ),
      [],
    ),
    React.useEffect(() => {
      let e = true;
      return (
        Ec().then(() => {
          e && i(true);
        }),
        () => {
          e = false;
        }
      );
    }, []),
    r
      ? jsxRuntime.jsx(PlanetView, {
          debug: e,
          view: t,
          frame: n,
        })
      : null
  );
}
export { PlanetApp as default, useFocusTrap as n, V_ as t };
