import { i as e, s as t, t as n } from "./vendor/bridge.js";
import {
  B as r,
  F as LanternError,
  H as a,
  I as postLantern,
  M as s,
  N as c,
  P as useLanterns,
  V as validate,
  dt as d,
  h as f,
  z as limits,
} from "./main.js";
import { d as m } from "./journey.js";
var React = t(e(), 1);
var jsxRuntime = n();
var labels = m.ui.lanterns;
var v = (e) =>
  e === "long"
    ? d(labels.errors.long, {
        max: limits.message,
      })
    : labels.errors[e];
function LanternForm({ onClose: e, reveal: t = false }) {
  let n = React.useId();
  let [m, y] = React.useState("");
  let [b, x] = React.useState("");
  let [S, C] = React.useState(false);
  let [w, T] = React.useState("");
  let [E, D] = React.useState("idle");
  let [O, k] = React.useState(null);
  let A = React.useRef(null);
  let j = React.useRef(null);
  let M = React.useRef(null);
  let N = React.useRef(null);
  let P = React.useRef(t);
  let F = a();
  let I = React.useRef(!F);
  React.useEffect(() => {
    A.current?.focus({
      preventScroll: P.current,
    });
    P.current && N.current && s(N.current, I.current);
  }, []);
  React.useEffect(() => {
    E === "sent" && M.current?.focus();
  }, [E]);
  let L = r(m.trim());
  let R = L > limits.message;
  let z = (e) => {
    k(e);
    (e === "name" ? j : A).current?.focus();
  };
  let B = async (e) => {
    if ((e.preventDefault(), E === "sending")) return;
    let t = validate({
      message: m,
      name: b,
    });
    if (!t.ok) return z(t.problem);
    if ((k(null), w.trim())) return D("sent");
    D("sending");
    try {
      let e = await postLantern({
        message: t.message,
        name: t.name,
        flag: S,
        website: w,
      });
      useLanterns.getState().addMine({
        id: e,
        message: t.message,
        name: t.name || null,
        country: null,
        at: new Date().toISOString(),
      });
      D("sent");
    } catch (e) {
      D("idle");
      z(e instanceof LanternError ? e.problem : "down");
    }
  };
  let V = () => {
    y("");
    k(null);
    D("idle");
    requestAnimationFrame(() => A.current?.focus());
  };
  if (E === "sent")
    return jsxRuntime.jsxs("div", {
      className: c.sent,
      children: [
        jsxRuntime.jsx("p", {
          ref: M,
          tabIndex: -1,
          role: "status",
          className: c.sentLine,
          children: labels.sent,
        }),
        jsxRuntime.jsxs("div", {
          className: f.actions,
          children: [
            jsxRuntime.jsx("button", {
              type: "button",
              className: "btn btn-ghost",
              onClick: V,
              children: labels.another,
            }),
            jsxRuntime.jsx("button", {
              type: "button",
              className: c.toggle,
              onClick: e,
              children: labels.done,
            }),
          ],
        }),
      ],
    });
  let H = E === "sending";
  let U = `${n}-error`;
  let W = `${n}-counter`;
  return jsxRuntime.jsxs("form", {
    ref: N,
    className: c.form,
    onSubmit: B,
    noValidate: true,
    "aria-busy": H || void 0,
    children: [
      jsxRuntime.jsxs("div", {
        className: f.field,
        children: [
          jsxRuntime.jsx("label", {
            htmlFor: `${n}-message`,
            children: labels.message,
          }),
          jsxRuntime.jsx("textarea", {
            ref: A,
            id: `${n}-message`,
            name: "message",
            rows: 2,
            value: m,
            required: true,
            disabled: H,
            className: f.input,
            "aria-invalid": O && O !== "name" ? true : void 0,
            "aria-describedby": [W, O && O !== "name" ? U : ""]
              .filter(Boolean)
              .join(" "),
            onChange: (e) => y(e.target.value),
          }),
          jsxRuntime.jsx("p", {
            id: W,
            className: c.counter,
            "data-over": R || void 0,
            children: d(labels.counter, {
              n: L,
              max: limits.message,
            }),
          }),
        ],
      }),
      jsxRuntime.jsxs("div", {
        className: f.field,
        children: [
          jsxRuntime.jsx("label", {
            htmlFor: `${n}-name`,
            children: labels.name,
          }),
          jsxRuntime.jsx("input", {
            ref: j,
            id: `${n}-name`,
            name: "name",
            type: "text",
            autoComplete: "given-name",
            maxLength: limits.name * 2,
            value: b,
            disabled: H,
            className: f.input,
            "aria-invalid": O === "name" || void 0,
            "aria-describedby": O === "name" ? U : void 0,
            onChange: (e) => x(e.target.value),
          }),
        ],
      }),
      import.meta.env.MODE !== "pages" && jsxRuntime.jsxs("label", {
        className: c.check,
        children: [
          jsxRuntime.jsx("input", {
            type: "checkbox",
            checked: S,
            disabled: H,
            onChange: (e) => C(e.target.checked),
          }),
          jsxRuntime.jsx("span", {
            children: labels.flag,
          }),
        ],
      }),
      jsxRuntime.jsxs("div", {
        className: f.honeypot,
        "aria-hidden": "true",
        children: [
          jsxRuntime.jsx("label", {
            htmlFor: `${n}-website`,
            children: "Website",
          }),
          jsxRuntime.jsx("input", {
            id: `${n}-website`,
            name: "website",
            tabIndex: -1,
            autoComplete: "off",
            value: w,
            onChange: (e) => T(e.target.value),
          }),
        ],
      }),
      O &&
        jsxRuntime.jsx("p", {
          id: U,
          role: "alert",
          className: f.error,
          children: v(O),
        }),
      jsxRuntime.jsxs("div", {
        className: f.actions,
        children: [
          jsxRuntime.jsx("button", {
            type: "submit",
            className: "btn btn-primary",
            disabled: H,
            children: H ? labels.sending : labels.send,
          }),
          jsxRuntime.jsx("button", {
            type: "button",
            className: c.toggle,
            onClick: e,
            disabled: H,
            children: labels.cancel,
          }),
        ],
      }),
      jsxRuntime.jsx("p", {
        className: f.privacy,
        children: labels.privacy,
      }),
    ],
  });
}
export { LanternForm as default };
