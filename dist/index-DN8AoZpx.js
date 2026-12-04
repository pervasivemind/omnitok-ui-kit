import { jsxs as v, jsx as i, Fragment as fe } from "react/jsx-runtime";
import Pa, { forwardRef as X, createElement as rt, useState as re, useRef as ce, useCallback as K, useMemo as he, useEffect as ue, useId as Xt, useContext as xt, createContext as vt, useLayoutEffect as Ra, useReducer as Ia, useImperativeHandle as Ma, Fragment as za } from "react";
import { createPortal as La } from "react-dom";
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ea = (...e) => e.filter((t, a, n) => !!t && t.trim() !== "" && n.indexOf(t) === a).join(" ").trim();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $a = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fa = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, a, n) => n ? n.toUpperCase() : a.toLowerCase()
);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = (e) => {
  const t = Fa(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var qa = {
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
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ba = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wa = X(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: r = "",
    children: o,
    iconNode: l,
    ...s
  }, p) => rt(
    "svg",
    {
      ref: p,
      ...qa,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(t) : a,
      className: ea("lucide", r),
      ...!o && !Ba(s) && { "aria-hidden": "true" },
      ...s
    },
    [
      ...l.map(([d, c]) => rt(d, c)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ee = (e, t) => {
  const a = X(
    ({ className: n, ...r }, o) => rt(Wa, {
      ref: o,
      iconNode: t,
      className: ea(
        `lucide-${$a(Nt(e))}`,
        `lucide-${e}`,
        n
      ),
      ...r
    })
  );
  return a.displayName = Nt(e), a;
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ua = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Ha = ee("arrow-down", Ua);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ka = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
], Ya = ee("arrow-up-down", Ka);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Va = [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
], Ga = ee("arrow-up", Va);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qa = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Fe = ee("check", Qa);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Za = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Ae = ee("chevron-down", Za);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], Xa = ee("chevron-left", Ja);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], ht = ee("chevron-right", en);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tn = [
  ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
  ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
], an = ee("chevrons-left", tn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nn = [
  ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
  ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
], rn = ee("chevrons-right", nn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const on = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], gt = ee("circle-alert", on);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ln = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], ta = ee("circle-check-big", ln);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], cn = ee("copy", sn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pn = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], dn = ee("eye-off", pn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const un = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], mn = ee("eye", un);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fn = [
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
], xn = ee("file-text", fn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vn = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }]
], hn = ee("file", vn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
], bn = ee("globe", gn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yn = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "r6nss1"
    }
  ]
], wn = ee("house", yn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kn = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
], Nn = ee("image", kn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], aa = ee("info", En);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jn = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Cn = ee("loader-circle", jn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], _n = ee("lock", Sn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const An = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
], Dn = ee("log-out", An);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tn = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
], On = ee("mail", Tn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [
  ["path", { d: "M4 5h16", key: "1tepv9" }],
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 19h16", key: "1djgab" }]
], Rn = ee("menu", Pn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const In = [["path", { d: "M5 12h14", key: "1ays0h" }]], Mn = ee("minus", In);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zn = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
], Ln = ee("music", zn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], Fn = ee("search", $n);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], na = ee("triangle-alert", qn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bn = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
], Wn = ee("upload", Bn);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Un = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
], Hn = ee("video", Un);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ee = ee("x", Kn);
function ia(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var r = e.length;
    for (t = 0; t < r; t++) e[t] && (a = ia(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Yn() {
  for (var e, t, a = 0, n = "", r = arguments.length; a < r; a++) (e = arguments[a]) && (t = ia(e)) && (n && (n += " "), n += t);
  return n;
}
function h(...e) {
  return Yn(e);
}
const Vn = {
  // v3: the action colour. Pink-to-violet gradient (tenant-overridable token),
  // white text >= 4.6:1 on both ends, soft pink glow.
  primary: "bg-[image:var(--omni-gradient-action)] text-white shadow-[var(--omni-shadow-action)] enabled:hover:brightness-95 focus:ring-accent",
  secondary: "bg-primary-soft text-primary-ink border border-primary-line enabled:hover:bg-[#E7E5F4] focus:ring-primary",
  accept: "bg-success text-white hover:bg-success-dark active:bg-success-dark focus:ring-success",
  danger: "bg-error text-white hover:bg-error-dark active:bg-error-dark focus:ring-error",
  info: "bg-info text-white hover:bg-info-dark active:bg-info-dark focus:ring-info",
  outline: "bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary"
}, Gn = "bg-transparent text-neutral-700 hover:bg-primary-soft hover:text-primary-ink active:bg-primary-line focus:ring-primary", Qn = "bg-transparent text-neutral-700 hover:bg-error-soft hover:text-error-dark active:bg-error-soft focus:ring-error", Zn = {
  xs: "px-2.5 py-1 text-2xs gap-1",
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-[13px] leading-5 gap-2",
  lg: "px-5 py-2.5 text-sm gap-2.5"
}, Jn = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20
}, Me = X(
  ({
    variant: e = "primary",
    size: t = "md",
    loading: a = !1,
    ghost: n = !1,
    leftIcon: r,
    rightIcon: o,
    fullWidth: l = !1,
    disabled: s,
    className: p,
    children: d,
    ...c
  }, m) => {
    const g = s || a;
    return /* @__PURE__ */ v(
      "button",
      {
        ref: m,
        disabled: g,
        className: h(
          // Base styles
          "inline-flex items-center justify-center font-semibold rounded-xl",
          // State motion only: colour, shadow and a 1px lift on hover.
          "transition-[background-color,box-shadow,transform,filter,color] duration-150",
          "enabled:hover:-translate-y-px enabled:hover:shadow-[0_3px_10px_#1A124018] motion-reduce:transform-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          // Variant styles
          n ? e === "danger" ? Qn : Gn : Vn[e],
          // Size styles
          Zn[t],
          // Full width
          l && "w-full",
          // Disabled state
          g && "opacity-50 cursor-not-allowed",
          p
        ),
        ...c,
        children: [
          a ? /* @__PURE__ */ i(Cn, { className: "animate-spin", size: Jn[t] }) : r,
          d,
          !a && o
        ]
      }
    );
  }
);
Me.displayName = "Button";
const Xn = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-3.5 py-2 text-[13px] leading-5",
  lg: "px-4 py-2.5 text-sm"
}, ei = {
  sm: "pl-8",
  md: "pl-10",
  lg: "pl-12"
}, ti = {
  sm: "pr-8",
  md: "pr-10",
  lg: "pr-12"
}, ot = X(
  ({
    size: e = "md",
    label: t,
    helperText: a,
    error: n,
    leftIcon: r,
    rightIcon: o,
    fullWidth: l = !1,
    disabled: s,
    className: p,
    id: d,
    ...c
  }, m) => {
    const g = d || `input-${Math.random().toString(36).slice(2, 9)}`, f = !!n;
    return /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1.5", l && "w-full"), children: [
      t && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: g,
          className: "text-xs font-semibold text-neutral-600",
          children: t
        }
      ),
      /* @__PURE__ */ v("div", { className: "relative", children: [
        r && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500", children: r }),
        /* @__PURE__ */ i(
          "input",
          {
            ref: m,
            id: g,
            disabled: s,
            className: h(
              // Base styles
              "w-full rounded-[10px] border bg-white",
              "transition-colors duration-200",
              "placeholder:text-neutral-500",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
              // Size styles
              Xn[e],
              // Icon padding
              r && ei[e],
              o && ti[e],
              // Border color
              f ? "border-error focus:ring-error focus:border-error" : "border-control",
              // Disabled state
              s && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              p
            ),
            "aria-invalid": f,
            "aria-describedby": f ? `${g}-error` : a ? `${g}-helper` : void 0,
            ...c
          }
        ),
        o && /* @__PURE__ */ i("div", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500", children: o })
      ] }),
      f && /* @__PURE__ */ i("p", { id: `${g}-error`, className: "text-xs text-error", children: n }),
      !f && a && /* @__PURE__ */ i("p", { id: `${g}-helper`, className: "text-xs text-neutral-500", children: a })
    ] });
  }
);
ot.displayName = "Input";
const ai = {
  sm: "px-3 py-1.5 text-xs pr-8",
  md: "px-3.5 py-2 text-[13px] leading-5 pr-10",
  lg: "px-4 py-2.5 text-sm pr-12"
}, ni = {
  sm: "pl-8",
  md: "pl-10",
  lg: "pl-12"
}, ii = {
  sm: "min-h-[32px] px-3 py-1 text-xs",
  md: "min-h-[38px] px-3.5 py-1.5 text-[13px]",
  lg: "min-h-[44px] px-4 py-2 text-sm"
}, ri = {
  sm: "pl-7",
  md: "pl-9",
  lg: "pl-11"
}, oi = {
  sm: 14,
  md: 16,
  lg: 20
}, ra = X(
  ({
    size: e = "md",
    label: t,
    helperText: a,
    error: n,
    options: r,
    placeholder: o,
    fullWidth: l = !1,
    searchable: s = !1,
    disabled: p,
    leftIcon: d,
    className: c,
    id: m,
    value: g,
    defaultValue: f,
    onChange: j,
    name: A,
    ...R
  }, k) => {
    var U;
    const w = m || `select-${Math.random().toString(36).slice(2, 9)}`, _ = !!n, b = g !== void 0, [u, y] = re(
      f !== void 0 ? String(f) : ""
    ), I = b ? String(g ?? "") : u, Q = ((U = r.find((N) => N.value === I)) == null ? void 0 : U.label) ?? "", [q, E] = re(""), [P, V] = re(!1), [Y, $] = re(-1), L = ce(null), Z = ce(null), J = ce(null), te = ce(null), B = K(
      (N) => {
        te.current = N, typeof k == "function" ? k(N) : k && (k.current = N);
      },
      [k]
    ), x = he(() => r.filter(
      (N) => !q || N.label.toLowerCase().includes(q.toLowerCase())
    ), [r, q]), C = K((N) => {
      var T;
      const M = te.current;
      if (!M) return;
      const ae = (T = Object.getOwnPropertyDescriptor(
        HTMLSelectElement.prototype,
        "value"
      )) == null ? void 0 : T.set;
      ae == null || ae.call(M, N), M.dispatchEvent(new Event("change", { bubbles: !0 }));
    }, []), z = K(
      (N) => {
        b || y(N.target.value), j == null || j(N), V(!1), E(""), $(-1);
      },
      [b, j]
    ), F = K(
      (N) => {
        if (p) return;
        const M = r.find((ae) => ae.value === N);
        M != null && M.disabled || C(N);
      },
      [p, r, C]
    ), W = K(
      (N, M) => {
        const ae = x.length;
        if (ae === 0) return -1;
        for (let T = 0; T < ae; T++) {
          const de = (N + M * (T + 1) + ae) % ae;
          if (!x[de].disabled) return de;
        }
        return -1;
      },
      [x]
    ), G = K(() => x.findIndex((N) => !N.disabled), [x]), S = K(
      (N) => {
        if (!p)
          switch (N.key) {
            case "ArrowDown": {
              N.preventDefault(), P ? $((M) => W(M, 1)) : (V(!0), $(G()));
              break;
            }
            case "ArrowUp": {
              N.preventDefault(), P && $((M) => W(M, -1));
              break;
            }
            case "Enter": {
              if (N.preventDefault(), P && Y >= 0 && Y < x.length) {
                const M = x[Y];
                M.disabled || F(M.value);
              } else P || V(!0);
              break;
            }
            case "Escape": {
              N.preventDefault(), V(!1), $(-1);
              break;
            }
          }
      },
      [
        p,
        P,
        Y,
        x,
        F,
        W,
        G
      ]
    );
    ue(() => {
      if (!s) return;
      const N = (M) => {
        L.current && !L.current.contains(M.target) && (V(!1), $(-1), E(""));
      };
      return document.addEventListener("mousedown", N), () => document.removeEventListener("mousedown", N);
    }, [s]), ue(() => {
      var N;
      Y >= 0 && J.current && ((N = J.current.querySelectorAll('[role="option"]')[Y]) == null || N.scrollIntoView({ block: "nearest" }));
    }, [Y]);
    const D = () => {
      var N;
      p || ((N = Z.current) == null || N.focus(), V(!0));
    };
    return s ? /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1.5", l && "w-full"), children: [
      t && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: `${w}-input`,
          className: "text-xs font-semibold text-neutral-600",
          children: t
        }
      ),
      /* @__PURE__ */ v("div", { ref: L, className: "relative", children: [
        d && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none z-10", children: d }),
        /* @__PURE__ */ i(
          "div",
          {
            onClick: D,
            className: h(
              // Base styles
              "flex items-center gap-1.5 w-full rounded-[10px] border bg-white cursor-text",
              "transition-colors duration-200",
              // Size styles
              ii[e],
              // Left icon padding
              d && ri[e],
              // Right padding for chevron
              "pr-8",
              // Focus ring (applied when dropdown is open)
              P && !_ && "ring-2 ring-primary border-primary",
              P && _ && "ring-2 ring-error border-error",
              // Border color
              _ ? "border-error" : "border-control",
              // Disabled state
              p && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              c
            ),
            "aria-invalid": _,
            "aria-describedby": _ ? `${w}-error` : a ? `${w}-helper` : void 0,
            children: /* @__PURE__ */ i(
              "input",
              {
                ref: Z,
                id: `${w}-input`,
                type: "text",
                value: P ? q : Q,
                onChange: (N) => {
                  E(N.target.value), P || V(!0), $(0);
                },
                onFocus: () => {
                  p || V(!0);
                },
                onKeyDown: S,
                placeholder: Q || o,
                disabled: p,
                className: h(
                  "flex-1 min-w-[60px] outline-none bg-transparent",
                  "placeholder:text-neutral-500",
                  p && "cursor-not-allowed"
                ),
                role: "combobox",
                "aria-expanded": P,
                "aria-controls": `${w}-listbox`,
                "aria-activedescendant": Y >= 0 ? `${w}-option-${Y}` : void 0,
                "aria-autocomplete": "list",
                autoComplete: "off"
              }
            )
          }
        ),
        /* @__PURE__ */ i(
          Ae,
          {
            className: h(
              "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none transition-transform duration-200",
              P && "rotate-180"
            ),
            size: oi[e]
          }
        ),
        P && /* @__PURE__ */ i(
          "ul",
          {
            ref: J,
            id: `${w}-listbox`,
            role: "listbox",
            className: h(
              "absolute z-50 mt-1 w-full rounded-xl border border-neutral-200 bg-white p-1 shadow-menu",
              "max-h-60 overflow-auto",
              "py-1"
            ),
            children: x.length === 0 ? /* @__PURE__ */ i("li", { className: "px-3 py-2 text-xs text-neutral-500", children: q ? "No matching options" : "No options available" }) : x.map((N, M) => /* @__PURE__ */ i(
              "li",
              {
                id: `${w}-option-${M}`,
                role: "option",
                "aria-selected": N.value === I,
                "aria-disabled": N.disabled,
                onClick: () => {
                  N.disabled || F(N.value);
                },
                className: h(
                  "rounded-[7px] px-3 py-2 text-[13px] leading-5 transition-colors duration-100",
                  // Disabled state (takes precedence over other visual states)
                  N.disabled ? "text-neutral-400 cursor-not-allowed select-none" : h(
                    "cursor-pointer",
                    M === Y ? "bg-primary-soft text-primary-ink font-semibold" : "text-neutral-700 hover:bg-primary-soft"
                  )
                ),
                children: N.label
              },
              N.value
            ))
          }
        ),
        /* @__PURE__ */ v(
          "select",
          {
            ref: B,
            id: w,
            name: A,
            disabled: p,
            ...b ? { value: g } : { defaultValue: f },
            onChange: z,
            className: "sr-only",
            tabIndex: -1,
            "aria-hidden": "true",
            ...R,
            children: [
              o && /* @__PURE__ */ i("option", { value: "", disabled: !0, children: o }),
              r.map((N) => /* @__PURE__ */ i("option", { value: N.value, disabled: N.disabled, children: N.label }, N.value))
            ]
          }
        )
      ] }),
      _ && /* @__PURE__ */ i("p", { id: `${w}-error`, className: "text-xs text-error", children: n }),
      !_ && a && /* @__PURE__ */ i("p", { id: `${w}-helper`, className: "text-xs text-neutral-500", children: a })
    ] }) : /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1.5", l && "w-full"), children: [
      t && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: w,
          className: "text-xs font-semibold text-neutral-600",
          children: t
        }
      ),
      /* @__PURE__ */ v("div", { className: "relative", children: [
        d && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none", children: d }),
        /* @__PURE__ */ v(
          "select",
          {
            ref: k,
            id: w,
            name: A,
            disabled: p,
            value: g,
            defaultValue: f,
            onChange: j,
            className: h(
              // Base styles
              "w-full rounded-[10px] border bg-white appearance-none cursor-pointer text-neutral-800",
              "transition-colors duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
              // Size styles
              ai[e],
              // Icon padding
              d && ni[e],
              // Border color
              _ ? "border-error focus:ring-error focus:border-error" : "border-control",
              // Disabled state
              p && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              c
            ),
            "aria-invalid": _,
            "aria-describedby": _ ? `${w}-error` : a ? `${w}-helper` : void 0,
            ...R,
            children: [
              o && /* @__PURE__ */ i("option", { value: "", disabled: !0, children: o }),
              r.map((N) => /* @__PURE__ */ i("option", { value: N.value, disabled: N.disabled, children: N.label }, N.value))
            ]
          }
        ),
        /* @__PURE__ */ i(
          Ae,
          {
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none",
            size: e === "sm" ? 14 : e === "lg" ? 20 : 16
          }
        )
      ] }),
      _ && /* @__PURE__ */ i("p", { id: `${w}-error`, className: "text-xs text-error", children: n }),
      !_ && a && /* @__PURE__ */ i("p", { id: `${w}-helper`, className: "text-xs text-neutral-500", children: a })
    ] });
  }
);
ra.displayName = "Select";
const li = {
  sm: "min-h-[32px] px-3 py-1 text-xs",
  md: "min-h-[38px] px-3.5 py-1.5 text-[13px]",
  lg: "min-h-[44px] px-4 py-2 text-sm"
}, si = {
  sm: "px-1.5 py-0.5 text-2xs gap-0.5",
  md: "px-2 py-0.5 text-xs gap-1",
  lg: "px-2.5 py-1 text-xs gap-1"
}, ci = {
  sm: "pl-7",
  md: "pl-9",
  lg: "pl-11"
}, pi = {
  sm: 12,
  md: 14,
  lg: 14
}, di = {
  sm: 14,
  md: 16,
  lg: 20
}, ui = { base: "bg-primary-soft text-primary-ink", hover: "hover:bg-primary-line" }, mi = X(
  ({
    options: e,
    value: t,
    defaultValue: a = [],
    onChange: n,
    size: r = "md",
    label: o,
    helperText: l,
    error: s,
    placeholder: p = "Select...",
    fullWidth: d = !1,
    disabled: c = !1,
    maxItems: m,
    searchable: g = !0,
    leftIcon: f,
    className: j,
    id: A
  }, R) => {
    const k = A || `multiselect-${Math.random().toString(36).slice(2, 9)}`, w = !!s, _ = t !== void 0, [b, u] = re(a), y = _ ? t : b, [I, Q] = re(""), [q, E] = re(!1), [P, V] = re(-1), Y = ce(null), $ = ce(null), L = ce(null), Z = K(
      (S) => {
        _ || u(S), n == null || n(S);
      },
      [_, n]
    ), J = he(() => e.filter((S) => {
      const D = y.includes(S.value), U = !I || S.label.toLowerCase().includes(I.toLowerCase());
      return !D && U;
    }), [e, y, I]), te = m === void 0 || y.length < m, B = K(
      (S) => {
        var N;
        if (!te || c) return;
        const D = e.find((M) => M.value === S);
        if (D != null && D.disabled) return;
        const U = [...y, S];
        Z(U), Q(""), V(-1), (N = $.current) == null || N.focus();
      },
      [te, c, e, y, Z]
    ), x = K(
      (S, D) => {
        var N;
        if (D == null || D.stopPropagation(), c) return;
        const U = y.filter((M) => M !== S);
        Z(U), (N = $.current) == null || N.focus();
      },
      [c, y, Z]
    ), C = K(
      (S, D) => {
        const U = J.length;
        if (U === 0) return -1;
        for (let N = 0; N < U; N++) {
          const M = (S + D * (N + 1) + U) % U;
          if (!J[M].disabled) return M;
        }
        return -1;
      },
      [J]
    ), z = K(() => J.findIndex((S) => !S.disabled), [J]), F = K(
      (S) => {
        if (!c)
          switch (S.key) {
            case "ArrowDown": {
              S.preventDefault(), q ? V((D) => C(D, 1)) : (E(!0), V(z()));
              break;
            }
            case "ArrowUp": {
              S.preventDefault(), q && V((D) => C(D, -1));
              break;
            }
            case "Enter": {
              if (S.preventDefault(), q && P >= 0 && P < J.length) {
                const D = J[P];
                D.disabled || B(D.value);
              } else q || E(!0);
              break;
            }
            case "Backspace": {
              if (I === "" && y.length > 0) {
                const D = y[y.length - 1];
                x(D);
              }
              break;
            }
            case "Escape": {
              S.preventDefault(), E(!1), V(-1);
              break;
            }
          }
      },
      [
        c,
        q,
        P,
        B,
        I,
        y,
        x,
        C,
        z
      ]
    );
    ue(() => {
      const S = (D) => {
        Y.current && !Y.current.contains(D.target) && (E(!1), V(-1), Q(""));
      };
      return document.addEventListener("mousedown", S), () => document.removeEventListener("mousedown", S);
    }, []), ue(() => {
      var S;
      P >= 0 && L.current && ((S = L.current.querySelectorAll('[role="option"]')[P]) == null || S.scrollIntoView({ block: "nearest" }));
    }, [P]);
    const W = () => {
      var S;
      c || ((S = $.current) == null || S.focus(), E(!0));
    }, G = (S) => {
      var D;
      return ((D = e.find((U) => U.value === S)) == null ? void 0 : D.label) ?? S;
    };
    return /* @__PURE__ */ v("div", { ref: R, className: h("flex flex-col gap-1.5", d && "w-full"), children: [
      o && /* @__PURE__ */ i("label", { htmlFor: `${k}-input`, className: "text-xs font-semibold text-neutral-600", children: o }),
      /* @__PURE__ */ v("div", { ref: Y, className: "relative", children: [
        f && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none z-10", children: f }),
        /* @__PURE__ */ v(
          "div",
          {
            onClick: W,
            className: h(
              // Base styles
              "flex flex-wrap items-center gap-1.5 w-full rounded-[10px] border bg-white cursor-text",
              "transition-colors duration-200",
              // Size styles
              li[r],
              // Left icon padding
              f && ci[r],
              // Right padding for chevron
              "pr-8",
              // Focus ring (applied when dropdown is open)
              q && !w && "ring-2 ring-primary border-primary",
              q && w && "ring-2 ring-error border-error",
              // Border color
              w ? "border-error" : "border-control",
              // Disabled state
              c && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              j
            ),
            "aria-invalid": w,
            "aria-describedby": w ? `${k}-error` : l ? `${k}-helper` : void 0,
            children: [
              y.map((S) => {
                const D = ui;
                return /* @__PURE__ */ v(
                  "span",
                  {
                    className: h(
                      "inline-flex items-center rounded-full font-semibold",
                      "transition-colors duration-150",
                      D.base,
                      !c && D.hover,
                      si[r]
                    ),
                    children: [
                      G(S),
                      !c && /* @__PURE__ */ i(
                        "button",
                        {
                          type: "button",
                          onClick: (U) => x(S, U),
                          className: h(
                            "inline-flex items-center justify-center rounded-sm transition-colors",
                            D.hover
                          ),
                          "aria-label": `Remove ${G(S)}`,
                          tabIndex: -1,
                          children: /* @__PURE__ */ i(Ee, { size: pi[r] })
                        }
                      )
                    ]
                  },
                  S
                );
              }),
              g ? /* @__PURE__ */ i(
                "input",
                {
                  ref: $,
                  id: `${k}-input`,
                  type: "text",
                  value: I,
                  onChange: (S) => {
                    Q(S.target.value), q || E(!0), V(0);
                  },
                  onFocus: () => {
                    c || E(!0);
                  },
                  onKeyDown: F,
                  placeholder: y.length === 0 ? p : "",
                  disabled: c,
                  className: h(
                    "flex-1 min-w-[60px] outline-none bg-transparent",
                    "placeholder:text-neutral-500",
                    c && "cursor-not-allowed"
                  ),
                  role: "combobox",
                  "aria-expanded": q,
                  "aria-controls": `${k}-listbox`,
                  "aria-activedescendant": P >= 0 ? `${k}-option-${P}` : void 0,
                  "aria-autocomplete": "list",
                  autoComplete: "off"
                }
              ) : /* @__PURE__ */ v(fe, { children: [
                y.length === 0 && /* @__PURE__ */ i("span", { className: "text-neutral-500", children: p }),
                /* @__PURE__ */ i(
                  "input",
                  {
                    ref: $,
                    id: `${k}-input`,
                    className: "absolute opacity-0 w-0 h-0",
                    onFocus: () => {
                      c || E(!0);
                    },
                    onKeyDown: F,
                    disabled: c,
                    tabIndex: 0,
                    role: "combobox",
                    "aria-expanded": q,
                    "aria-controls": `${k}-listbox`,
                    "aria-activedescendant": P >= 0 ? `${k}-option-${P}` : void 0,
                    readOnly: !0
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ i(
          Ae,
          {
            className: h(
              "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none transition-transform duration-200",
              q && "rotate-180"
            ),
            size: di[r]
          }
        ),
        q && /* @__PURE__ */ i(
          "ul",
          {
            ref: L,
            id: `${k}-listbox`,
            role: "listbox",
            "aria-multiselectable": "true",
            className: h(
              "absolute z-50 mt-1 w-full rounded-xl border border-neutral-200 bg-white p-1 shadow-menu",
              "max-h-60 overflow-auto",
              "py-1"
            ),
            children: J.length === 0 ? /* @__PURE__ */ i("li", { className: "px-3 py-2 text-xs text-neutral-500", children: I ? "No matching options" : "No options available" }) : J.map((S, D) => /* @__PURE__ */ i(
              "li",
              {
                id: `${k}-option-${D}`,
                role: "option",
                "aria-selected": y.includes(S.value),
                "aria-disabled": S.disabled || !te,
                onClick: () => {
                  !S.disabled && te && B(S.value);
                },
                className: h(
                  "rounded-[7px] px-3 py-2 text-[13px] leading-5 transition-colors duration-100",
                  // Disabled state (takes precedence over other visual states)
                  S.disabled || !te ? "text-neutral-400 cursor-not-allowed select-none" : h(
                    "cursor-pointer",
                    D === P ? "bg-primary-soft text-primary-ink font-semibold" : "text-neutral-700 hover:bg-primary-soft"
                  )
                ),
                children: S.label
              },
              S.value
            ))
          }
        )
      ] }),
      w && /* @__PURE__ */ i("p", { id: `${k}-error`, className: "text-xs text-error", children: s }),
      !w && l && /* @__PURE__ */ i("p", { id: `${k}-helper`, className: "text-xs text-neutral-500", children: l })
    ] });
  }
);
mi.displayName = "MultiSelect";
const fi = {
  "bottom-start": "top-full left-0",
  bottom: "top-full left-1/2 -translate-x-1/2",
  "bottom-end": "top-full right-0",
  "top-start": "bottom-full left-0",
  top: "bottom-full left-1/2 -translate-x-1/2",
  "top-end": "bottom-full right-0",
  "left-start": "right-full top-0",
  left: "right-full top-1/2 -translate-y-1/2",
  "left-end": "right-full bottom-0",
  "right-start": "left-full top-0",
  right: "left-full top-1/2 -translate-y-1/2",
  "right-end": "left-full bottom-0"
};
function xi(e, t) {
  return e.startsWith("bottom") ? { marginTop: t } : e.startsWith("top") ? { marginBottom: t } : e.startsWith("left") ? { marginRight: t } : e.startsWith("right") ? { marginLeft: t } : {};
}
const oa = X(
  ({
    trigger: e,
    children: t,
    placement: a = "bottom-start",
    offset: n = 4,
    disabled: r = !1,
    open: o,
    onOpenChange: l,
    triggerClassName: s,
    contentClassName: p,
    className: d,
    ...c
  }, m) => {
    const g = o !== void 0, [f, j] = re(!1), A = g ? o : f, R = ce(null), k = ce(null), w = ce(null), _ = K(
      (Q) => {
        g || j(Q), l == null || l(Q);
      },
      [g, l]
    ), b = K(() => _(!1), [_]), u = K(() => {
      r || _(!A);
    }, [r, A, _]), y = K(
      (Q) => {
        var q;
        Q.key === "Escape" && (Q.preventDefault(), b(), (q = w.current) == null || q.focus()), Q.key === "Tab" && b();
      },
      [b]
    );
    ue(() => {
      const Q = (q) => {
        R.current && !R.current.contains(q.target) && b();
      };
      return document.addEventListener("mousedown", Q), () => document.removeEventListener("mousedown", Q);
    }, [b]);
    const I = `dropdown-${ce(Math.random().toString(36).slice(2, 9)).current}`;
    return /* @__PURE__ */ v(
      "div",
      {
        ref: R,
        className: h("relative inline-flex items-center", d),
        ...c,
        children: [
          /* @__PURE__ */ i(
            "div",
            {
              ref: w,
              role: "button",
              tabIndex: r ? -1 : 0,
              "aria-haspopup": "true",
              "aria-expanded": A,
              "aria-controls": A ? `${I}-panel` : void 0,
              "aria-disabled": r,
              onClick: u,
              onKeyDown: y,
              className: h(
                "inline-flex",
                s,
                r && "opacity-50 cursor-not-allowed pointer-events-none"
              ),
              children: e
            }
          ),
          A && /* @__PURE__ */ i(
            "div",
            {
              ref: (Q) => {
                k.current = Q, typeof m == "function" ? m(Q) : m && (m.current = Q);
              },
              id: `${I}-panel`,
              onKeyDown: y,
              style: xi(a, n),
              className: h(
                "absolute z-50 w-max",
                "rounded-xl border border-neutral-200 bg-white p-1 shadow-menu",
                "animate-fade-in",
                fi[a],
                p
              ),
              children: t
            }
          )
        ]
      }
    );
  }
);
oa.displayName = "Dropdown";
const vi = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-4 py-2.5 text-base"
}, hi = {
  sm: "w-3.5 h-3.5",
  md: "w-4 h-4",
  lg: "w-5 h-5"
}, gi = X(
  ({
    card: e,
    items: t,
    onSelect: a,
    trigger: n,
    placement: r = "bottom-start",
    offset: o = 4,
    size: l = "md",
    disabled: s = !1,
    className: p,
    ...d
  }, c) => {
    const [m, g] = re(!1), [f, j] = re(-1), A = ce(null), R = t.filter((E) => !E.disabled), k = K(
      (E, P) => {
        const V = t.length;
        if (V === 0) return -1;
        for (let Y = 0; Y < V; Y++) {
          const $ = (E + P * (Y + 1) + V) % V;
          if (!t[$].disabled) return $;
        }
        return -1;
      },
      [t]
    ), w = K(() => t.findIndex((E) => !E.disabled), [t]), _ = K(() => {
      for (let E = t.length - 1; E >= 0; E--)
        if (!t[E].disabled) return E;
      return -1;
    }, [t]), b = K(() => {
      s || R.length === 0 || (g(!0), j(-1));
    }, [s, R.length]), u = K(() => {
      g(!1), j(-1);
    }, []), y = K(
      (E) => {
        var P;
        E.disabled || ((P = E.onClick) == null || P.call(E), a == null || a(E.value), u());
      },
      [a, u]
    ), I = K(
      (E) => {
        E ? b() : u();
      },
      [b, u]
    ), Q = K(
      (E) => {
        if (!s)
          switch (E.key) {
            case "ArrowDown": {
              E.preventDefault(), m ? j(
                (P) => P === -1 ? w() : k(P, 1)
              ) : b();
              break;
            }
            case "ArrowUp": {
              E.preventDefault(), m ? j(
                (P) => P === -1 ? _() : k(P, -1)
              ) : b();
              break;
            }
            case "Enter":
            case " ": {
              if (E.preventDefault(), m && f >= 0 && f < t.length) {
                const P = t[f];
                P.href && !P.disabled && (window.location.href = P.href), y(P);
              } else m || b();
              break;
            }
          }
      },
      [
        s,
        m,
        f,
        t,
        b,
        y,
        k,
        w,
        _
      ]
    );
    ue(() => {
      var E;
      f >= 0 && A.current && ((E = A.current.querySelectorAll('[role="menuitem"]')[f]) == null || E.scrollIntoView({ block: "nearest" }));
    }, [f]);
    const q = (E, P) => {
      const V = P === f, Y = /* @__PURE__ */ v(fe, { children: [
        E.icon && /* @__PURE__ */ i(
          "span",
          {
            className: h(
              "flex-shrink-0",
              hi[l],
              E.danger && !E.disabled ? "text-error" : "text-neutral-400",
              V && !E.danger && "text-primary"
            ),
            children: E.icon
          }
        ),
        /* @__PURE__ */ i("span", { className: "flex-1 truncate", children: E.label }),
        E.badge && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500", children: E.badge })
      ] }), $ = h(
        "flex items-center gap-2 w-full rounded-[7px] text-[13px]",
        "transition-colors duration-100",
        vi[l],
        E.disabled ? "text-neutral-300 cursor-not-allowed opacity-50" : h(
          "cursor-pointer",
          E.danger ? h("text-error", V ? "bg-error/10" : "hover:bg-error/10") : h(
            "text-neutral-700",
            V ? "bg-primary-soft text-primary-ink" : "hover:bg-primary-soft"
          )
        )
      ), L = () => {
        var Z;
        E.disabled || ((Z = E.onClick) == null || Z.call(E), a == null || a(E.value), u());
      };
      return /* @__PURE__ */ v("div", { children: [
        E.dividerBefore && /* @__PURE__ */ i("div", { className: "my-1 border-t border-neutral-200", role: "separator" }),
        E.href && !E.disabled ? /* @__PURE__ */ i(
          "a",
          {
            href: E.href,
            role: "menuitem",
            tabIndex: -1,
            className: $,
            onClick: (Z) => {
              var J;
              (J = E.onClick) == null || J.call(E), a == null || a(E.value), u(), E.onClick && Z.preventDefault();
            },
            onMouseEnter: () => j(P),
            onMouseLeave: () => j(-1),
            "aria-disabled": E.disabled,
            children: Y
          }
        ) : /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            role: "menuitem",
            tabIndex: -1,
            className: h($, "text-left"),
            onClick: L,
            onMouseEnter: () => j(P),
            onMouseLeave: () => j(-1),
            disabled: E.disabled,
            "aria-disabled": E.disabled,
            children: Y
          }
        )
      ] }, E.value);
    };
    return /* @__PURE__ */ i(
      oa,
      {
        ref: c,
        trigger: n,
        placement: r,
        offset: o,
        disabled: s,
        open: m,
        onOpenChange: I,
        onKeyDown: Q,
        contentClassName: "min-w-[180px] py-1 px-1 max-h-80 overflow-auto",
        className: p,
        ...d,
        children: /* @__PURE__ */ v("div", { ref: A, role: "menu", "aria-orientation": "vertical", children: [
          e && /* @__PURE__ */ v("div", { children: [
            e,
            /* @__PURE__ */ i("div", { className: "my-1 border-t border-neutral-200", role: "separator" })
          ] }),
          t.map((E, P) => q(E, P))
        ] })
      }
    );
  }
);
gi.displayName = "DropdownMenu";
const bi = X(
  ({
    label: e,
    helperText: t,
    error: a,
    fullWidth: n = !1,
    showCount: r = !1,
    maxLength: o,
    disabled: l,
    className: s,
    id: p,
    value: d,
    ...c
  }, m) => {
    const g = p || `textarea-${Math.random().toString(36).slice(2, 9)}`, f = !!a, j = typeof d == "string" ? d.length : 0;
    return /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1.5", n && "w-full"), children: [
      e && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: g,
          className: "text-xs font-semibold text-neutral-600",
          children: e
        }
      ),
      /* @__PURE__ */ i(
        "textarea",
        {
          ref: m,
          id: g,
          disabled: l,
          maxLength: o,
          value: d,
          className: h(
            // Base styles
            "w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[13px] leading-5",
            "transition-colors duration-200",
            "placeholder:text-neutral-500",
            "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
            "resize-y min-h-[100px]",
            // Border color
            f ? "border-error focus:ring-error focus:border-error" : "border-control",
            // Disabled state
            l && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
            s
          ),
          "aria-invalid": f,
          "aria-describedby": f ? `${g}-error` : t ? `${g}-helper` : void 0,
          ...c
        }
      ),
      /* @__PURE__ */ v("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ v("div", { children: [
          f && /* @__PURE__ */ i("p", { id: `${g}-error`, className: "text-xs text-error", children: a }),
          !f && t && /* @__PURE__ */ i("p", { id: `${g}-helper`, className: "text-xs text-neutral-500", children: t })
        ] }),
        r && o && /* @__PURE__ */ v("span", { className: "text-xs text-neutral-500 tabular-nums", children: [
          j,
          "/",
          o
        ] })
      ] })
    ] });
  }
);
bi.displayName = "Textarea";
let Qe = null;
function yi() {
  return Qe || (Qe = Promise.all([
    import("./index-CoxFaAXp.js").then((e) => e.i),
    // prismjs core ships markup/css/clike/javascript — no grammars eagerly imported
    import("./prism-Cf1uOsrN.js").then((e) => e.p)
  ]).then(([e, t]) => ({
    Editor: e.default ?? e,
    Prism: t.default ?? t
  }))), Qe;
}
const wi = {
  json: () => import("./prism-json-iVb7He6L.js"),
  bash: () => import("./prism-bash-zSjFhtUz.js"),
  yaml: () => import("./prism-yaml-DwdKlmeG.js"),
  markdown: () => import("./prism-markdown-tjNeCMi3.js"),
  sql: () => import("./prism-sql-8Y2-THrf.js"),
  jsx: () => import("./prism-jsx-yfun9EDN.js"),
  typescript: () => import("./prism-typescript-BFOjW12f.js"),
  // tsx depends on both jsx and typescript being registered first
  tsx: async () => {
    await import("./prism-jsx-yfun9EDN.js"), await import("./prism-typescript-BFOjW12f.js"), await import("./prism-tsx-D_jjxt3I.js");
  }
}, Et = /* @__PURE__ */ new Map();
function ki(e, t) {
  if (e.languages[t]) return Promise.resolve();
  const a = wi[t];
  if (!a) return Promise.resolve();
  let n = Et.get(t);
  return n || (n = a(), Et.set(t, n)), n;
}
const Ni = /\b(?:SELECT|FROM|WHERE|GROUP\s+BY|ORDER\s+BY|HAVING|QUALIFY|WINDOW|LIMIT|OFFSET|WITH|UNION(?:\s+ALL)?|INTERSECT|EXCEPT|(?:(?:LEFT|RIGHT|FULL|INNER|CROSS|NATURAL|ASOF|POSITIONAL|SEMI|ANTI)\s+)?(?:OUTER\s+)?JOIN|ON|USING|VALUES)\b/i, Ei = [
  "IN",
  "OVER",
  "FILTER",
  "AS",
  "VALUES",
  "EXISTS",
  "ANY",
  "ALL",
  "SOME",
  "USING",
  "ON",
  "AND",
  "OR",
  "NOT",
  "WHEN",
  "THEN",
  "ELSE",
  "FROM",
  "JOIN",
  "WHERE",
  "SELECT",
  "WITH",
  "WINDOW",
  "INTO",
  "TABLE",
  "ROW",
  "ROWS",
  "PARTITION",
  "BY",
  "BETWEEN",
  "LIKE",
  "ILIKE",
  "IS",
  "UNION",
  "INTERSECT",
  "EXCEPT",
  "LATERAL",
  "RANGE",
  "GROUPS",
  "CASE",
  "END",
  "DISTINCT",
  "QUALIFY",
  "HAVING",
  "LIMIT"
].join("|"), ji = new RegExp(
  String.raw`\b(?!(?:${Ei})\b)[a-z_][a-z0-9_]*(?=\s*\()`,
  "i"
), Ci = /\b(?:FILTER|EXCLUDE|AND|BETWEEN|ILIKE|IN|IS|LIKE|NOT|OR|SIMILAR|GLOB)\b/i, Si = /[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|::?/;
let Se = null;
function _i(e) {
  const t = e.languages.sql;
  if (t)
    return (Se == null ? void 0 : Se.from) !== t && (Se = {
      from: t,
      grammar: {
        comment: t.comment,
        variable: t.variable,
        string: t.string,
        identifier: t.identifier,
        clause: Ni,
        function: ji,
        keyword: [].concat(t.keyword, Ci),
        boolean: t.boolean,
        number: t.number,
        operator: Si,
        punctuation: t.punctuation
      }
    }), Se.grammar;
}
function Ai(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Re = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  fontSize: 13,
  lineHeight: 1.5
}, Di = X(
  ({
    label: e,
    helperText: t,
    error: a,
    fullWidth: n = !1,
    value: r,
    onValueChange: o,
    language: l = "javascript",
    placeholder: s,
    tabSize: p = 2,
    insertSpaces: d = !0,
    minHeight: c = 120,
    displayOnly: m = !1,
    showLineNumbers: g = !1,
    showCount: f = !1,
    showCopyButton: j = !1,
    disabled: A = !1,
    className: R,
    id: k,
    ...w
  }, _) => {
    const b = Xt(), u = k || `code-editor-${b}`, y = !!a, [I, Q] = re(null), [q, E] = re(null), [P, V] = re(!1), Y = ce(null);
    ue(() => {
      let C = !0;
      return (async () => {
        const z = await yi();
        C && (Q(z), await ki(z.Prism, l), C && E(l));
      })(), () => {
        C = !1;
      };
    }, [l]), ue(
      () => () => {
        Y.current && clearTimeout(Y.current);
      },
      []
    );
    const $ = I == null ? void 0 : I.Prism, L = !!$ && q === l, Z = (C) => {
      if ($ && L) {
        const z = (l === "sql" ? _i($) : $.languages[l]) ?? $.languages.javascript;
        if (z) return $.highlight(C, z, l);
      }
      return Ai(C);
    }, J = () => {
      var C;
      (C = navigator.clipboard) == null || C.writeText(r), V(!0), Y.current && clearTimeout(Y.current), Y.current = setTimeout(() => V(!1), 2e3);
    }, te = Math.max(1, r.split(`
`).length), B = y ? `${u}-error` : t ? `${u}-helper` : void 0, x = m || !I ? (
      // Display-only, or fallback before the editor lib resolves.
      m ? /* @__PURE__ */ i(
        "pre",
        {
          className: "m-0 overflow-auto px-4 py-3",
          style: { ...Re, minHeight: c },
          children: /* @__PURE__ */ i("code", { dangerouslySetInnerHTML: { __html: Z(r) } })
        }
      ) : (
        // Editable fallback: a plain textarea so there is no layout shift.
        /* @__PURE__ */ i(
          "textarea",
          {
            id: u,
            value: r,
            disabled: A,
            placeholder: s,
            spellCheck: !1,
            onChange: (C) => o == null ? void 0 : o(C.target.value),
            className: "m-0 w-full resize-none border-0 bg-transparent px-4 py-3 focus:outline-none",
            style: { ...Re, minHeight: c }
          }
        )
      )
    ) : /* @__PURE__ */ i(
      I.Editor,
      {
        value: r,
        onValueChange: (C) => o == null ? void 0 : o(C),
        highlight: Z,
        padding: { top: 12, right: 16, bottom: 12, left: 16 },
        tabSize: p,
        insertSpaces: d,
        textareaId: u,
        disabled: A,
        placeholder: s,
        style: { ...Re, minHeight: c },
        textareaClassName: "focus:outline-none"
      }
    );
    return /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1.5", n && "w-full"), children: [
      e && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: u,
          className: "text-xs font-semibold text-neutral-600",
          children: e
        }
      ),
      /* @__PURE__ */ v("div", { className: "relative", children: [
        j && /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            onClick: J,
            "aria-label": P ? "Copied" : "Copy code",
            className: h(
              "absolute right-2 top-2 z-10 rounded-lg p-1.5",
              "bg-white text-neutral-500 border border-neutral-200",
              "transition-colors hover:bg-neutral-100 hover:text-neutral-700",
              "focus:outline-none focus:ring-2 focus:ring-primary"
            ),
            children: P ? /* @__PURE__ */ i(Fe, { size: 16, className: "text-success" }) : /* @__PURE__ */ i(cn, { size: 16 })
          }
        ),
        /* @__PURE__ */ i(
          "div",
          {
            ref: _,
            "aria-invalid": y || void 0,
            "aria-describedby": B,
            "data-language": l,
            className: h(
              "omnitok-code-editor",
              "overflow-hidden rounded-[10px] border bg-white",
              "transition-colors duration-200",
              !m && !A && "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20",
              y ? "border-error focus-within:border-error focus-within:ring-error/20" : "border-control",
              A && "cursor-not-allowed bg-neutral-100 text-neutral-500",
              R
            ),
            ...w,
            children: /* @__PURE__ */ v("div", { className: "flex", children: [
              g && /* @__PURE__ */ i(
                "div",
                {
                  "aria-hidden": "true",
                  className: "select-none border-r border-neutral-200 bg-neutral-50 py-3 pl-4 pr-3 text-right text-neutral-500 tabular-nums",
                  style: Re,
                  children: Array.from({ length: te }, (C, z) => /* @__PURE__ */ i("div", { children: z + 1 }, z))
                }
              ),
              /* @__PURE__ */ i("div", { className: "min-w-0 flex-1", children: x })
            ] })
          }
        )
      ] }),
      (y || t || f && !m) && /* @__PURE__ */ v("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ v("div", { children: [
          y && /* @__PURE__ */ i("p", { id: `${u}-error`, className: "text-xs text-error", children: a }),
          !y && t && /* @__PURE__ */ i("p", { id: `${u}-helper`, className: "text-xs text-neutral-500", children: t })
        ] }),
        f && !m && /* @__PURE__ */ v("span", { className: "text-xs text-neutral-500 tabular-nums", children: [
          te,
          " ",
          te === 1 ? "line" : "lines",
          " · ",
          r.length,
          " chars"
        ] })
      ] })
    ] });
  }
);
Di.displayName = "CodeEditor";
const Ti = {
  checked: "peer-checked:bg-primary peer-checked:border-primary",
  ring: "peer-focus:ring-primary"
}, Oi = { checked: "peer-checked:bg-primary", ring: "peer-focus:ring-primary" }, la = X(
  ({
    label: e,
    description: t,
    error: a,
    indeterminate: n,
    toggle: r = !1,
    onCheckedChange: o,
    disabled: l,
    className: s,
    id: p,
    onChange: d,
    ...c
  }, m) => {
    const g = p || `checkbox-${Math.random().toString(36).slice(2, 9)}`, f = !!a, j = (k) => {
      d == null || d(k), o == null || o(k.target.checked);
    }, A = () => {
      const k = Ti;
      return /* @__PURE__ */ i(
        "div",
        {
          className: h(
            "w-[18px] h-[18px] rounded-[5px] border-2 transition-colors",
            "flex items-center justify-center",
            "peer-focus:ring-2 peer-focus:ring-offset-2",
            "[&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100",
            k.ring,
            k.checked,
            f ? "border-error" : "border-neutral-400 peer-hover:border-primary"
          ),
          children: n ? /* @__PURE__ */ i(Mn, { className: "w-3 h-3 text-white transition-opacity" }) : /* @__PURE__ */ i(Fe, { className: "w-3 h-3 text-white transition-opacity" })
        }
      );
    }, R = () => {
      const k = Oi;
      return /* @__PURE__ */ i(
        "div",
        {
          className: h(
            "relative w-11 h-6 rounded-full transition-colors",
            "peer-focus:ring-2 peer-focus:ring-offset-2",
            "peer-checked:[&>div]:translate-x-5",
            k.ring,
            k.checked,
            f ? "bg-error/30" : "bg-neutral-400"
          ),
          children: /* @__PURE__ */ i(
            "div",
            {
              className: h(
                "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white",
                "shadow-sm transition-transform duration-200"
              )
            }
          )
        }
      );
    };
    return /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1", s), children: [
      /* @__PURE__ */ v(
        "label",
        {
          htmlFor: g,
          className: h(
            "flex items-start gap-3 cursor-pointer",
            l && "cursor-not-allowed opacity-60"
          ),
          children: [
            /* @__PURE__ */ v("div", { className: h("relative flex items-center", r ? "justify-start" : "justify-center"), children: [
              /* @__PURE__ */ i(
                "input",
                {
                  ref: m,
                  type: "checkbox",
                  id: g,
                  disabled: l,
                  className: "peer sr-only",
                  "aria-invalid": f,
                  onChange: j,
                  ...c
                }
              ),
              r ? R() : A()
            ] }),
            (e || t) && /* @__PURE__ */ v("div", { className: "flex flex-col", children: [
              e && /* @__PURE__ */ i("span", { className: "text-[13px] font-medium text-neutral-800", children: e }),
              t && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500", children: t })
            ] })
          ]
        }
      ),
      f && /* @__PURE__ */ i("p", { className: h("text-xs text-error", r ? "ml-14" : "ml-8"), children: a })
    ] });
  }
);
la.displayName = "Checkbox";
const Pi = X(
  ({ label: e, description: t, error: a, disabled: n, className: r, id: o, ...l }, s) => {
    const p = o || `radio-${Math.random().toString(36).slice(2, 9)}`, d = !!a;
    return /* @__PURE__ */ v("div", { className: h("flex flex-col gap-1", r), children: [
      /* @__PURE__ */ v(
        "label",
        {
          htmlFor: p,
          className: h(
            "flex items-start gap-3 cursor-pointer",
            n && "cursor-not-allowed opacity-60"
          ),
          children: [
            /* @__PURE__ */ v("div", { className: "relative flex items-center justify-center", children: [
              /* @__PURE__ */ i(
                "input",
                {
                  ref: s,
                  type: "radio",
                  id: p,
                  disabled: n,
                  className: "peer sr-only",
                  "aria-invalid": d,
                  ...l
                }
              ),
              /* @__PURE__ */ i(
                "div",
                {
                  className: h(
                    "w-[18px] h-[18px] rounded-full border-2 transition-colors",
                    "flex items-center justify-center",
                    "peer-focus:ring-2 peer-focus:ring-primary peer-focus:ring-offset-2",
                    "peer-checked:border-primary",
                    d ? "border-error" : "border-neutral-400 peer-hover:border-primary"
                  ),
                  children: /* @__PURE__ */ i("div", { className: "w-2 h-2 rounded-full bg-primary scale-0 peer-checked:scale-100 transition-transform" })
                }
              )
            ] }),
            (e || t) && /* @__PURE__ */ v("div", { className: "flex flex-col", children: [
              e && /* @__PURE__ */ i("span", { className: "text-[13px] font-medium text-neutral-800", children: e }),
              t && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500", children: t })
            ] })
          ]
        }
      ),
      d && /* @__PURE__ */ i("p", { className: "text-xs text-error ml-8", children: a })
    ] });
  }
);
Pi.displayName = "Radio";
const Ri = {
  default: "bg-white border border-neutral-200 rounded-[14px] shadow-card",
  bordered: "bg-white border border-neutral-300 rounded-[14px]",
  elevated: "bg-white border border-neutral-200 rounded-[14px] shadow-card-hover"
}, Ii = X(
  ({ children: e, noPadding: t = !1, hoverable: a = !1, variant: n = "default", className: r, ...o }, l) => /* @__PURE__ */ i(
    "div",
    {
      ref: l,
      className: h(
        Ri[n],
        !t && "p-4",
        a && "transition-[box-shadow,border-color] duration-150 hover:shadow-card-hover hover:border-primary/30 cursor-pointer",
        r
      ),
      ...o,
      children: e
    }
  )
);
Ii.displayName = "Card";
const Mi = X(
  ({ children: e, action: t, className: a, ...n }, r) => /* @__PURE__ */ v(
    "div",
    {
      ref: r,
      className: h(
        // v3: the header is part of the white card, not a coloured band.
        "flex items-center justify-between gap-3 px-4 py-3 first:rounded-t-[14px]",
        "bg-white text-neutral-800 border-b border-neutral-200",
        a
      ),
      ...n,
      children: [
        /* @__PURE__ */ i("div", { className: "font-display text-[15px] font-extrabold leading-6", children: e }),
        t && /* @__PURE__ */ i("div", { children: t })
      ]
    }
  )
);
Mi.displayName = "CardHeader";
const zi = X(
  ({ children: e, className: t, ...a }, n) => /* @__PURE__ */ i("div", { ref: n, className: h("p-4", t), ...a, children: e })
);
zi.displayName = "CardBody";
const Li = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
  between: "justify-between"
}, $i = X(
  ({ children: e, align: t = "right", className: a, ...n }, r) => /* @__PURE__ */ i(
    "div",
    {
      ref: r,
      className: h(
        "flex items-center gap-3 px-4 py-3 bg-[#FAFAFC] border-t border-neutral-200 text-xs text-neutral-600 last:rounded-b-[14px]",
        Li[t],
        a
      ),
      ...n,
      children: e
    }
  )
);
$i.displayName = "CardFooter";
const Fi = {
  // v3: tint behind, the dark tone in front (>= 5:1 on every tint).
  primary: "bg-primary-soft text-primary-ink",
  neutral: "bg-neutral-100 text-neutral-700",
  success: "bg-success-soft text-success-dark",
  warning: "bg-warning-soft text-warning-dark",
  error: "bg-error-soft text-error-dark",
  info: "bg-info-soft text-info-dark"
}, qi = {
  sm: "px-2 py-0.5 text-2xs",
  md: "px-2.5 py-0.5 text-xs",
  lg: "px-3 py-1 text-[13px]"
}, Bi = {
  primary: "bg-primary",
  neutral: "bg-neutral-400",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info"
}, Wi = X(
  ({
    children: e,
    variant: t = "primary",
    size: a = "md",
    pill: n = !1,
    dot: r = !1,
    className: o,
    ...l
  }, s) => r ? /* @__PURE__ */ i(
    "span",
    {
      ref: s,
      className: h(
        "inline-block rounded-full",
        a === "sm" && "w-2 h-2",
        a === "md" && "w-2.5 h-2.5",
        a === "lg" && "w-3 h-3",
        Bi[t],
        o
      ),
      ...l
    }
  ) : /* @__PURE__ */ i(
    "span",
    {
      ref: s,
      className: h(
        "inline-flex items-center font-semibold tabular-nums",
        n ? "rounded-full" : "rounded-[7px]",
        Fi[t],
        qi[a],
        o
      ),
      ...l,
      children: e
    }
  )
);
Wi.displayName = "Badge";
const jt = {
  xs: "w-6 h-6 text-2xs",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-xl"
}, Ui = {
  xs: "w-1.5 h-1.5 border",
  sm: "w-2 h-2 border",
  md: "w-2.5 h-2.5 border-2",
  lg: "w-3 h-3 border-2",
  xl: "w-4 h-4 border-2"
}, Hi = {
  online: "bg-success",
  offline: "bg-neutral-400",
  busy: "bg-error",
  away: "bg-warning"
}, Ki = X(
  ({ size: e = "md", src: t, alt: a = "", initials: n, status: r, className: o, ...l }, s) => {
    const p = (d) => d ? d.split(" ").map((c) => c[0]).join("").toUpperCase().slice(0, 2) : "?";
    return /* @__PURE__ */ v("div", { ref: s, className: h("relative inline-block", o), children: [
      t ? /* @__PURE__ */ i(
        "img",
        {
          src: t,
          alt: a,
          className: h(
            "rounded-full object-cover",
            jt[e]
          ),
          ...l
        }
      ) : /* @__PURE__ */ i(
        "div",
        {
          className: h(
            "rounded-full flex items-center justify-center font-semibold",
            // v3: the action gradient (white initials >= 4.6:1 on both ends).
            "bg-[image:var(--omni-gradient-action)] text-white",
            jt[e]
          ),
          children: p(n || a)
        }
      ),
      r && /* @__PURE__ */ i(
        "span",
        {
          className: h(
            "absolute bottom-0 right-0 rounded-full border-white",
            Ui[e],
            Hi[r]
          )
        }
      )
    ] });
  }
);
Ki.displayName = "Avatar";
const Yi = {
  // v3: the state's tint, a 1px border of its colour and the dark tone for
  // text; the icon carries the shape (never colour alone).
  info: "bg-info-soft border-info/30 text-info-dark",
  success: "bg-success-soft border-success/30 text-success-dark",
  warning: "bg-warning-soft border-warning/30 text-warning-dark",
  error: "bg-error-soft border-error/30 text-error-dark"
}, Vi = {
  info: aa,
  success: ta,
  warning: na,
  error: gt
}, Gi = X(
  ({
    variant: e = "info",
    title: t,
    children: a,
    dismissible: n = !1,
    onDismiss: r,
    hideIcon: o = !1,
    className: l,
    ...s
  }, p) => {
    const d = Vi[e];
    return /* @__PURE__ */ v(
      "div",
      {
        ref: p,
        role: "alert",
        className: h(
          "flex gap-3 px-4 py-3.5 rounded-xl border",
          Yi[e],
          l
        ),
        ...s,
        children: [
          !o && /* @__PURE__ */ i(d, { "aria-hidden": "true", className: "flex-shrink-0 w-[18px] h-[18px] mt-0.5" }),
          /* @__PURE__ */ v("div", { className: "flex-1 min-w-0", children: [
            t && // Not a heading: an alert sits inside any outline level.
            /* @__PURE__ */ i("p", { className: "text-xs font-semibold mb-0.5", children: t }),
            /* @__PURE__ */ i("div", { className: "text-[13px] leading-5", children: a })
          ] }),
          n && /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: r,
              className: "flex-shrink-0 p-1 rounded hover:bg-black/5 transition-colors",
              "aria-label": "Dismiss",
              children: /* @__PURE__ */ i(Ee, { className: "w-4 h-4" })
            }
          )
        ]
      }
    );
  }
);
Gi.displayName = "Alert";
const Qi = {
  es: {
    // LoginPage
    "login.title": "Iniciar sesión",
    "login.subtitle": "Ingresa tus credenciales para continuar",
    "login.emailLabel": "Correo electrónico",
    "login.emailPlaceholder": "tu@email.com",
    "login.passwordLabel": "Contraseña",
    "login.passwordPlaceholder": "••••••••",
    "login.rememberMe": "Recordarme",
    "login.forgotPassword": "¿Olvidaste tu contraseña?",
    "login.submit": "Iniciar sesión",
    "login.split.heroTitle": "Te damos la bienvenida",
    "login.split.heroDescription": "Ingresa para seguir donde lo dejaste.",
    "login.showPassword": "Mostrar contraseña",
    "login.hidePassword": "Ocultar contraseña",
    "login.split.copyright": "© {year} Omnitok. Todos los derechos reservados.",
    // Pagination
    "pagination.ariaLabel": "Paginación",
    "pagination.firstPage": "Primera página",
    "pagination.lastPage": "Última página",
    "pagination.previousPage": "Página anterior",
    "pagination.nextPage": "Página siguiente",
    "pagination.info": "{start}-{end} de {total}",
    "pagination.itemsPerPage": "Elementos por página",
    // Shell v3 (Sidebar, BrandHeader, Layout)
    "sidebar.project": "Proyecto",
    "sidebar.chooseProject": "Elegir proyecto",
    "sidebar.changeProject": "Cambiar de proyecto",
    "sidebar.searchProject": "Buscar proyecto…",
    "sidebar.noProjects": "Ningún proyecto coincide",
    "sidebar.language": "Idioma",
    "sidebar.signOut": "Salir",
    "header.toggleMenu": "Mostrar u ocultar el menú",
    "header.poweredBy": "Powered by",
    "layout.closeMenu": "Cerrar menú"
  },
  en: {
    // LoginPage
    "login.title": "Sign in",
    "login.subtitle": "Enter your credentials to continue",
    "login.emailLabel": "Email",
    "login.emailPlaceholder": "you@email.com",
    "login.passwordLabel": "Password",
    "login.passwordPlaceholder": "••••••••",
    "login.rememberMe": "Remember me",
    "login.forgotPassword": "Forgot your password?",
    "login.submit": "Sign in",
    "login.split.heroTitle": "Welcome back",
    "login.showPassword": "Show password",
    "login.hidePassword": "Hide password",
    "login.split.heroDescription": "Sign in to pick up where you left off.",
    "login.split.copyright": "© {year} Omnitok. All rights reserved.",
    // Pagination
    "pagination.ariaLabel": "Pagination",
    "pagination.firstPage": "First page",
    "pagination.lastPage": "Last page",
    "pagination.previousPage": "Previous page",
    "pagination.nextPage": "Next page",
    "pagination.info": "{start}-{end} of {total}",
    "pagination.itemsPerPage": "Items per page",
    // Shell v3 (Sidebar, BrandHeader, Layout)
    "sidebar.project": "Project",
    "sidebar.chooseProject": "Choose a project",
    "sidebar.changeProject": "Change project",
    "sidebar.searchProject": "Search project…",
    "sidebar.noProjects": "No project matches",
    "sidebar.language": "Language",
    "sidebar.signOut": "Sign out",
    "header.toggleMenu": "Show or hide the menu",
    "header.poweredBy": "Powered by",
    "layout.closeMenu": "Close menu"
  },
  pt: {
    // LoginPage
    "login.title": "Entrar",
    "login.subtitle": "Informe suas credenciais para continuar",
    "login.emailLabel": "E-mail",
    "login.emailPlaceholder": "voce@email.com",
    "login.passwordLabel": "Senha",
    "login.passwordPlaceholder": "••••••••",
    "login.rememberMe": "Lembrar de mim",
    "login.forgotPassword": "Esqueceu sua senha?",
    "login.submit": "Entrar",
    "login.split.heroTitle": "Que bom ter você de volta",
    "login.split.heroDescription": "Entre para continuar de onde parou.",
    "login.showPassword": "Mostrar senha",
    "login.hidePassword": "Ocultar senha",
    "login.split.copyright": "© {year} Omnitok. Todos os direitos reservados.",
    // Pagination
    "pagination.ariaLabel": "Paginação",
    "pagination.firstPage": "Primeira página",
    "pagination.lastPage": "Última página",
    "pagination.previousPage": "Página anterior",
    "pagination.nextPage": "Próxima página",
    "pagination.info": "{start}-{end} de {total}",
    "pagination.itemsPerPage": "Itens por página",
    // Shell v3 (Sidebar, BrandHeader, Layout)
    "sidebar.project": "Projeto",
    "sidebar.chooseProject": "Escolher projeto",
    "sidebar.changeProject": "Trocar de projeto",
    "sidebar.searchProject": "Buscar projeto…",
    "sidebar.noProjects": "Nenhum projeto corresponde",
    "sidebar.language": "Idioma",
    "sidebar.signOut": "Sair",
    "header.toggleMenu": "Mostrar ou ocultar o menu",
    "header.poweredBy": "Powered by",
    "layout.closeMenu": "Fechar menu"
  }
}, Zi = /\{(\w+)\}/g;
function Ji(e, t) {
  if (!t) return e;
  const a = { ...e };
  for (const [n, r] of Object.entries(t))
    a[n] = { ...a[n] ?? {}, ...r };
  return a;
}
function qe({
  language: e,
  messagesByLanguage: t,
  fallbackLanguage: a = "en"
}) {
  const n = Ji(Qi, t);
  return {
    language: e,
    messagesByLanguage: n,
    t: (o, l) => {
      const s = n[e] ?? {}, p = n[a] ?? {}, d = s[o] ?? p[o] ?? o;
      return l ? d.replace(Zi, (c, m) => {
        const g = String(m), f = l[g];
        return f == null ? c : String(f);
      }) : d;
    }
  };
}
const Xi = qe({ language: "es" }), sa = vt(Xi);
function Mo({
  children: e,
  language: t,
  messages: a,
  fallbackLanguage: n = "es"
}) {
  const r = he(
    () => qe({ language: t, messagesByLanguage: a, fallbackLanguage: n }),
    [t, a, n]
  );
  return /* @__PURE__ */ i(sa.Provider, { value: r, children: e });
}
function je() {
  return xt(sa);
}
const er = "flex w-full items-center gap-2.5 rounded-lg px-3 text-left text-[12px] leading-tight text-[var(--omni-sb-text)] transition-colors duration-150 hover:bg-white/[.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40", tr = "bg-[color-mix(in_srgb,var(--omni-sb-accent)_12.5%,transparent)] text-white font-semibold shadow-[inset_3px_0_0_var(--omni-sb-accent)]", ar = "relative flex h-4 w-4 flex-shrink-0 items-center justify-center text-[var(--omni-sb-muted)] [&>svg]:h-4 [&>svg]:w-4", nr = "text-[var(--omni-sb-accent-ink)]";
function ir({
  item: e,
  collapsed: t,
  active: a,
  expanded: n,
  hasChildren: r,
  onPress: o,
  onAnchorClick: l
}) {
  const s = h(
    er,
    t ? "min-h-[38px] justify-center px-0" : "min-h-[36px] py-1.5",
    a && tr,
    r && !t && "font-semibold"
  ), p = /* @__PURE__ */ v(fe, { children: [
    /* @__PURE__ */ i("span", { className: h(ar, a && nr), children: e.icon ?? /* @__PURE__ */ i("span", { className: "h-1.5 w-1.5 rounded-full bg-current opacity-60" }) }),
    !t && /* @__PURE__ */ v(fe, { children: [
      /* @__PURE__ */ i("span", { className: "min-w-0 flex-1 truncate", children: e.label }),
      e.badge != null && e.badge !== "" && /* @__PURE__ */ i("span", { className: "rounded-full bg-[var(--omni-sb-badge)] px-1.5 py-px text-2xs font-bold leading-4 tabular-nums text-white", children: e.badge }),
      e.tag && /* @__PURE__ */ i("span", { className: "rounded border border-white/20 px-1 text-2xs font-semibold uppercase tracking-[.06em] text-[var(--omni-sb-muted)]", children: e.tag }),
      a && !r && /* @__PURE__ */ i("span", { "aria-hidden": "true", className: "h-1 w-1 flex-shrink-0 rounded-full bg-[var(--omni-sb-accent)]" }),
      r && /* @__PURE__ */ i(
        Ae,
        {
          "aria-hidden": "true",
          className: h("h-3.5 w-3.5 text-[var(--omni-sb-muted)] transition-transform", n && "rotate-180")
        }
      )
    ] }),
    t && r && /* @__PURE__ */ i(ht, { "aria-hidden": "true", className: "absolute right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-white/50" })
  ] }), d = {
    id: e.elementId,
    className: h(s, t && "relative"),
    title: t ? e.label : void 0,
    "aria-current": a && !r ? "page" : void 0
  };
  return e.href && !r ? /* @__PURE__ */ i("a", { href: e.href, onClick: l, ...d, children: p }) : /* @__PURE__ */ i("button", { type: "button", onClick: o, "aria-expanded": r ? n : void 0, ...d, children: p });
}
function lt({ item: e, collapsed: t, activeId: a, isExpanded: n, toggle: r, onItemClick: o, onCollapsedChange: l, level: s }) {
  const p = !!e.children && e.children.length > 0, d = e.active || e.id === a, c = p && n(e), m = (j) => {
    var R;
    j.ctrlKey || j.metaKey || j.shiftKey || j.button !== 0 || (j.preventDefault(), o == null || o(e), (R = e.onClick) == null || R.call(e));
  }, g = () => {
    var j, A;
    if (p) {
      t ? (l == null || l(!1), c || r(e)) : r(e), o == null || o(e), (j = e.onClick) == null || j.call(e);
      return;
    }
    o == null || o(e), (A = e.onClick) == null || A.call(e);
  }, f = p && c && !t && /* @__PURE__ */ i("div", { className: h("mt-0.5 space-y-px", e.kind === "section" ? "ml-5 border-l border-white/[.11] pl-1.5" : "ml-4"), children: e.children.map((j) => /* @__PURE__ */ i(
    lt,
    {
      item: j,
      collapsed: t,
      activeId: a,
      isExpanded: n,
      toggle: r,
      onItemClick: o,
      onCollapsedChange: l,
      level: s + 1
    },
    j.id
  )) });
  return e.kind === "section" ? /* @__PURE__ */ v("div", { children: [
    e.dividerBefore && /* @__PURE__ */ i("div", { className: "my-2 border-t border-white/[.11]", role: "separator" }),
    t ? /* @__PURE__ */ i("div", { className: "mx-1.5 my-2 border-t border-white/[.11]", role: "separator", "aria-label": e.label }) : /* @__PURE__ */ v("div", { className: "mx-2.5 mb-1 mt-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.1em] text-[var(--omni-sb-muted)]", children: [
      /* @__PURE__ */ i("span", { className: "truncate", children: e.label }),
      e.badge != null && e.badge !== "" && /* @__PURE__ */ v("span", { className: "font-medium", children: [
        "· ",
        e.badge
      ] })
    ] }),
    p && /* @__PURE__ */ i("div", { className: h("space-y-px", !t && "ml-5 border-l border-white/[.11] pl-1.5"), children: e.children.map((j) => /* @__PURE__ */ i(
      lt,
      {
        item: j,
        collapsed: t,
        activeId: a,
        isExpanded: n,
        toggle: r,
        onItemClick: o,
        onCollapsedChange: l,
        level: s + 1
      },
      j.id
    )) })
  ] }) : /* @__PURE__ */ v("div", { children: [
    e.dividerBefore && /* @__PURE__ */ i("div", { className: "my-2 border-t border-white/[.11]", role: "separator" }),
    /* @__PURE__ */ i(
      ir,
      {
        item: e,
        collapsed: t,
        active: d,
        expanded: c,
        hasChildren: p,
        onPress: g,
        onAnchorClick: m
      }
    ),
    f
  ] });
}
function Ct({ selector: e, collapsed: t }) {
  const { t: a } = je(), { active: n, options: r, onSelect: o } = e, l = r.length > 1 || r.length === 1 && n == null, [s, p] = re(!1), [d, c] = re(""), [m, g] = re(null), f = ce(null), j = ce(null), A = e.searchThreshold ?? 8, R = r.length >= A, k = K(() => {
    var I;
    const y = (I = f.current) == null ? void 0 : I.getBoundingClientRect();
    y && g(t ? { left: y.right + 10, top: y.top, width: 250 } : { left: y.left, top: y.bottom + 6, width: Math.max(y.width, 230) });
  }, [t]);
  Ra(() => {
    s && k();
  }, [s, k]), ue(() => {
    if (!s) return;
    const y = (Q) => {
      var q;
      Q.key === "Escape" && (p(!1), (q = f.current) == null || q.focus());
    }, I = (Q) => {
      var E, P;
      const q = Q.target;
      (E = j.current) != null && E.contains(q) || (P = f.current) != null && P.contains(q) || p(!1);
    };
    return document.addEventListener("keydown", y), document.addEventListener("mousedown", I), window.addEventListener("resize", k), () => {
      document.removeEventListener("keydown", y), document.removeEventListener("mousedown", I), window.removeEventListener("resize", k);
    };
  }, [s, k]), ue(() => {
    s || c("");
  }, [s]);
  const w = he(() => {
    const y = d.trim().toLowerCase();
    return y ? r.filter((I) => I.label.toLowerCase().includes(y)) : r;
  }, [r, d]), _ = ((n == null ? void 0 : n.initial) ?? (n == null ? void 0 : n.label) ?? "?").trim().charAt(0).toUpperCase(), b = e.caption ?? a("sidebar.project"), u = (y) => {
    y.disabled || (p(!1), o == null || o(y));
  };
  return /* @__PURE__ */ v("div", { className: h(t ? "my-2" : "mb-1"), children: [
    !t && /* @__PURE__ */ v("div", { className: "mx-2.5 mb-1.5 mt-1 text-[11px] font-semibold uppercase tracking-[.1em] text-[var(--omni-sb-muted)]", children: [
      b,
      r.length > 1 && /* @__PURE__ */ v("span", { className: "font-medium", children: [
        " · ",
        r.length
      ] })
    ] }),
    /* @__PURE__ */ v(
      "button",
      {
        ref: f,
        type: "button",
        disabled: !l,
        "aria-haspopup": "listbox",
        "aria-expanded": s,
        "aria-label": t ? `${b}: ${(n == null ? void 0 : n.label) ?? ""}` : void 0,
        title: t ? n == null ? void 0 : n.label : void 0,
        onClick: () => {
          if (l) {
            if (t) {
              p((y) => !y);
              return;
            }
            p((y) => !y);
          }
        },
        className: h(
          "flex w-full items-center gap-2.5 rounded-[10px] border border-white/[.11] bg-white/[.04] text-left transition-colors",
          t ? "mx-auto h-10 w-10 justify-center p-0" : "px-2.5 py-2",
          l && "hover:border-white/30 hover:bg-white/[.08]",
          s && "border-white/40 bg-white/[.1]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        ),
        children: [
          /* @__PURE__ */ i(
            "span",
            {
              "aria-hidden": "true",
              className: "grid h-7 w-7 flex-shrink-0 place-items-center rounded-md bg-white font-display text-[17px] font-extrabold leading-none text-[#254D9D]",
              children: _
            }
          ),
          !t && /* @__PURE__ */ v(fe, { children: [
            /* @__PURE__ */ v("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ i("span", { className: "block truncate text-[12px] font-semibold leading-tight text-white", children: (n == null ? void 0 : n.label) ?? a("sidebar.chooseProject") }),
              (n == null ? void 0 : n.meta) && /* @__PURE__ */ i("span", { className: "block truncate text-[11px] leading-tight text-[var(--omni-sb-muted)]", children: n.meta })
            ] }),
            l && /* @__PURE__ */ i(
              Ae,
              {
                "aria-hidden": "true",
                className: h("h-4 w-4 flex-shrink-0 text-[var(--omni-sb-muted)] transition-transform", s && "rotate-180")
              }
            )
          ] })
        ]
      }
    ),
    s && m && La(
      /* @__PURE__ */ v(
        "div",
        {
          ref: j,
          role: "listbox",
          "aria-label": e.menuTitle ?? a("sidebar.changeProject"),
          "data-dropdown-surface": "list",
          style: { position: "fixed", left: m.left, top: m.top, width: m.width },
          className: "z-[1000] max-h-[60vh] overflow-y-auto rounded-xl border border-[var(--omni-line)] bg-white p-1.5 font-sans text-[12px] text-[var(--omni-text)] shadow-[var(--omni-shadow-menu)]",
          children: [
            /* @__PURE__ */ i("div", { className: "px-2.5 pb-1 pt-1.5 text-2xs font-semibold uppercase tracking-[.1em] text-[var(--omni-muted)]", children: e.menuTitle ?? a("sidebar.changeProject") }),
            R && /* @__PURE__ */ v("label", { className: "mx-1 mb-1.5 flex items-center gap-1.5 rounded-lg border border-[var(--omni-line)] px-2 py-1.5 text-[var(--omni-muted)] focus-within:border-[var(--omni-accent)]", children: [
              /* @__PURE__ */ i(Fn, { "aria-hidden": "true", className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ i(
                "input",
                {
                  autoFocus: !0,
                  value: d,
                  onChange: (y) => c(y.target.value),
                  placeholder: e.searchPlaceholder ?? a("sidebar.searchProject"),
                  className: "min-w-0 flex-1 bg-transparent text-[12px] text-[var(--omni-text)] outline-none placeholder:text-[var(--omni-muted)]"
                }
              )
            ] }),
            w.length === 0 && /* @__PURE__ */ i("div", { className: "px-2.5 py-2 text-[var(--omni-muted)]", children: e.emptyLabel ?? a("sidebar.noProjects") }),
            w.map((y) => {
              const I = y.id === (n == null ? void 0 : n.id);
              return /* @__PURE__ */ v(
                "button",
                {
                  type: "button",
                  role: "option",
                  "aria-selected": I,
                  disabled: y.disabled,
                  onClick: () => u(y),
                  className: h(
                    "flex w-full items-center gap-2 rounded-[7px] px-2.5 py-2 text-left leading-tight",
                    I ? "bg-[var(--omni-active)] font-semibold text-[var(--omni-accent)]" : "hover:bg-[var(--omni-canvas)]",
                    y.disabled && "cursor-default text-[var(--omni-muted)] hover:bg-transparent"
                  ),
                  children: [
                    /* @__PURE__ */ i("span", { className: "flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center", children: I && /* @__PURE__ */ i(Fe, { "aria-hidden": "true", className: "h-3.5 w-3.5" }) }),
                    /* @__PURE__ */ i("span", { className: "min-w-0 flex-1 truncate", children: y.label }),
                    y.meta && /* @__PURE__ */ i("span", { className: "flex-shrink-0 text-[11px] text-[var(--omni-muted)]", children: y.meta })
                  ]
                },
                y.id
              );
            })
          ]
        }
      ),
      document.body
    )
  ] });
}
function st(e, t, a) {
  let n = !1;
  for (const r of e)
    r.children && r.children.length > 0 ? st(r.children, t, a) && (a.push(r.id), n = !0) : (r.id === t || r.active) && (n = !0);
  return n;
}
const ca = X(
  ({
    items: e,
    footer: t,
    footerCollapsed: a,
    collapsed: n = !1,
    onCollapsedChange: r,
    activeId: o,
    onItemClick: l,
    projectSelector: s,
    expandedIds: p,
    onExpandedChange: d,
    className: c,
    ...m
  }, g) => {
    const f = p !== void 0, [j, A] = re(() => {
      const w = [];
      return st(e, o, w), new Set(w);
    });
    ue(() => {
      if (f) return;
      const w = [];
      st(e, o, w), w.length !== 0 && A((_) => {
        const b = new Set(_);
        return w.forEach((u) => b.add(u)), b;
      });
    }, [e, o, f]);
    const R = K(
      (w) => f ? p.includes(w.id) : j.has(w.id),
      [f, p, j]
    ), k = K(
      (w) => {
        const _ = !R(w);
        if (f) {
          d == null || d(w.id, _);
          return;
        }
        A((b) => {
          const u = new Set(b);
          return _ ? u.add(w.id) : u.delete(w.id), u;
        }), d == null || d(w.id, _);
      },
      [f, R, d]
    );
    return /* @__PURE__ */ v(
      "aside",
      {
        ref: g,
        "data-omni-sidebar": "",
        "data-collapsed": n ? "" : void 0,
        className: h(
          "flex flex-shrink-0 flex-col overflow-hidden [background:var(--omni-sb-bg)] font-sans text-[var(--omni-sb-text)]",
          "transition-[width] duration-200",
          "m-3 h-[calc(100%-24px)] rounded-[14px] border border-[var(--omni-navy-line)] shadow-[0_2px_8px_#1A124008]",
          n ? "w-16" : "w-[250px]",
          c
        ),
        ...m,
        children: [
          /* @__PURE__ */ v("nav", { className: h("scrollbar-thin flex-1 overflow-y-auto overflow-x-hidden", n ? "px-2 py-2" : "px-2.5 py-2.5"), children: [
            s && !e.some((w) => w.kind === "project-selector") && /* @__PURE__ */ i(Ct, { selector: s, collapsed: n }),
            e.map(
              (w) => w.kind === "project-selector" ? s ? /* @__PURE__ */ i(Ct, { selector: s, collapsed: n }, w.id) : null : /* @__PURE__ */ i(
                lt,
                {
                  item: w,
                  collapsed: n,
                  activeId: o,
                  isExpanded: R,
                  toggle: k,
                  onItemClick: l,
                  onCollapsedChange: r,
                  level: 0
                },
                w.id
              )
            )
          ] }),
          n ? a && /* @__PURE__ */ i("div", { className: "border-t border-white/[.11] p-2", children: a }) : t && /* @__PURE__ */ i("div", { className: "border-t border-white/[.11] p-2.5", children: t })
        ]
      }
    );
  }
);
ca.displayName = "Sidebar";
function rr(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t[0]).join("").toUpperCase();
}
function St({ name: e, initials: t, src: a }) {
  return a ? /* @__PURE__ */ i("img", { src: a, alt: "", className: "h-8 w-8 flex-shrink-0 rounded-full object-cover" }) : /* @__PURE__ */ i(
    "span",
    {
      "aria-hidden": "true",
      className: "grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-white/10 text-2xs font-bold text-[#E3DAFA]",
      title: e,
      children: t
    }
  );
}
const or = X(
  ({
    name: e,
    detail: t,
    initials: a,
    avatarSrc: n,
    version: r,
    languages: o,
    language: l,
    onLanguageChange: s,
    languageLabel: p,
    onSignOut: d,
    signOutLabel: c,
    collapsed: m = !1,
    children: g,
    className: f,
    ...j
  }, A) => {
    const { t: R } = je(), k = a ?? rr(e);
    return m ? /* @__PURE__ */ v("div", { ref: A, "data-omni-sidebar-account": "", className: h("flex justify-center py-1", f), title: e, ...j, children: [
      /* @__PURE__ */ i(St, { name: e, initials: k, src: n }),
      /* @__PURE__ */ i("span", { className: "sr-only", children: e })
    ] }) : /* @__PURE__ */ v("div", { ref: A, "data-omni-sidebar-account": "", className: h("flex flex-col gap-0.5 px-1", f), ...j, children: [
      r && /* @__PURE__ */ i("div", { className: "px-2 pb-1.5", children: /* @__PURE__ */ v("span", { className: "inline-flex items-center rounded-md border border-white/25 bg-white/10 px-2 py-0.5 text-2xs font-bold tracking-wide tabular-nums text-white/90", children: [
        "v",
        r
      ] }) }),
      g,
      o && o.length > 1 && /* @__PURE__ */ v("div", { className: "flex items-center gap-2.5 px-2 py-1", children: [
        /* @__PURE__ */ i(bn, { "aria-hidden": "true", className: "h-4 w-4 flex-shrink-0 text-[var(--omni-sb-muted)]" }),
        /* @__PURE__ */ i(
          "div",
          {
            role: "group",
            "aria-label": p ?? R("sidebar.language"),
            className: "inline-flex overflow-hidden rounded-lg border border-white/30 bg-white/[.04]",
            children: o.map((w) => {
              const _ = w.code === l;
              return /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  "aria-pressed": _,
                  onClick: () => s == null ? void 0 : s(w.code),
                  className: h(
                    "border-r border-white/20 px-2.5 py-1 text-2xs font-semibold uppercase tracking-wide transition-colors last:border-r-0",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60",
                    _ ? "bg-white text-[var(--omni-navy)]" : "text-[var(--omni-sb-text)] hover:bg-white/10"
                  ),
                  children: w.label ?? w.code.toUpperCase()
                },
                w.code
              );
            })
          }
        )
      ] }),
      d && /* @__PURE__ */ v(
        "button",
        {
          type: "button",
          onClick: d,
          className: "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[12px] text-[var(--omni-sb-text)] transition-colors hover:bg-white/[.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
          children: [
            /* @__PURE__ */ i(Dn, { "aria-hidden": "true", className: "h-4 w-4 text-[var(--omni-sb-muted)]" }),
            /* @__PURE__ */ i("span", { children: c ?? R("sidebar.signOut") })
          ]
        }
      ),
      /* @__PURE__ */ v("div", { className: "mt-1 flex items-center gap-2.5 border-t border-white/[.11] px-2 pt-2.5", children: [
        /* @__PURE__ */ i(St, { name: e, initials: k, src: n }),
        /* @__PURE__ */ v("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ i("div", { className: "truncate text-[12px] font-semibold text-white", children: e }),
          t && /* @__PURE__ */ i("div", { className: "truncate text-2xs text-[var(--omni-sb-muted)]", children: t })
        ] })
      ] })
    ] });
  }
);
or.displayName = "SidebarAccount";
const lr = [
  "M461.823 2.25586C465.977 2.25586 469.344 5.62337 469.344 9.7774V43.4767L491.037 30.4118C494.595 28.2686 499.217 29.4159 501.361 32.9744C503.504 36.5329 502.356 41.155 498.798 43.2982L475.344 57.4237L499.386 75.182C502.728 77.65 503.435 82.3595 500.967 85.7009C498.499 89.0422 493.79 89.7502 490.449 87.2821L469.344 71.6936V81.232C469.344 85.3861 465.977 88.7536 461.823 88.7536C457.669 88.7536 454.301 85.3861 454.301 81.232V9.7774C454.301 5.62337 457.669 2.25586 461.823 2.25586Z",
  "M342.982 69.5385C342.982 65.3844 346.35 62.0169 350.504 62.0169C354.658 62.0169 358.025 65.3844 358.025 69.5385C358.025 74.9499 355.948 79.7446 352.235 83.1311C348.605 86.4418 343.869 88.002 339.11 88.002C328.953 88.002 319.665 80.8565 319.665 69.5385L319.665 33.7817L312.144 33.7817C307.99 33.7817 304.622 30.4143 304.622 26.2602C304.622 22.1061 308.007 18.8038 312.144 18.7386L319.665 18.7386L319.665 9.02577C319.665 4.87173 323.562 1.50423 327.716 1.50423C331.87 1.50423 334.708 4.87174 334.708 9.02577L334.708 18.8038C334.708 18.8038 347.119 18.8038 350.88 18.8038C354.641 18.8038 357.993 22.3736 358.025 26.3253C358.056 30.0868 354.641 33.7817 351.256 33.7817L334.669 33.8469C334.669 33.8469 334.63 66.8702 334.669 69.5385C334.708 72.2067 336.926 73.1057 339.11 72.9589C341.123 72.8235 342.982 71.4546 342.982 69.5385Z",
  "M285.819 18.8047C289.973 18.8047 293.34 22.1722 293.34 26.3262L293.34 78.977C293.34 83.131 289.973 86.4986 285.819 86.4986C281.665 86.4986 278.297 83.131 278.297 78.977L278.297 26.3262C278.297 22.1722 281.665 18.8047 285.819 18.8047Z",
  "M293.34 7.52154C293.34 11.6756 289.973 15.0431 285.819 15.0431C281.665 15.0431 278.297 11.6756 278.297 7.52154C278.297 3.36751 281.665 0 285.819 0C289.973 0 293.34 3.36751 293.34 7.52154Z",
  "M221.66 37.9902C218.992 39.9468 218.125 42.028 218.125 43.6256V79.7288C218.125 83.8828 214.757 87.2503 210.603 87.2503C206.449 87.2503 203.082 83.8828 203.082 79.7288V43.6256C203.082 36.0843 207.265 29.8918 212.764 25.8594C218.267 21.8238 225.506 19.5566 233.168 19.5566C240.83 19.5566 248.068 21.8238 253.571 25.8594C259.07 29.8918 263.254 36.0843 263.254 43.6256V79.7288C263.254 83.8828 259.886 87.2503 255.732 87.2503C251.578 87.2503 248.211 83.8828 248.211 79.7288V43.6256C248.211 42.028 247.343 39.9468 244.675 37.9902C242.012 36.0369 237.968 34.5997 233.168 34.5997C228.368 34.5997 224.324 36.0369 221.66 37.9902Z",
  "M101.315 37.2383C98.6474 39.1949 97.78 41.276 97.78 42.8736V78.977C97.78 83.1311 94.4125 86.4986 90.2585 86.4986C86.1044 86.4986 82.7369 83.1311 82.7369 78.977V42.8736C82.7369 35.3324 86.9209 29.1398 92.4195 25.1074C97.9227 21.0718 105.161 18.8047 112.823 18.8047C120.485 18.8047 127.724 21.0718 133.227 25.1074C133.974 25.6553 134.696 26.2429 135.388 26.8684C136.079 26.2429 136.802 25.6553 137.549 25.1074C143.052 21.0718 150.29 18.8047 157.952 18.8047C165.615 18.8047 172.853 21.0718 178.356 25.1074C183.855 29.1398 188.039 35.3324 188.039 42.8736V78.977C188.039 83.1311 184.671 86.4986 180.517 86.4986C176.363 86.4986 172.995 83.1311 172.995 78.977V42.8736C172.995 41.276 172.128 39.1949 169.46 37.2383C166.796 35.2849 162.752 33.8478 157.952 33.8478C153.152 33.8478 149.108 35.2849 146.445 37.2383C143.777 39.1949 142.909 41.276 142.909 42.8736V78.977C142.909 83.1311 139.542 86.4986 135.388 86.4986C131.234 86.4986 127.866 83.1311 127.866 78.977V42.8736C127.866 41.276 126.999 39.1949 124.331 37.2383C121.667 35.2849 117.623 33.8478 112.823 33.8478C108.023 33.8478 103.979 35.2849 101.315 37.2383Z",
  "M33.8469 72.2074C44.232 72.2074 52.6508 63.7887 52.6508 53.4036C52.6508 43.0185 44.232 34.5997 33.8469 34.5997C23.4619 34.5997 15.0431 43.0185 15.0431 53.4036C15.0431 63.7887 23.4619 72.2074 33.8469 72.2074ZM33.8469 87.2505C52.5401 87.2505 67.6939 72.0967 67.6939 53.4036C67.6939 34.7104 52.5401 19.5566 33.8469 19.5566C15.1538 19.5566 0 34.7104 0 53.4036C0 72.0967 15.1538 87.2505 33.8469 87.2505Z",
  "M406.163 31.8284C391.462 31.8284 384.05 38.91 384.05 52.6503C384.05 66.0164 391.652 73.1765 406.163 73.5729L412.797 73.2002L410.517 84.7943C413.417 82.4323 416.757 79.4775 419.958 76.1097C427.086 68.611 429.382 62.5887 429.382 52.6503C429.382 40.0282 420.865 31.8284 406.163 31.8284ZM369.308 52.2546C369.308 32.4405 385.971 16.5469 406.163 16.5469C426.356 16.5469 443.019 32.3745 443.019 52.2546C443.019 71.078 436.853 76.1497 429.382 84.0091C421.708 92.0832 411.652 97.2378 409.014 99.0234C405.104 101.669 399.987 98.7977 399.987 94.2567L397.687 84.0091C380.644 84.0091 369.308 71.078 369.308 52.2546Z"
];
function pa({ caption: e, className: t }) {
  return /* @__PURE__ */ v("div", { "data-omni-powered-by": "", className: h("flex items-center gap-2 whitespace-nowrap", t), children: [
    /* @__PURE__ */ i("span", { className: "hidden text-[10px] font-medium uppercase tracking-[.12em] text-[#C9C4E6] sm:inline", children: e }),
    /* @__PURE__ */ i("span", { className: "inline-flex items-center rounded-[5px] bg-[#4D4A9D] px-1.5 py-[5px] text-white", children: /* @__PURE__ */ i("svg", { viewBox: "0 0 503 101", role: "img", "aria-label": "omnitok", className: "block h-[13px] w-auto", fill: "currentColor", children: lr.map((a) => /* @__PURE__ */ i("path", { fillRule: "evenodd", clipRule: "evenodd", d: a }, a)) }) })
  ] });
}
const da = X(
  ({ brand: e, brandText: t, label: a, poweredBy: n = !0, poweredByCaption: r, actions: o, onMenuToggle: l, menuLabel: s, className: p, ...d }, c) => {
    const { t: m } = je(), g = e != null || t != null && t !== "";
    return /* @__PURE__ */ v(
      "header",
      {
        ref: c,
        "data-omni-brand-header": "",
        className: h(
          "flex h-[42px] flex-shrink-0 items-center gap-3.5 border-b border-[var(--omni-navy-border)] [background:var(--omni-header-bg)] px-4 font-sans text-[#E4DFF3]",
          p
        ),
        ...d,
        children: [
          l && /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: l,
              "aria-label": s ?? m("header.toggleMenu"),
              className: "-ml-1.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-md text-[#BEB6D8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
              children: /* @__PURE__ */ i(Rn, { className: "h-[18px] w-[18px]", "aria-hidden": "true" })
            }
          ),
          g && /* @__PURE__ */ i("div", { "data-omni-brand": "", className: "flex min-w-0 flex-shrink-0 items-center [&_img]:max-h-6 [&_img]:w-auto [&_img]:max-w-[160px]", children: e ?? /* @__PURE__ */ i("span", { className: "truncate font-display text-[15px] font-bold tracking-[-.01em] text-white", children: t }) }),
          a != null && a !== "" && /* @__PURE__ */ i(
            "div",
            {
              "data-omni-brand-label": "",
              className: h(
                "hidden min-w-0 truncate text-[11px] uppercase tracking-[.06em] text-[#C9C4E6] md:block",
                g && "border-l border-white/[.15] pl-3.5"
              ),
              children: a
            }
          ),
          /* @__PURE__ */ v("div", { className: "ml-auto flex flex-shrink-0 items-center gap-3", children: [
            o,
            n && /* @__PURE__ */ i(pa, { caption: r ?? m("header.poweredBy") })
          ] })
        ]
      }
    );
  }
);
da.displayName = "BrandHeader";
const _t = "(min-width: 1024px)";
function sr() {
  const [e, t] = re(
    () => typeof window > "u" || typeof window.matchMedia != "function" ? !0 : window.matchMedia(_t).matches
  );
  return ue(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function") return;
    const a = window.matchMedia(_t), n = () => t(a.matches);
    return a.addEventListener("change", n), () => a.removeEventListener("change", n);
  }, []), e;
}
const cr = X(
  ({
    children: e,
    sidebar: t,
    sidebarItems: a = [],
    sidebarFooter: n,
    sidebarFooterCollapsed: r,
    activeSidebarId: o,
    onSidebarItemClick: l,
    projectSelector: s,
    sidebarExpandedIds: p,
    onSidebarExpandedChange: d,
    sidebarCollapsed: c,
    onSidebarCollapsedChange: m,
    brandHeader: g,
    header: f,
    hideSidebar: j = !1,
    hideHeader: A = !1,
    rightPanel: R,
    rightPanelWidth: k = "360px",
    mainClassName: w,
    className: _,
    ...b
  }, u) => {
    const { t: y } = je(), [I, Q] = re(!1), q = c ?? I, E = K(
      (B) => {
        c === void 0 && Q(B), m == null || m(B);
      },
      [c, m]
    ), [P, V] = re(!1), Y = sr(), $ = !!t, L = !!f;
    ue(() => {
      Y && V(!1);
    }, [Y]);
    const Z = () => {
      Y ? E(!q) : V((B) => !B);
    }, J = /* @__PURE__ */ i(
      ca,
      {
        items: a,
        footer: n,
        footerCollapsed: r,
        collapsed: Y ? q : !1,
        onCollapsedChange: E,
        activeId: o,
        projectSelector: s,
        expandedIds: p,
        onExpandedChange: d,
        onItemClick: (B) => {
          l == null || l(B), V(!1);
        }
      }
    ), te = /* @__PURE__ */ v("div", { className: "flex min-h-0 flex-1 overflow-hidden", children: [
      /* @__PURE__ */ i(
        "main",
        {
          "data-omni-main": "",
          className: h("flex-1 overflow-y-auto", w ?? "p-6", R && "hidden md:block"),
          children: e
        }
      ),
      R && /* @__PURE__ */ i(
        "aside",
        {
          "data-omni-right-panel": "",
          className: h(
            "w-full flex-shrink-0 overflow-y-auto bg-white md:w-[var(--panel-width)]",
            // Docked panel with the left corners rounded (.omni-panel spec).
            "md:my-3 md:rounded-l-[18px] md:border md:border-r-0 md:border-neutral-200 md:shadow-card"
          ),
          style: { "--panel-width": k },
          children: R
        }
      )
    ] });
    return /* @__PURE__ */ v(
      "div",
      {
        ref: u,
        "data-omni-shell": "v3",
        className: h("flex h-screen flex-col bg-[var(--omni-canvas)] font-sans text-[var(--omni-text)]", _),
        ...b,
        children: [
          !A && (L ? f : /* @__PURE__ */ i(da, { ...g, onMenuToggle: j ? void 0 : Z })),
          /* @__PURE__ */ v("div", { className: "flex min-h-0 flex-1", children: [
            !j && /* @__PURE__ */ v(fe, { children: [
              !$ && P && /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  "aria-label": y("layout.closeMenu"),
                  className: "fixed inset-0 z-40 bg-neutral-900/45 lg:hidden",
                  onClick: () => V(!1)
                }
              ),
              /* @__PURE__ */ i(
                "div",
                {
                  className: h(
                    "z-50 flex-shrink-0 transition-transform duration-300 lg:static lg:z-auto lg:h-full lg:translate-x-0 lg:transform-none",
                    "fixed bottom-0 left-0 top-[42px]",
                    !$ && P ? "translate-x-0" : "-translate-x-full",
                    $ && "translate-x-0"
                  ),
                  children: $ ? t : J
                }
              )
            ] }),
            /* @__PURE__ */ i("div", { className: "flex min-w-0 flex-1 flex-col", children: te })
          ] })
        ]
      }
    );
  }
);
cr.displayName = "Layout";
const pr = X(
  ({
    items: e,
    showHomeIcon: t = !1,
    separator: a,
    maxItems: n,
    className: r,
    ...o
  }, l) => {
    const s = () => a || /* @__PURE__ */ i(ht, { className: "w-3.5 h-3.5 text-neutral-400 mx-1.5", "aria-hidden": "true" }), p = (m, g, f) => {
      const j = /* @__PURE__ */ v(fe, { children: [
        g === 0 && t && /* @__PURE__ */ i(wn, { className: "w-3.5 h-3.5 mr-1", "aria-hidden": "true" }),
        m.icon && /* @__PURE__ */ i("span", { className: "mr-1", children: m.icon }),
        m.label
      ] }), A = h(
        "inline-flex items-center text-xs",
        f ? "font-semibold text-neutral-800" : "text-neutral-500 hover:text-neutral-800 hover:underline transition-colors"
      );
      return m.href && !f ? /* @__PURE__ */ i("a", { href: m.href, className: A, children: j }) : /* @__PURE__ */ i("span", { className: A, children: j });
    };
    let d = e;
    if (n && e.length > n && n) {
      const m = e.slice(0, 1), g = e.slice(-(n - 2));
      d = [
        ...m,
        { label: "..." },
        ...g
      ];
    }
    return /* @__PURE__ */ i("nav", { ref: l, "aria-label": "Breadcrumb", className: r, ...o, children: /* @__PURE__ */ i("ol", { className: "flex items-center flex-wrap", children: d.map((m, g) => {
      const f = g === d.length - 1;
      return /* @__PURE__ */ v("li", { className: "inline-flex items-center", children: [
        p(m, g, f),
        !f && s()
      ] }, g);
    }) }) });
  }
);
pr.displayName = "Breadcrumb";
const dr = X(
  ({ onClose: e, title: t, description: a, children: n, footer: r, className: o, ...l }, s) => /* @__PURE__ */ v(
    "div",
    {
      ref: s,
      className: h("flex flex-col h-full bg-white animate-slide-in-right motion-reduce:animate-none", o),
      ...l,
      children: [
        /* @__PURE__ */ v("div", { className: "flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-neutral-200 flex-shrink-0", children: [
          /* @__PURE__ */ v("div", { className: "min-w-0 flex-1", children: [
            t && /* @__PURE__ */ i("h2", { className: "font-display text-[15px] font-extrabold leading-6 text-neutral-800 truncate", children: t }),
            a && /* @__PURE__ */ i("p", { className: "mt-0.5 text-[13px] leading-5 text-neutral-600", children: a })
          ] }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: e,
              className: "p-1.5 -mr-1.5 rounded-lg text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors flex-shrink-0",
              "aria-label": "Close",
              children: /* @__PURE__ */ i(Ee, { "aria-hidden": "true", className: "w-[18px] h-[18px]" })
            }
          )
        ] }),
        /* @__PURE__ */ i("div", { className: "flex-1 overflow-y-auto px-5 py-4 text-[13px] leading-5 text-neutral-700", children: n }),
        r && /* @__PURE__ */ i("div", { className: "flex items-center justify-end gap-2 px-5 py-3 border-t border-neutral-200 bg-[#FAFAFC] flex-shrink-0", children: r })
      ]
    }
  )
);
dr.displayName = "SidePanel";
function ur({
  columns: e,
  data: t,
  rowKey: a,
  sortColumn: n,
  sortDirection: r,
  onSort: o,
  onRowClick: l,
  loading: s = !1,
  emptyMessage: p = "No data available",
  striped: d = !1,
  hoverable: c = !0,
  compact: m = !1,
  className: g,
  ...f
}, j) {
  const A = (b, u) => typeof a == "function" ? a(b) : String(b[a] ?? u), R = (b, u, y) => u.render ? u.render(b, y) : u.accessor ? String(b[u.accessor] ?? "") : "", k = (b) => {
    if (!b.sortable || !o) return;
    let u = "asc";
    n === b.key && (r === "asc" ? u = "desc" : r === "desc" && (u = null)), o(b.key, u);
  }, w = (b) => {
    if (!b.sortable) return null;
    const u = n === b.key, y = h(
      "w-3.5 h-3.5 ml-1 flex-shrink-0",
      u ? "text-primary-ink" : "text-neutral-400"
    );
    return u && r === "asc" ? /* @__PURE__ */ i(Ga, { className: y }) : u && r === "desc" ? /* @__PURE__ */ i(Ha, { className: y }) : /* @__PURE__ */ i(Ya, { className: y });
  }, _ = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
  };
  return /* @__PURE__ */ i("div", { className: "overflow-x-auto", children: /* @__PURE__ */ v(
    "table",
    {
      ref: j,
      className: h("w-full border-collapse", g),
      ...f,
      children: [
        /* @__PURE__ */ i("thead", { className: "bg-white border-b border-neutral-200", children: /* @__PURE__ */ i("tr", { children: e.map((b) => /* @__PURE__ */ i(
          "th",
          {
            className: h(
              "text-2xs font-semibold uppercase tracking-[.06em] text-neutral-500 whitespace-nowrap",
              m ? "px-3 py-2" : "px-4 py-3",
              _[b.align || "left"],
              b.sortable && "cursor-pointer select-none hover:text-neutral-800"
            ),
            style: { width: b.width },
            onClick: () => k(b),
            children: /* @__PURE__ */ v("div", { className: h(
              "flex items-center",
              b.align === "center" && "justify-center",
              b.align === "right" && "justify-end"
            ), children: [
              b.header,
              w(b)
            ] })
          },
          b.key
        )) }) }),
        /* @__PURE__ */ i("tbody", { className: "bg-white divide-y divide-neutral-200", children: s ? /* @__PURE__ */ i("tr", { children: /* @__PURE__ */ i(
          "td",
          {
            colSpan: e.length,
            className: "px-4 py-8 text-center text-neutral-500",
            children: /* @__PURE__ */ v("div", { className: "flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ i("div", { "aria-hidden": "true", className: "w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" }),
              "Loading..."
            ] })
          }
        ) }) : t.length === 0 ? /* @__PURE__ */ i("tr", { children: /* @__PURE__ */ i(
          "td",
          {
            colSpan: e.length,
            className: "px-4 py-8 text-center text-neutral-500",
            children: p
          }
        ) }) : t.map((b, u) => /* @__PURE__ */ i(
          "tr",
          {
            className: h(
              "transition-colors",
              d && u % 2 === 1 && "bg-neutral-50",
              c && "hover:bg-neutral-50",
              l && "cursor-pointer"
            ),
            onClick: () => l == null ? void 0 : l(b, u),
            children: e.map((y) => /* @__PURE__ */ i(
              "td",
              {
                className: h(
                  "text-neutral-700 text-[13px] leading-5",
                  m ? "px-3 py-2" : "px-4 py-3",
                  _[y.align || "left"]
                ),
                children: R(b, y, u)
              },
              y.key
            ))
          },
          A(b, u)
        )) })
      ]
    }
  ) });
}
const zo = X(ur), ua = vt(null), mr = {
  // v3: every option reads as a button before it is selected; the selected
  // one is filled with the module colour AND carries a check (shape + colour).
  // Border width never changes on selection, so neighbours never jump.
  default: {
    list: "gap-1.5 p-1.5 rounded-[13px] border border-neutral-200 bg-[#F4F3F9]",
    tab: "rounded-[9px] border min-h-[38px] shadow-[0_1px_2px_#1A124008]",
    active: "bg-[var(--omni-selected)] border-[var(--omni-selected)] text-white font-bold shadow-[0_2px_6px_#10A37F22]",
    inactive: "bg-white border-[#DCD8EA] text-[#4A4568] hover:bg-[#ECEAF7] hover:border-[#9C93C6] hover:shadow-[0_2px_6px_#1A124015]"
  },
  pills: {
    list: "gap-2",
    tab: "rounded-full",
    active: "bg-[image:var(--omni-gradient-action)] text-white shadow-[var(--omni-shadow-action)]",
    inactive: "text-neutral-600 hover:bg-primary-soft hover:text-primary-ink"
  },
  underline: {
    list: "border-b border-primary/20",
    tab: "border-b-2 -mb-px rounded-none",
    active: "border-accent text-primary-ink font-semibold",
    inactive: "border-transparent text-neutral-500 hover:text-primary-ink hover:border-primary/30"
  }
}, fr = {
  sm: "px-3 py-1.5 text-2xs",
  md: "px-[15px] py-2 text-xs",
  lg: "px-5 py-2.5 text-[13px]"
}, xr = X(
  ({
    items: e,
    activeId: t,
    defaultActiveId: a,
    onChange: n,
    variant: r = "default",
    fullWidth: o = !1,
    size: l = "md",
    className: s,
    children: p,
    ...d
  }, c) => {
    var R;
    const [m, g] = re(
      a || ((R = e[0]) == null ? void 0 : R.id) || ""
    ), f = t ?? m, j = mr[r], A = (k) => {
      t === void 0 && g(k), n == null || n(k);
    };
    return /* @__PURE__ */ i(ua.Provider, { value: { activeId: f }, children: /* @__PURE__ */ v("div", { ref: c, className: s, ...d, children: [
      /* @__PURE__ */ i(
        "div",
        {
          role: "tablist",
          className: h(
            "flex",
            j.list,
            o ? "w-full" : "flex-wrap"
          ),
          children: e.map((k) => /* @__PURE__ */ v(
            "button",
            {
              role: "tab",
              type: "button",
              "aria-selected": f === k.id,
              "aria-controls": `tabpanel-${k.id}`,
              disabled: k.disabled,
              onClick: () => A(k.id),
              className: h(
                "flex items-center justify-center gap-[7px] font-semibold transition-[background-color,border-color,box-shadow,color] duration-150 min-w-0",
                j.tab,
                fr[l],
                f === k.id ? j.active : j.inactive,
                o && "flex-1",
                k.disabled && "opacity-50 cursor-not-allowed"
              ),
              children: [
                r === "default" && f === k.id && /* @__PURE__ */ i(Fe, { "aria-hidden": "true", className: "w-3.5 h-3.5 shrink-0", strokeWidth: 3 }),
                k.icon,
                /* @__PURE__ */ i("span", { className: "truncate", children: k.label }),
                k.badge !== void 0 && /* @__PURE__ */ i(
                  "span",
                  {
                    className: h(
                      "px-1.5 py-0.5 text-2xs font-semibold rounded-full shrink-0 tabular-nums",
                      f === k.id ? "bg-white/20" : "bg-neutral-100 text-neutral-600"
                    ),
                    children: k.badge
                  }
                )
              ]
            },
            k.id
          ))
        }
      ),
      p
    ] }) });
  }
);
xr.displayName = "Tabs";
const vr = X(
  ({ id: e, children: t, className: a, ...n }, r) => {
    const o = xt(ua);
    if (!o)
      throw new Error("TabPanel must be used within Tabs");
    return o.activeId !== e ? null : /* @__PURE__ */ i(
      "div",
      {
        ref: r,
        role: "tabpanel",
        id: `tabpanel-${e}`,
        "aria-labelledby": e,
        className: h("pt-4", a),
        ...n,
        children: t
      }
    );
  }
);
vr.displayName = "TabPanel";
const At = {
  sm: "h-8 min-w-8 text-xs",
  md: "h-9 min-w-9 text-[13px]",
  lg: "h-10 min-w-10 text-sm"
}, hr = {
  sm: 14,
  md: 16,
  lg: 20
}, gr = X(
  ({
    currentPage: e,
    totalPages: t,
    onChange: a,
    siblingCount: n = 1,
    showFirstLast: r = !0,
    showInfo: o = !1,
    language: l,
    totalItems: s,
    itemsPerPage: p,
    itemsPerPageOptions: d,
    onItemsPerPageChange: c,
    infoPosition: m = "start",
    disabled: g = !1,
    size: f = "md",
    className: j,
    ...A
  }, R) => {
    const k = je(), { t: w } = l ? qe({
      language: l,
      messagesByLanguage: k.messagesByLanguage
    }) : k, b = (() => {
      const L = [], J = n * 2 + 3 + 2;
      if (t <= J)
        return Array.from({ length: t }, (z, F) => F + 1);
      const te = Math.max(e - n, 1), B = Math.min(e + n, t), x = te > 2, C = B < t - 1;
      if (!x && C) {
        const z = 1 + 2 * n + 1;
        for (let F = 1; F <= z; F++) L.push(F);
        L.push("ellipsis"), L.push(t);
      } else if (x && !C) {
        L.push(1), L.push("ellipsis");
        const z = t - (2 * n + 1);
        for (let F = z; F <= t; F++) L.push(F);
      } else {
        L.push(1), L.push("ellipsis");
        for (let z = te; z <= B; z++) L.push(z);
        L.push("ellipsis"), L.push(t);
      }
      return L;
    })(), u = hr[f], y = h(
      "flex items-center justify-center rounded-[9px] transition-colors tabular-nums",
      "focus:outline-none focus:ring-2 focus:ring-offset-2",
      "focus:ring-primary",
      At[f],
      g && "opacity-50 cursor-not-allowed"
    ), I = ({ page: L, isActive: Z }) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        onClick: () => !g && a(L),
        disabled: g,
        "aria-current": Z ? "page" : void 0,
        className: h(
          y,
          "px-3",
          Z ? "bg-[var(--omni-selected)] text-white font-bold" : "text-neutral-600 hover:bg-primary-soft hover:text-primary-ink"
        ),
        children: L
      }
    ), Q = ({ direction: L, double: Z }) => {
      const J = L === "prev", te = Z ? J ? 1 : t : J ? e - 1 : e + 1, B = g || (J ? e === 1 : e === t), x = Z ? J ? an : rn : J ? Xa : ht;
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          onClick: () => !B && a(te),
          disabled: B,
          "aria-label": w(Z ? J ? "pagination.firstPage" : "pagination.lastPage" : J ? "pagination.previousPage" : "pagination.nextPage"),
          className: h(
            y,
            B ? "text-neutral-400 cursor-not-allowed" : "text-neutral-600 hover:bg-primary-soft hover:text-primary-ink"
          ),
          children: /* @__PURE__ */ i(x, { size: u })
        }
      );
    }, q = s && p ? (e - 1) * p + 1 : void 0, E = s && p ? Math.min(e * p, s) : void 0, P = o && s !== void 0, V = Array.isArray(d) && d.length > 0, Y = P || V ? /* @__PURE__ */ v("div", { className: "flex items-center gap-2", children: [
      P && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500 tabular-nums whitespace-nowrap", children: w("pagination.info", {
        start: q ?? "",
        end: E ?? "",
        total: s
      }) }),
      V && /* @__PURE__ */ i(
        ra,
        {
          size: f,
          disabled: g,
          "aria-label": w("pagination.itemsPerPage"),
          value: p !== void 0 ? String(p) : void 0,
          options: d.map((L) => ({ value: String(L), label: String(L) })),
          onChange: (L) => c == null ? void 0 : c(Number(L.target.value))
        }
      )
    ] }) : null, $ = /* @__PURE__ */ v("div", { className: "flex items-center gap-2", children: [
      r && /* @__PURE__ */ i(Q, { direction: "prev", double: !0 }),
      /* @__PURE__ */ i(Q, { direction: "prev" }),
      /* @__PURE__ */ i("div", { className: "flex items-center gap-1", children: b.map(
        (L, Z) => L === "ellipsis" ? /* @__PURE__ */ i(
          "span",
          {
            className: h("px-2 text-neutral-500", At[f]),
            children: "..."
          },
          `ellipsis-${Z}`
        ) : /* @__PURE__ */ i(I, { page: L, isActive: L === e }, L)
      ) }),
      /* @__PURE__ */ i(Q, { direction: "next" }),
      r && /* @__PURE__ */ i(Q, { direction: "next", double: !0 })
    ] });
    return /* @__PURE__ */ i(
      "nav",
      {
        ref: R,
        role: "navigation",
        "aria-label": w("pagination.ariaLabel"),
        className: h(
          "flex items-center gap-2",
          m === "end" && "justify-between w-full",
          j
        ),
        ...A,
        children: m === "end" ? /* @__PURE__ */ v(fe, { children: [
          $,
          Y
        ] }) : /* @__PURE__ */ v(fe, { children: [
          Y,
          $
        ] })
      }
    );
  }
);
gr.displayName = "Pagination";
const br = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
function Dt(e) {
  return Array.from(e.querySelectorAll(br)).filter(
    (t) => !t.closest("[inert]") && t.getClientRects().length > 0
  );
}
function yr(e, t) {
  const a = ce(null);
  ue(() => {
    if (!e) return;
    const n = t.current;
    if (!n) return;
    a.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const r = requestAnimationFrame(() => {
      if (n.contains(document.activeElement)) return;
      const l = Dt(n)[0];
      l ? l.focus() : (n.hasAttribute("tabindex") || n.setAttribute("tabindex", "-1"), n.focus());
    }), o = (l) => {
      if (l.key !== "Tab") return;
      const s = Dt(n);
      if (s.length === 0) {
        l.preventDefault();
        return;
      }
      const p = s[0], d = s[s.length - 1], c = document.activeElement;
      l.shiftKey && (c === p || !n.contains(c)) ? (l.preventDefault(), d.focus()) : !l.shiftKey && (c === d || !n.contains(c)) && (l.preventDefault(), p.focus());
    };
    return document.addEventListener("keydown", o), () => {
      cancelAnimationFrame(r), document.removeEventListener("keydown", o);
      const l = a.current;
      a.current = null, l && l.isConnected && l.focus();
    };
  }, [e, t]);
}
const wr = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-4xl"
}, ma = X(
  ({
    open: e,
    onClose: t,
    title: a,
    description: n,
    children: r,
    footer: o,
    size: l = "md",
    closeOnOverlay: s = !0,
    closeOnEscape: p = !0,
    showCloseButton: d = !0,
    centered: c = !0,
    className: m,
    ...g
  }, f) => {
    const j = ce(null), A = K(
      (w) => {
        j.current = w, typeof f == "function" ? f(w) : f && (f.current = w);
      },
      [f]
    );
    yr(e, j);
    const R = Xt(), k = K(
      (w) => {
        w.key === "Escape" && p && t();
      },
      [p, t]
    );
    return ue(() => (e && (document.addEventListener("keydown", k), document.body.style.overflow = "hidden"), () => {
      document.removeEventListener("keydown", k), document.body.style.overflow = "";
    }), [e, k]), e ? /* @__PURE__ */ v(
      "div",
      {
        className: "fixed inset-0 z-50 flex overflow-y-auto",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": a ? R : void 0,
        children: [
          /* @__PURE__ */ i(
            "div",
            {
              className: "fixed inset-0 bg-neutral-900/45 animate-fade-in",
              onClick: s ? t : void 0
            }
          ),
          /* @__PURE__ */ i(
            "div",
            {
              className: h(
                "relative flex min-h-full w-full p-4",
                c ? "items-center justify-center" : "items-start justify-center pt-16"
              ),
              children: /* @__PURE__ */ v(
                "div",
                {
                  ref: A,
                  className: h(
                    // v3: radius 18, line border, deep soft shadow; the header is white.
                    "relative w-full bg-white rounded-[18px] border border-neutral-200 shadow-modal",
                    "animate-fade-in",
                    wr[l],
                    m
                  ),
                  onClick: (w) => w.stopPropagation(),
                  ...g,
                  children: [
                    (a || d) && /* @__PURE__ */ v("div", { className: "flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-neutral-200 rounded-t-[18px]", children: [
                      /* @__PURE__ */ v("div", { className: "min-w-0", children: [
                        a && /* @__PURE__ */ i("h2", { id: R, className: "font-display text-[17px] font-extrabold leading-6 text-neutral-800", children: a }),
                        n && /* @__PURE__ */ i("p", { className: "mt-0.5 text-[13px] leading-5 text-neutral-600", children: n })
                      ] }),
                      d && /* @__PURE__ */ i(
                        "button",
                        {
                          type: "button",
                          onClick: t,
                          className: "p-1.5 -mr-1.5 rounded-lg text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors",
                          "aria-label": "Close",
                          children: /* @__PURE__ */ i(Ee, { "aria-hidden": "true", className: "w-[18px] h-[18px]" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ i("div", { className: "px-5 py-4 text-[13px] leading-5 text-neutral-700", children: r }),
                    o && /* @__PURE__ */ i("div", { className: "flex items-center justify-end gap-2 px-5 py-3 border-t border-neutral-200 bg-[#FAFAFC] rounded-b-[18px]", children: o })
                  ]
                }
              )
            }
          )
        ]
      }
    ) : null;
  }
);
ma.displayName = "Modal";
const kr = ({
  message: e,
  confirmText: t = "Confirm",
  cancelText: a = "Cancel",
  confirmVariant: n = "primary",
  onConfirm: r,
  onClose: o,
  loading: l,
  ...s
}) => /* @__PURE__ */ i(
  ma,
  {
    ...s,
    onClose: o,
    size: "sm",
    footer: /* @__PURE__ */ v(fe, { children: [
      /* @__PURE__ */ i(Me, { variant: "secondary", onClick: o, disabled: l, children: a }),
      /* @__PURE__ */ i(Me, { variant: n, onClick: r, loading: l, children: t })
    ] }),
    children: /* @__PURE__ */ i("p", { className: "text-[13px] leading-5 text-neutral-700", children: e })
  }
);
kr.displayName = "ConfirmModal";
const Nr = {
  info: "bg-info text-white",
  success: "bg-success text-white",
  warning: "bg-warning text-white",
  error: "bg-error text-white"
}, Er = {
  info: aa,
  success: ta,
  warning: na,
  error: gt
}, fa = X(
  ({ toast: e, onClose: t, className: a, ...n }, r) => {
    const [o, l] = re(!1), s = Er[e.variant];
    ue(() => {
      if (requestAnimationFrame(() => l(!0)), e.duration !== 0) {
        const d = setTimeout(() => {
          l(!1), setTimeout(() => t(e.id), 200);
        }, e.duration || 5e3);
        return () => clearTimeout(d);
      }
    }, [e, t]);
    const p = () => {
      l(!1), setTimeout(() => t(e.id), 200);
    };
    return /* @__PURE__ */ v(
      "div",
      {
        ref: r,
        role: "alert",
        className: h(
          "flex items-start gap-2.5 px-4 py-3 rounded-xl shadow-menu min-w-[320px] max-w-md",
          "transition-[opacity,transform] duration-200 motion-reduce:transition-none",
          o ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          Nr[e.variant],
          a
        ),
        ...n,
        children: [
          /* @__PURE__ */ i(s, { "aria-hidden": "true", className: "flex-shrink-0 w-[18px] h-[18px] mt-px" }),
          /* @__PURE__ */ v("div", { className: "flex-1 min-w-0", children: [
            e.title && /* @__PURE__ */ i("p", { className: "text-xs font-semibold leading-4 mb-0.5", children: e.title }),
            /* @__PURE__ */ i("p", { className: "text-[13px] leading-5", children: e.message })
          ] }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: p,
              className: "flex-shrink-0 p-1 -mr-1 rounded-md hover:bg-white/15 transition-colors",
              "aria-label": "Dismiss",
              children: /* @__PURE__ */ i(Ee, { "aria-hidden": "true", className: "w-4 h-4" })
            }
          )
        ]
      }
    );
  }
);
fa.displayName = "Toast";
const jr = {
  "top-right": "top-4 right-4",
  "top-left": "top-4 left-4",
  "bottom-right": "bottom-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2"
}, Cr = ({
  position: e = "top-right",
  toasts: t,
  onClose: a
}) => /* @__PURE__ */ i(
  "div",
  {
    className: h(
      "fixed z-50 flex flex-col gap-2",
      jr[e]
    ),
    children: t.map((n) => /* @__PURE__ */ i(fa, { toast: n, onClose: a }, n.id))
  }
), xa = vt(null), Lo = ({ children: e, position: t = "top-right" }) => {
  const [a, n] = re([]), r = K((c) => {
    const m = Math.random().toString(36).slice(2, 9);
    return n((g) => [...g, { ...c, id: m }]), m;
  }, []), o = K((c) => {
    n((m) => m.filter((g) => g.id !== c));
  }, []), l = K(
    (c, m) => r({ variant: "success", message: c, title: m }),
    [r]
  ), s = K(
    (c, m) => r({ variant: "error", message: c, title: m }),
    [r]
  ), p = K(
    (c, m) => r({ variant: "warning", message: c, title: m }),
    [r]
  ), d = K(
    (c, m) => r({ variant: "info", message: c, title: m }),
    [r]
  );
  return /* @__PURE__ */ v(xa.Provider, { value: { toasts: a, addToast: r, removeToast: o, success: l, error: s, warning: p, info: d }, children: [
    e,
    /* @__PURE__ */ i(Cr, { position: t, toasts: a, onClose: o })
  ] });
}, $o = () => {
  const e = xt(xa);
  if (!e)
    throw new Error("useToast must be used within a ToastProvider");
  return e;
}, Sr = X(
  ({
    language: e,
    logo: t,
    logoWide: a,
    splitLogo: n,
    brandText: r,
    heroTitle: o,
    heroDescription: l,
    poweredBy: s = !0,
    onLoginSubmit: p,
    loading: d = !1,
    error: c,
    onForgotPassword: m,
    showRememberMe: g = !0,
    showForgotPassword: f = !0,
    footer: j,
    idPrefix: A,
    className: R,
    ...k
  }, w) => {
    const _ = je(), { t: b } = e ? qe({
      language: e,
      messagesByLanguage: _.messagesByLanguage
    }) : _, [u, y] = re(""), [I, Q] = re(""), [q, E] = re(!1), [P, V] = re(!1), Y = (B) => A ? `${A}-${B}` : B, $ = (B) => {
      B.preventDefault(), p == null || p(u, I);
    }, L = a || t, Z = L ? /* @__PURE__ */ v(fe, { children: [
      /* @__PURE__ */ i("div", { className: "md:hidden", children: t ?? a }),
      /* @__PURE__ */ i("div", { className: "hidden md:block", children: L })
    ] }) : r ? /* @__PURE__ */ i("span", { className: "font-display text-[22px] font-extrabold tracking-[-.02em] text-[var(--omni-ink)]", children: r }) : null, J = /* @__PURE__ */ v("form", { onSubmit: $, className: "flex flex-col gap-5", children: [
      /* @__PURE__ */ v("div", { className: "text-left", children: [
        Z && /* @__PURE__ */ i(
          "div",
          {
            className: h(
              "mb-7 flex [&_img]:max-h-10 [&_img]:w-auto",
              "justify-start lg:hidden"
            ),
            children: Z
          }
        ),
        /* @__PURE__ */ i("h1", { className: "font-display text-[26px] font-extrabold leading-8 tracking-[-.02em] text-[var(--omni-ink)]", children: b("login.title") }),
        /* @__PURE__ */ i("p", { className: "mt-1.5 text-[13px] leading-5 text-neutral-500", children: b("login.subtitle") })
      ] }),
      c && /* @__PURE__ */ v(
        "div",
        {
          role: "alert",
          className: "flex items-start gap-2 rounded-xl border border-error/30 bg-error-soft px-3.5 py-3 text-[13px] leading-5 text-error-dark",
          children: [
            /* @__PURE__ */ i(gt, { "aria-hidden": "true", className: "mt-0.5 h-4 w-4 flex-shrink-0" }),
            /* @__PURE__ */ i("span", { children: c })
          ]
        }
      ),
      /* @__PURE__ */ i(
        ot,
        {
          id: Y("email"),
          label: b("login.emailLabel"),
          type: "email",
          autoComplete: "email",
          value: u,
          onChange: (B) => y(B.target.value),
          placeholder: b("login.emailPlaceholder"),
          leftIcon: /* @__PURE__ */ i(On, { "aria-hidden": "true", className: "h-4 w-4" }),
          size: "lg",
          required: !0,
          disabled: d
        }
      ),
      /* @__PURE__ */ i(
        ot,
        {
          id: Y("password"),
          label: b("login.passwordLabel"),
          type: q ? "text" : "password",
          autoComplete: "current-password",
          value: I,
          onChange: (B) => Q(B.target.value),
          placeholder: b("login.passwordPlaceholder"),
          leftIcon: /* @__PURE__ */ i(_n, { "aria-hidden": "true", className: "h-4 w-4" }),
          size: "lg",
          rightIcon: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: () => E(!q),
              "aria-label": b(q ? "login.hidePassword" : "login.showPassword"),
              "aria-pressed": q,
              className: "grid h-7 w-7 place-items-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800",
              children: q ? /* @__PURE__ */ i(dn, { "aria-hidden": "true", className: "h-4 w-4" }) : /* @__PURE__ */ i(mn, { "aria-hidden": "true", className: "h-4 w-4" })
            }
          ),
          required: !0,
          disabled: d
        }
      ),
      (g || f && m) && /* @__PURE__ */ v("div", { className: "-mt-1 flex items-center justify-between gap-3", children: [
        g ? /* @__PURE__ */ i(
          la,
          {
            label: b("login.rememberMe"),
            checked: P,
            onChange: (B) => V(B.target.checked)
          }
        ) : /* @__PURE__ */ i("span", {}),
        f && m && /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            onClick: m,
            className: "text-xs font-semibold text-primary-ink underline-offset-2 hover:underline",
            children: b("login.forgotPassword")
          }
        )
      ] }),
      /* @__PURE__ */ i(Me, { type: "submit", variant: "primary", size: "lg", fullWidth: !0, loading: d, className: "mt-1", children: b("login.submit") }),
      j && /* @__PURE__ */ i("div", { className: "text-center text-xs text-neutral-500", children: j })
    ] }), te = n || a || t || (r ? /* @__PURE__ */ i("span", { className: "font-display text-[26px] font-extrabold tracking-[-.02em] text-white", children: r }) : null);
    return /* @__PURE__ */ v("div", { ref: w, "data-omni-login": "split", className: h("flex min-h-screen bg-white font-sans", R), ...k, children: [
      /* @__PURE__ */ v("aside", { className: "relative hidden w-[44%] max-w-[640px] flex-col justify-between overflow-hidden p-10 text-white [background:var(--omni-sb-bg)] lg:flex xl:p-14", children: [
        /* @__PURE__ */ i("div", { className: "flex min-h-10 items-center [&_img]:max-h-14 [&_img]:w-auto", children: te }),
        /* @__PURE__ */ v("div", { className: "max-w-[440px]", children: [
          /* @__PURE__ */ i("span", { "aria-hidden": "true", className: "mb-6 block h-1 w-12 rounded-full bg-[var(--omni-sb-accent)]" }),
          /* @__PURE__ */ i("h2", { className: "font-display text-[34px] font-extrabold leading-[1.15] tracking-[-.02em] text-white", children: o ?? b("login.split.heroTitle") }),
          /* @__PURE__ */ i("p", { className: "mt-4 text-[15px] leading-6 text-[#C9C4E6]", children: l ?? b("login.split.heroDescription") })
        ] }),
        /* @__PURE__ */ v("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ i("span", { className: "text-2xs text-[var(--omni-sb-muted)]", children: b("login.split.copyright", { year: (/* @__PURE__ */ new Date()).getFullYear() }) }),
          s && /* @__PURE__ */ i(pa, { caption: b("header.poweredBy") })
        ] })
      ] }),
      /* @__PURE__ */ i("main", { className: "flex flex-1 items-center justify-center px-6 py-12 sm:px-10", children: /* @__PURE__ */ i("div", { className: "w-full max-w-[380px]", children: J }) })
    ] });
  }
);
Sr.displayName = "LoginPage";
var Fo = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function _r(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ct = { exports: {} }, Ie = { exports: {} }, ne = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tt;
function Ar() {
  if (Tt) return ne;
  Tt = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, a = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, r = e ? Symbol.for("react.strict_mode") : 60108, o = e ? Symbol.for("react.profiler") : 60114, l = e ? Symbol.for("react.provider") : 60109, s = e ? Symbol.for("react.context") : 60110, p = e ? Symbol.for("react.async_mode") : 60111, d = e ? Symbol.for("react.concurrent_mode") : 60111, c = e ? Symbol.for("react.forward_ref") : 60112, m = e ? Symbol.for("react.suspense") : 60113, g = e ? Symbol.for("react.suspense_list") : 60120, f = e ? Symbol.for("react.memo") : 60115, j = e ? Symbol.for("react.lazy") : 60116, A = e ? Symbol.for("react.block") : 60121, R = e ? Symbol.for("react.fundamental") : 60117, k = e ? Symbol.for("react.responder") : 60118, w = e ? Symbol.for("react.scope") : 60119;
  function _(u) {
    if (typeof u == "object" && u !== null) {
      var y = u.$$typeof;
      switch (y) {
        case t:
          switch (u = u.type, u) {
            case p:
            case d:
            case n:
            case o:
            case r:
            case m:
              return u;
            default:
              switch (u = u && u.$$typeof, u) {
                case s:
                case c:
                case j:
                case f:
                case l:
                  return u;
                default:
                  return y;
              }
          }
        case a:
          return y;
      }
    }
  }
  function b(u) {
    return _(u) === d;
  }
  return ne.AsyncMode = p, ne.ConcurrentMode = d, ne.ContextConsumer = s, ne.ContextProvider = l, ne.Element = t, ne.ForwardRef = c, ne.Fragment = n, ne.Lazy = j, ne.Memo = f, ne.Portal = a, ne.Profiler = o, ne.StrictMode = r, ne.Suspense = m, ne.isAsyncMode = function(u) {
    return b(u) || _(u) === p;
  }, ne.isConcurrentMode = b, ne.isContextConsumer = function(u) {
    return _(u) === s;
  }, ne.isContextProvider = function(u) {
    return _(u) === l;
  }, ne.isElement = function(u) {
    return typeof u == "object" && u !== null && u.$$typeof === t;
  }, ne.isForwardRef = function(u) {
    return _(u) === c;
  }, ne.isFragment = function(u) {
    return _(u) === n;
  }, ne.isLazy = function(u) {
    return _(u) === j;
  }, ne.isMemo = function(u) {
    return _(u) === f;
  }, ne.isPortal = function(u) {
    return _(u) === a;
  }, ne.isProfiler = function(u) {
    return _(u) === o;
  }, ne.isStrictMode = function(u) {
    return _(u) === r;
  }, ne.isSuspense = function(u) {
    return _(u) === m;
  }, ne.isValidElementType = function(u) {
    return typeof u == "string" || typeof u == "function" || u === n || u === d || u === o || u === r || u === m || u === g || typeof u == "object" && u !== null && (u.$$typeof === j || u.$$typeof === f || u.$$typeof === l || u.$$typeof === s || u.$$typeof === c || u.$$typeof === R || u.$$typeof === k || u.$$typeof === w || u.$$typeof === A);
  }, ne.typeOf = _, ne;
}
var ie = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ot;
function Dr() {
  return Ot || (Ot = 1, process.env.NODE_ENV !== "production" && function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, a = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, r = e ? Symbol.for("react.strict_mode") : 60108, o = e ? Symbol.for("react.profiler") : 60114, l = e ? Symbol.for("react.provider") : 60109, s = e ? Symbol.for("react.context") : 60110, p = e ? Symbol.for("react.async_mode") : 60111, d = e ? Symbol.for("react.concurrent_mode") : 60111, c = e ? Symbol.for("react.forward_ref") : 60112, m = e ? Symbol.for("react.suspense") : 60113, g = e ? Symbol.for("react.suspense_list") : 60120, f = e ? Symbol.for("react.memo") : 60115, j = e ? Symbol.for("react.lazy") : 60116, A = e ? Symbol.for("react.block") : 60121, R = e ? Symbol.for("react.fundamental") : 60117, k = e ? Symbol.for("react.responder") : 60118, w = e ? Symbol.for("react.scope") : 60119;
    function _(T) {
      return typeof T == "string" || typeof T == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      T === n || T === d || T === o || T === r || T === m || T === g || typeof T == "object" && T !== null && (T.$$typeof === j || T.$$typeof === f || T.$$typeof === l || T.$$typeof === s || T.$$typeof === c || T.$$typeof === R || T.$$typeof === k || T.$$typeof === w || T.$$typeof === A);
    }
    function b(T) {
      if (typeof T == "object" && T !== null) {
        var de = T.$$typeof;
        switch (de) {
          case t:
            var be = T.type;
            switch (be) {
              case p:
              case d:
              case n:
              case o:
              case r:
              case m:
                return be;
              default:
                var Ce = be && be.$$typeof;
                switch (Ce) {
                  case s:
                  case c:
                  case j:
                  case f:
                  case l:
                    return Ce;
                  default:
                    return de;
                }
            }
          case a:
            return de;
        }
      }
    }
    var u = p, y = d, I = s, Q = l, q = t, E = c, P = n, V = j, Y = f, $ = a, L = o, Z = r, J = m, te = !1;
    function B(T) {
      return te || (te = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), x(T) || b(T) === p;
    }
    function x(T) {
      return b(T) === d;
    }
    function C(T) {
      return b(T) === s;
    }
    function z(T) {
      return b(T) === l;
    }
    function F(T) {
      return typeof T == "object" && T !== null && T.$$typeof === t;
    }
    function W(T) {
      return b(T) === c;
    }
    function G(T) {
      return b(T) === n;
    }
    function S(T) {
      return b(T) === j;
    }
    function D(T) {
      return b(T) === f;
    }
    function U(T) {
      return b(T) === a;
    }
    function N(T) {
      return b(T) === o;
    }
    function M(T) {
      return b(T) === r;
    }
    function ae(T) {
      return b(T) === m;
    }
    ie.AsyncMode = u, ie.ConcurrentMode = y, ie.ContextConsumer = I, ie.ContextProvider = Q, ie.Element = q, ie.ForwardRef = E, ie.Fragment = P, ie.Lazy = V, ie.Memo = Y, ie.Portal = $, ie.Profiler = L, ie.StrictMode = Z, ie.Suspense = J, ie.isAsyncMode = B, ie.isConcurrentMode = x, ie.isContextConsumer = C, ie.isContextProvider = z, ie.isElement = F, ie.isForwardRef = W, ie.isFragment = G, ie.isLazy = S, ie.isMemo = D, ie.isPortal = U, ie.isProfiler = N, ie.isStrictMode = M, ie.isSuspense = ae, ie.isValidElementType = _, ie.typeOf = b;
  }()), ie;
}
var Pt;
function va() {
  return Pt || (Pt = 1, process.env.NODE_ENV === "production" ? Ie.exports = Ar() : Ie.exports = Dr()), Ie.exports;
}
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/
var Ze, Rt;
function Tr() {
  if (Rt) return Ze;
  Rt = 1;
  var e = Object.getOwnPropertySymbols, t = Object.prototype.hasOwnProperty, a = Object.prototype.propertyIsEnumerable;
  function n(o) {
    if (o == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(o);
  }
  function r() {
    try {
      if (!Object.assign)
        return !1;
      var o = new String("abc");
      if (o[5] = "de", Object.getOwnPropertyNames(o)[0] === "5")
        return !1;
      for (var l = {}, s = 0; s < 10; s++)
        l["_" + String.fromCharCode(s)] = s;
      var p = Object.getOwnPropertyNames(l).map(function(c) {
        return l[c];
      });
      if (p.join("") !== "0123456789")
        return !1;
      var d = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(c) {
        d[c] = c;
      }), Object.keys(Object.assign({}, d)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return Ze = r() ? Object.assign : function(o, l) {
    for (var s, p = n(o), d, c = 1; c < arguments.length; c++) {
      s = Object(arguments[c]);
      for (var m in s)
        t.call(s, m) && (p[m] = s[m]);
      if (e) {
        d = e(s);
        for (var g = 0; g < d.length; g++)
          a.call(s, d[g]) && (p[d[g]] = s[d[g]]);
      }
    }
    return p;
  }, Ze;
}
var Je, It;
function bt() {
  if (It) return Je;
  It = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Je = e, Je;
}
var Xe, Mt;
function ha() {
  return Mt || (Mt = 1, Xe = Function.call.bind(Object.prototype.hasOwnProperty)), Xe;
}
var et, zt;
function Or() {
  if (zt) return et;
  zt = 1;
  var e = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = bt(), a = {}, n = ha();
    e = function(o) {
      var l = "Warning: " + o;
      typeof console < "u" && console.error(l);
      try {
        throw new Error(l);
      } catch {
      }
    };
  }
  function r(o, l, s, p, d) {
    if (process.env.NODE_ENV !== "production") {
      for (var c in o)
        if (n(o, c)) {
          var m;
          try {
            if (typeof o[c] != "function") {
              var g = Error(
                (p || "React class") + ": " + s + " type `" + c + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof o[c] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw g.name = "Invariant Violation", g;
            }
            m = o[c](l, c, p, s, null, t);
          } catch (j) {
            m = j;
          }
          if (m && !(m instanceof Error) && e(
            (p || "React class") + ": type specification of " + s + " `" + c + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof m + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), m instanceof Error && !(m.message in a)) {
            a[m.message] = !0;
            var f = d ? d() : "";
            e(
              "Failed " + s + " type: " + m.message + (f ?? "")
            );
          }
        }
    }
  }
  return r.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (a = {});
  }, et = r, et;
}
var tt, Lt;
function Pr() {
  if (Lt) return tt;
  Lt = 1;
  var e = va(), t = Tr(), a = bt(), n = ha(), r = Or(), o = function() {
  };
  process.env.NODE_ENV !== "production" && (o = function(s) {
    var p = "Warning: " + s;
    typeof console < "u" && console.error(p);
    try {
      throw new Error(p);
    } catch {
    }
  });
  function l() {
    return null;
  }
  return tt = function(s, p) {
    var d = typeof Symbol == "function" && Symbol.iterator, c = "@@iterator";
    function m(x) {
      var C = x && (d && x[d] || x[c]);
      if (typeof C == "function")
        return C;
    }
    var g = "<<anonymous>>", f = {
      array: k("array"),
      bigint: k("bigint"),
      bool: k("boolean"),
      func: k("function"),
      number: k("number"),
      object: k("object"),
      string: k("string"),
      symbol: k("symbol"),
      any: w(),
      arrayOf: _,
      element: b(),
      elementType: u(),
      instanceOf: y,
      node: E(),
      objectOf: Q,
      oneOf: I,
      oneOfType: q,
      shape: V,
      exact: Y
    };
    function j(x, C) {
      return x === C ? x !== 0 || 1 / x === 1 / C : x !== x && C !== C;
    }
    function A(x, C) {
      this.message = x, this.data = C && typeof C == "object" ? C : {}, this.stack = "";
    }
    A.prototype = Error.prototype;
    function R(x) {
      if (process.env.NODE_ENV !== "production")
        var C = {}, z = 0;
      function F(G, S, D, U, N, M, ae) {
        if (U = U || g, M = M || D, ae !== a) {
          if (p) {
            var T = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw T.name = "Invariant Violation", T;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var de = U + ":" + D;
            !C[de] && // Avoid spamming the console because they are often not actionable except for lib authors
            z < 3 && (o(
              "You are manually calling a React.PropTypes validation function for the `" + M + "` prop on `" + U + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), C[de] = !0, z++);
          }
        }
        return S[D] == null ? G ? S[D] === null ? new A("The " + N + " `" + M + "` is marked as required " + ("in `" + U + "`, but its value is `null`.")) : new A("The " + N + " `" + M + "` is marked as required in " + ("`" + U + "`, but its value is `undefined`.")) : null : x(S, D, U, N, M);
      }
      var W = F.bind(null, !1);
      return W.isRequired = F.bind(null, !0), W;
    }
    function k(x) {
      function C(z, F, W, G, S, D) {
        var U = z[F], N = Z(U);
        if (N !== x) {
          var M = J(U);
          return new A(
            "Invalid " + G + " `" + S + "` of type " + ("`" + M + "` supplied to `" + W + "`, expected ") + ("`" + x + "`."),
            { expectedType: x }
          );
        }
        return null;
      }
      return R(C);
    }
    function w() {
      return R(l);
    }
    function _(x) {
      function C(z, F, W, G, S) {
        if (typeof x != "function")
          return new A("Property `" + S + "` of component `" + W + "` has invalid PropType notation inside arrayOf.");
        var D = z[F];
        if (!Array.isArray(D)) {
          var U = Z(D);
          return new A("Invalid " + G + " `" + S + "` of type " + ("`" + U + "` supplied to `" + W + "`, expected an array."));
        }
        for (var N = 0; N < D.length; N++) {
          var M = x(D, N, W, G, S + "[" + N + "]", a);
          if (M instanceof Error)
            return M;
        }
        return null;
      }
      return R(C);
    }
    function b() {
      function x(C, z, F, W, G) {
        var S = C[z];
        if (!s(S)) {
          var D = Z(S);
          return new A("Invalid " + W + " `" + G + "` of type " + ("`" + D + "` supplied to `" + F + "`, expected a single ReactElement."));
        }
        return null;
      }
      return R(x);
    }
    function u() {
      function x(C, z, F, W, G) {
        var S = C[z];
        if (!e.isValidElementType(S)) {
          var D = Z(S);
          return new A("Invalid " + W + " `" + G + "` of type " + ("`" + D + "` supplied to `" + F + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return R(x);
    }
    function y(x) {
      function C(z, F, W, G, S) {
        if (!(z[F] instanceof x)) {
          var D = x.name || g, U = B(z[F]);
          return new A("Invalid " + G + " `" + S + "` of type " + ("`" + U + "` supplied to `" + W + "`, expected ") + ("instance of `" + D + "`."));
        }
        return null;
      }
      return R(C);
    }
    function I(x) {
      if (!Array.isArray(x))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? o(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : o("Invalid argument supplied to oneOf, expected an array.")), l;
      function C(z, F, W, G, S) {
        for (var D = z[F], U = 0; U < x.length; U++)
          if (j(D, x[U]))
            return null;
        var N = JSON.stringify(x, function(ae, T) {
          var de = J(T);
          return de === "symbol" ? String(T) : T;
        });
        return new A("Invalid " + G + " `" + S + "` of value `" + String(D) + "` " + ("supplied to `" + W + "`, expected one of " + N + "."));
      }
      return R(C);
    }
    function Q(x) {
      function C(z, F, W, G, S) {
        if (typeof x != "function")
          return new A("Property `" + S + "` of component `" + W + "` has invalid PropType notation inside objectOf.");
        var D = z[F], U = Z(D);
        if (U !== "object")
          return new A("Invalid " + G + " `" + S + "` of type " + ("`" + U + "` supplied to `" + W + "`, expected an object."));
        for (var N in D)
          if (n(D, N)) {
            var M = x(D, N, W, G, S + "." + N, a);
            if (M instanceof Error)
              return M;
          }
        return null;
      }
      return R(C);
    }
    function q(x) {
      if (!Array.isArray(x))
        return process.env.NODE_ENV !== "production" && o("Invalid argument supplied to oneOfType, expected an instance of array."), l;
      for (var C = 0; C < x.length; C++) {
        var z = x[C];
        if (typeof z != "function")
          return o(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + te(z) + " at index " + C + "."
          ), l;
      }
      function F(W, G, S, D, U) {
        for (var N = [], M = 0; M < x.length; M++) {
          var ae = x[M], T = ae(W, G, S, D, U, a);
          if (T == null)
            return null;
          T.data && n(T.data, "expectedType") && N.push(T.data.expectedType);
        }
        var de = N.length > 0 ? ", expected one of type [" + N.join(", ") + "]" : "";
        return new A("Invalid " + D + " `" + U + "` supplied to " + ("`" + S + "`" + de + "."));
      }
      return R(F);
    }
    function E() {
      function x(C, z, F, W, G) {
        return $(C[z]) ? null : new A("Invalid " + W + " `" + G + "` supplied to " + ("`" + F + "`, expected a ReactNode."));
      }
      return R(x);
    }
    function P(x, C, z, F, W) {
      return new A(
        (x || "React class") + ": " + C + " type `" + z + "." + F + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + W + "`."
      );
    }
    function V(x) {
      function C(z, F, W, G, S) {
        var D = z[F], U = Z(D);
        if (U !== "object")
          return new A("Invalid " + G + " `" + S + "` of type `" + U + "` " + ("supplied to `" + W + "`, expected `object`."));
        for (var N in x) {
          var M = x[N];
          if (typeof M != "function")
            return P(W, G, S, N, J(M));
          var ae = M(D, N, W, G, S + "." + N, a);
          if (ae)
            return ae;
        }
        return null;
      }
      return R(C);
    }
    function Y(x) {
      function C(z, F, W, G, S) {
        var D = z[F], U = Z(D);
        if (U !== "object")
          return new A("Invalid " + G + " `" + S + "` of type `" + U + "` " + ("supplied to `" + W + "`, expected `object`."));
        var N = t({}, z[F], x);
        for (var M in N) {
          var ae = x[M];
          if (n(x, M) && typeof ae != "function")
            return P(W, G, S, M, J(ae));
          if (!ae)
            return new A(
              "Invalid " + G + " `" + S + "` key `" + M + "` supplied to `" + W + "`.\nBad object: " + JSON.stringify(z[F], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(x), null, "  ")
            );
          var T = ae(D, M, W, G, S + "." + M, a);
          if (T)
            return T;
        }
        return null;
      }
      return R(C);
    }
    function $(x) {
      switch (typeof x) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !x;
        case "object":
          if (Array.isArray(x))
            return x.every($);
          if (x === null || s(x))
            return !0;
          var C = m(x);
          if (C) {
            var z = C.call(x), F;
            if (C !== x.entries) {
              for (; !(F = z.next()).done; )
                if (!$(F.value))
                  return !1;
            } else
              for (; !(F = z.next()).done; ) {
                var W = F.value;
                if (W && !$(W[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function L(x, C) {
      return x === "symbol" ? !0 : C ? C["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && C instanceof Symbol : !1;
    }
    function Z(x) {
      var C = typeof x;
      return Array.isArray(x) ? "array" : x instanceof RegExp ? "object" : L(C, x) ? "symbol" : C;
    }
    function J(x) {
      if (typeof x > "u" || x === null)
        return "" + x;
      var C = Z(x);
      if (C === "object") {
        if (x instanceof Date)
          return "date";
        if (x instanceof RegExp)
          return "regexp";
      }
      return C;
    }
    function te(x) {
      var C = J(x);
      switch (C) {
        case "array":
        case "object":
          return "an " + C;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + C;
        default:
          return C;
      }
    }
    function B(x) {
      return !x.constructor || !x.constructor.name ? g : x.constructor.name;
    }
    return f.checkPropTypes = r, f.resetWarningCache = r.resetWarningCache, f.PropTypes = f, f;
  }, tt;
}
var at, $t;
function Rr() {
  if ($t) return at;
  $t = 1;
  var e = bt();
  function t() {
  }
  function a() {
  }
  return a.resetWarningCache = t, at = function() {
    function n(l, s, p, d, c, m) {
      if (m !== e) {
        var g = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw g.name = "Invariant Violation", g;
      }
    }
    n.isRequired = n;
    function r() {
      return n;
    }
    var o = {
      array: n,
      bigint: n,
      bool: n,
      func: n,
      number: n,
      object: n,
      string: n,
      symbol: n,
      any: n,
      arrayOf: r,
      element: n,
      elementType: n,
      instanceOf: r,
      node: n,
      objectOf: r,
      oneOf: r,
      oneOfType: r,
      shape: r,
      exact: r,
      checkPropTypes: a,
      resetWarningCache: t
    };
    return o.PropTypes = o, o;
  }, at;
}
if (process.env.NODE_ENV !== "production") {
  var Ir = va(), Mr = !0;
  ct.exports = Pr()(Ir.isElement, Mr);
} else
  ct.exports = Rr()();
var zr = ct.exports;
const oe = /* @__PURE__ */ _r(zr);
function we(e, t, a, n) {
  function r(o) {
    return o instanceof a ? o : new a(function(l) {
      l(o);
    });
  }
  return new (a || (a = Promise))(function(o, l) {
    function s(c) {
      try {
        d(n.next(c));
      } catch (m) {
        l(m);
      }
    }
    function p(c) {
      try {
        d(n.throw(c));
      } catch (m) {
        l(m);
      }
    }
    function d(c) {
      c.done ? o(c.value) : r(c.value).then(s, p);
    }
    d((n = n.apply(e, t || [])).next());
  });
}
const Lr = /* @__PURE__ */ new Map([
  // https://github.com/guzzle/psr7/blob/2d9260799e713f1c475d3c5fdc3d6561ff7441b2/src/MimeType.php
  ["1km", "application/vnd.1000minds.decision-model+xml"],
  ["3dml", "text/vnd.in3d.3dml"],
  ["3ds", "image/x-3ds"],
  ["3g2", "video/3gpp2"],
  ["3gp", "video/3gp"],
  ["3gpp", "video/3gpp"],
  ["3mf", "model/3mf"],
  ["7z", "application/x-7z-compressed"],
  ["7zip", "application/x-7z-compressed"],
  ["123", "application/vnd.lotus-1-2-3"],
  ["aab", "application/x-authorware-bin"],
  ["aac", "audio/x-acc"],
  ["aam", "application/x-authorware-map"],
  ["aas", "application/x-authorware-seg"],
  ["abw", "application/x-abiword"],
  ["ac", "application/vnd.nokia.n-gage.ac+xml"],
  ["ac3", "audio/ac3"],
  ["acc", "application/vnd.americandynamics.acc"],
  ["ace", "application/x-ace-compressed"],
  ["acu", "application/vnd.acucobol"],
  ["acutc", "application/vnd.acucorp"],
  ["adp", "audio/adpcm"],
  ["aep", "application/vnd.audiograph"],
  ["afm", "application/x-font-type1"],
  ["afp", "application/vnd.ibm.modcap"],
  ["ahead", "application/vnd.ahead.space"],
  ["ai", "application/pdf"],
  ["aif", "audio/x-aiff"],
  ["aifc", "audio/x-aiff"],
  ["aiff", "audio/x-aiff"],
  ["air", "application/vnd.adobe.air-application-installer-package+zip"],
  ["ait", "application/vnd.dvb.ait"],
  ["ami", "application/vnd.amiga.ami"],
  ["amr", "audio/amr"],
  ["apk", "application/vnd.android.package-archive"],
  ["apng", "image/apng"],
  ["appcache", "text/cache-manifest"],
  ["application", "application/x-ms-application"],
  ["apr", "application/vnd.lotus-approach"],
  ["arc", "application/x-freearc"],
  ["arj", "application/x-arj"],
  ["asc", "application/pgp-signature"],
  ["asf", "video/x-ms-asf"],
  ["asm", "text/x-asm"],
  ["aso", "application/vnd.accpac.simply.aso"],
  ["asx", "video/x-ms-asf"],
  ["atc", "application/vnd.acucorp"],
  ["atom", "application/atom+xml"],
  ["atomcat", "application/atomcat+xml"],
  ["atomdeleted", "application/atomdeleted+xml"],
  ["atomsvc", "application/atomsvc+xml"],
  ["atx", "application/vnd.antix.game-component"],
  ["au", "audio/x-au"],
  ["avi", "video/x-msvideo"],
  ["avif", "image/avif"],
  ["aw", "application/applixware"],
  ["azf", "application/vnd.airzip.filesecure.azf"],
  ["azs", "application/vnd.airzip.filesecure.azs"],
  ["azv", "image/vnd.airzip.accelerator.azv"],
  ["azw", "application/vnd.amazon.ebook"],
  ["b16", "image/vnd.pco.b16"],
  ["bat", "application/x-msdownload"],
  ["bcpio", "application/x-bcpio"],
  ["bdf", "application/x-font-bdf"],
  ["bdm", "application/vnd.syncml.dm+wbxml"],
  ["bdoc", "application/x-bdoc"],
  ["bed", "application/vnd.realvnc.bed"],
  ["bh2", "application/vnd.fujitsu.oasysprs"],
  ["bin", "application/octet-stream"],
  ["blb", "application/x-blorb"],
  ["blorb", "application/x-blorb"],
  ["bmi", "application/vnd.bmi"],
  ["bmml", "application/vnd.balsamiq.bmml+xml"],
  ["bmp", "image/bmp"],
  ["book", "application/vnd.framemaker"],
  ["box", "application/vnd.previewsystems.box"],
  ["boz", "application/x-bzip2"],
  ["bpk", "application/octet-stream"],
  ["bpmn", "application/octet-stream"],
  ["bsp", "model/vnd.valve.source.compiled-map"],
  ["btif", "image/prs.btif"],
  ["buffer", "application/octet-stream"],
  ["bz", "application/x-bzip"],
  ["bz2", "application/x-bzip2"],
  ["c", "text/x-c"],
  ["c4d", "application/vnd.clonk.c4group"],
  ["c4f", "application/vnd.clonk.c4group"],
  ["c4g", "application/vnd.clonk.c4group"],
  ["c4p", "application/vnd.clonk.c4group"],
  ["c4u", "application/vnd.clonk.c4group"],
  ["c11amc", "application/vnd.cluetrust.cartomobile-config"],
  ["c11amz", "application/vnd.cluetrust.cartomobile-config-pkg"],
  ["cab", "application/vnd.ms-cab-compressed"],
  ["caf", "audio/x-caf"],
  ["cap", "application/vnd.tcpdump.pcap"],
  ["car", "application/vnd.curl.car"],
  ["cat", "application/vnd.ms-pki.seccat"],
  ["cb7", "application/x-cbr"],
  ["cba", "application/x-cbr"],
  ["cbr", "application/x-cbr"],
  ["cbt", "application/x-cbr"],
  ["cbz", "application/x-cbr"],
  ["cc", "text/x-c"],
  ["cco", "application/x-cocoa"],
  ["cct", "application/x-director"],
  ["ccxml", "application/ccxml+xml"],
  ["cdbcmsg", "application/vnd.contact.cmsg"],
  ["cda", "application/x-cdf"],
  ["cdf", "application/x-netcdf"],
  ["cdfx", "application/cdfx+xml"],
  ["cdkey", "application/vnd.mediastation.cdkey"],
  ["cdmia", "application/cdmi-capability"],
  ["cdmic", "application/cdmi-container"],
  ["cdmid", "application/cdmi-domain"],
  ["cdmio", "application/cdmi-object"],
  ["cdmiq", "application/cdmi-queue"],
  ["cdr", "application/cdr"],
  ["cdx", "chemical/x-cdx"],
  ["cdxml", "application/vnd.chemdraw+xml"],
  ["cdy", "application/vnd.cinderella"],
  ["cer", "application/pkix-cert"],
  ["cfs", "application/x-cfs-compressed"],
  ["cgm", "image/cgm"],
  ["chat", "application/x-chat"],
  ["chm", "application/vnd.ms-htmlhelp"],
  ["chrt", "application/vnd.kde.kchart"],
  ["cif", "chemical/x-cif"],
  ["cii", "application/vnd.anser-web-certificate-issue-initiation"],
  ["cil", "application/vnd.ms-artgalry"],
  ["cjs", "application/node"],
  ["cla", "application/vnd.claymore"],
  ["class", "application/octet-stream"],
  ["clkk", "application/vnd.crick.clicker.keyboard"],
  ["clkp", "application/vnd.crick.clicker.palette"],
  ["clkt", "application/vnd.crick.clicker.template"],
  ["clkw", "application/vnd.crick.clicker.wordbank"],
  ["clkx", "application/vnd.crick.clicker"],
  ["clp", "application/x-msclip"],
  ["cmc", "application/vnd.cosmocaller"],
  ["cmdf", "chemical/x-cmdf"],
  ["cml", "chemical/x-cml"],
  ["cmp", "application/vnd.yellowriver-custom-menu"],
  ["cmx", "image/x-cmx"],
  ["cod", "application/vnd.rim.cod"],
  ["coffee", "text/coffeescript"],
  ["com", "application/x-msdownload"],
  ["conf", "text/plain"],
  ["cpio", "application/x-cpio"],
  ["cpp", "text/x-c"],
  ["cpt", "application/mac-compactpro"],
  ["crd", "application/x-mscardfile"],
  ["crl", "application/pkix-crl"],
  ["crt", "application/x-x509-ca-cert"],
  ["crx", "application/x-chrome-extension"],
  ["cryptonote", "application/vnd.rig.cryptonote"],
  ["csh", "application/x-csh"],
  ["csl", "application/vnd.citationstyles.style+xml"],
  ["csml", "chemical/x-csml"],
  ["csp", "application/vnd.commonspace"],
  ["csr", "application/octet-stream"],
  ["css", "text/css"],
  ["cst", "application/x-director"],
  ["csv", "text/csv"],
  ["cu", "application/cu-seeme"],
  ["curl", "text/vnd.curl"],
  ["cww", "application/prs.cww"],
  ["cxt", "application/x-director"],
  ["cxx", "text/x-c"],
  ["dae", "model/vnd.collada+xml"],
  ["daf", "application/vnd.mobius.daf"],
  ["dart", "application/vnd.dart"],
  ["dataless", "application/vnd.fdsn.seed"],
  ["davmount", "application/davmount+xml"],
  ["dbf", "application/vnd.dbf"],
  ["dbk", "application/docbook+xml"],
  ["dcr", "application/x-director"],
  ["dcurl", "text/vnd.curl.dcurl"],
  ["dd2", "application/vnd.oma.dd2+xml"],
  ["ddd", "application/vnd.fujixerox.ddd"],
  ["ddf", "application/vnd.syncml.dmddf+xml"],
  ["dds", "image/vnd.ms-dds"],
  ["deb", "application/x-debian-package"],
  ["def", "text/plain"],
  ["deploy", "application/octet-stream"],
  ["der", "application/x-x509-ca-cert"],
  ["dfac", "application/vnd.dreamfactory"],
  ["dgc", "application/x-dgc-compressed"],
  ["dic", "text/x-c"],
  ["dir", "application/x-director"],
  ["dis", "application/vnd.mobius.dis"],
  ["disposition-notification", "message/disposition-notification"],
  ["dist", "application/octet-stream"],
  ["distz", "application/octet-stream"],
  ["djv", "image/vnd.djvu"],
  ["djvu", "image/vnd.djvu"],
  ["dll", "application/octet-stream"],
  ["dmg", "application/x-apple-diskimage"],
  ["dmn", "application/octet-stream"],
  ["dmp", "application/vnd.tcpdump.pcap"],
  ["dms", "application/octet-stream"],
  ["dna", "application/vnd.dna"],
  ["doc", "application/msword"],
  ["docm", "application/vnd.ms-word.template.macroEnabled.12"],
  ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  ["dot", "application/msword"],
  ["dotm", "application/vnd.ms-word.template.macroEnabled.12"],
  ["dotx", "application/vnd.openxmlformats-officedocument.wordprocessingml.template"],
  ["dp", "application/vnd.osgi.dp"],
  ["dpg", "application/vnd.dpgraph"],
  ["dra", "audio/vnd.dra"],
  ["drle", "image/dicom-rle"],
  ["dsc", "text/prs.lines.tag"],
  ["dssc", "application/dssc+der"],
  ["dtb", "application/x-dtbook+xml"],
  ["dtd", "application/xml-dtd"],
  ["dts", "audio/vnd.dts"],
  ["dtshd", "audio/vnd.dts.hd"],
  ["dump", "application/octet-stream"],
  ["dvb", "video/vnd.dvb.file"],
  ["dvi", "application/x-dvi"],
  ["dwd", "application/atsc-dwd+xml"],
  ["dwf", "model/vnd.dwf"],
  ["dwg", "image/vnd.dwg"],
  ["dxf", "image/vnd.dxf"],
  ["dxp", "application/vnd.spotfire.dxp"],
  ["dxr", "application/x-director"],
  ["ear", "application/java-archive"],
  ["ecelp4800", "audio/vnd.nuera.ecelp4800"],
  ["ecelp7470", "audio/vnd.nuera.ecelp7470"],
  ["ecelp9600", "audio/vnd.nuera.ecelp9600"],
  ["ecma", "application/ecmascript"],
  ["edm", "application/vnd.novadigm.edm"],
  ["edx", "application/vnd.novadigm.edx"],
  ["efif", "application/vnd.picsel"],
  ["ei6", "application/vnd.pg.osasli"],
  ["elc", "application/octet-stream"],
  ["emf", "image/emf"],
  ["eml", "message/rfc822"],
  ["emma", "application/emma+xml"],
  ["emotionml", "application/emotionml+xml"],
  ["emz", "application/x-msmetafile"],
  ["eol", "audio/vnd.digital-winds"],
  ["eot", "application/vnd.ms-fontobject"],
  ["eps", "application/postscript"],
  ["epub", "application/epub+zip"],
  ["es", "application/ecmascript"],
  ["es3", "application/vnd.eszigno3+xml"],
  ["esa", "application/vnd.osgi.subsystem"],
  ["esf", "application/vnd.epson.esf"],
  ["et3", "application/vnd.eszigno3+xml"],
  ["etx", "text/x-setext"],
  ["eva", "application/x-eva"],
  ["evy", "application/x-envoy"],
  ["exe", "application/octet-stream"],
  ["exi", "application/exi"],
  ["exp", "application/express"],
  ["exr", "image/aces"],
  ["ext", "application/vnd.novadigm.ext"],
  ["ez", "application/andrew-inset"],
  ["ez2", "application/vnd.ezpix-album"],
  ["ez3", "application/vnd.ezpix-package"],
  ["f", "text/x-fortran"],
  ["f4v", "video/mp4"],
  ["f77", "text/x-fortran"],
  ["f90", "text/x-fortran"],
  ["fbs", "image/vnd.fastbidsheet"],
  ["fcdt", "application/vnd.adobe.formscentral.fcdt"],
  ["fcs", "application/vnd.isac.fcs"],
  ["fdf", "application/vnd.fdf"],
  ["fdt", "application/fdt+xml"],
  ["fe_launch", "application/vnd.denovo.fcselayout-link"],
  ["fg5", "application/vnd.fujitsu.oasysgp"],
  ["fgd", "application/x-director"],
  ["fh", "image/x-freehand"],
  ["fh4", "image/x-freehand"],
  ["fh5", "image/x-freehand"],
  ["fh7", "image/x-freehand"],
  ["fhc", "image/x-freehand"],
  ["fig", "application/x-xfig"],
  ["fits", "image/fits"],
  ["flac", "audio/x-flac"],
  ["fli", "video/x-fli"],
  ["flo", "application/vnd.micrografx.flo"],
  ["flv", "video/x-flv"],
  ["flw", "application/vnd.kde.kivio"],
  ["flx", "text/vnd.fmi.flexstor"],
  ["fly", "text/vnd.fly"],
  ["fm", "application/vnd.framemaker"],
  ["fnc", "application/vnd.frogans.fnc"],
  ["fo", "application/vnd.software602.filler.form+xml"],
  ["for", "text/x-fortran"],
  ["fpx", "image/vnd.fpx"],
  ["frame", "application/vnd.framemaker"],
  ["fsc", "application/vnd.fsc.weblaunch"],
  ["fst", "image/vnd.fst"],
  ["ftc", "application/vnd.fluxtime.clip"],
  ["fti", "application/vnd.anser-web-funds-transfer-initiation"],
  ["fvt", "video/vnd.fvt"],
  ["fxp", "application/vnd.adobe.fxp"],
  ["fxpl", "application/vnd.adobe.fxp"],
  ["fzs", "application/vnd.fuzzysheet"],
  ["g2w", "application/vnd.geoplan"],
  ["g3", "image/g3fax"],
  ["g3w", "application/vnd.geospace"],
  ["gac", "application/vnd.groove-account"],
  ["gam", "application/x-tads"],
  ["gbr", "application/rpki-ghostbusters"],
  ["gca", "application/x-gca-compressed"],
  ["gdl", "model/vnd.gdl"],
  ["gdoc", "application/vnd.google-apps.document"],
  ["geo", "application/vnd.dynageo"],
  ["geojson", "application/geo+json"],
  ["gex", "application/vnd.geometry-explorer"],
  ["ggb", "application/vnd.geogebra.file"],
  ["ggt", "application/vnd.geogebra.tool"],
  ["ghf", "application/vnd.groove-help"],
  ["gif", "image/gif"],
  ["gim", "application/vnd.groove-identity-message"],
  ["glb", "model/gltf-binary"],
  ["gltf", "model/gltf+json"],
  ["gml", "application/gml+xml"],
  ["gmx", "application/vnd.gmx"],
  ["gnumeric", "application/x-gnumeric"],
  ["gpg", "application/gpg-keys"],
  ["gph", "application/vnd.flographit"],
  ["gpx", "application/gpx+xml"],
  ["gqf", "application/vnd.grafeq"],
  ["gqs", "application/vnd.grafeq"],
  ["gram", "application/srgs"],
  ["gramps", "application/x-gramps-xml"],
  ["gre", "application/vnd.geometry-explorer"],
  ["grv", "application/vnd.groove-injector"],
  ["grxml", "application/srgs+xml"],
  ["gsf", "application/x-font-ghostscript"],
  ["gsheet", "application/vnd.google-apps.spreadsheet"],
  ["gslides", "application/vnd.google-apps.presentation"],
  ["gtar", "application/x-gtar"],
  ["gtm", "application/vnd.groove-tool-message"],
  ["gtw", "model/vnd.gtw"],
  ["gv", "text/vnd.graphviz"],
  ["gxf", "application/gxf"],
  ["gxt", "application/vnd.geonext"],
  ["gz", "application/gzip"],
  ["gzip", "application/gzip"],
  ["h", "text/x-c"],
  ["h261", "video/h261"],
  ["h263", "video/h263"],
  ["h264", "video/h264"],
  ["hal", "application/vnd.hal+xml"],
  ["hbci", "application/vnd.hbci"],
  ["hbs", "text/x-handlebars-template"],
  ["hdd", "application/x-virtualbox-hdd"],
  ["hdf", "application/x-hdf"],
  ["heic", "image/heic"],
  ["heics", "image/heic-sequence"],
  ["heif", "image/heif"],
  ["heifs", "image/heif-sequence"],
  ["hej2", "image/hej2k"],
  ["held", "application/atsc-held+xml"],
  ["hh", "text/x-c"],
  ["hjson", "application/hjson"],
  ["hlp", "application/winhlp"],
  ["hpgl", "application/vnd.hp-hpgl"],
  ["hpid", "application/vnd.hp-hpid"],
  ["hps", "application/vnd.hp-hps"],
  ["hqx", "application/mac-binhex40"],
  ["hsj2", "image/hsj2"],
  ["htc", "text/x-component"],
  ["htke", "application/vnd.kenameaapp"],
  ["htm", "text/html"],
  ["html", "text/html"],
  ["hvd", "application/vnd.yamaha.hv-dic"],
  ["hvp", "application/vnd.yamaha.hv-voice"],
  ["hvs", "application/vnd.yamaha.hv-script"],
  ["i2g", "application/vnd.intergeo"],
  ["icc", "application/vnd.iccprofile"],
  ["ice", "x-conference/x-cooltalk"],
  ["icm", "application/vnd.iccprofile"],
  ["ico", "image/x-icon"],
  ["ics", "text/calendar"],
  ["ief", "image/ief"],
  ["ifb", "text/calendar"],
  ["ifm", "application/vnd.shana.informed.formdata"],
  ["iges", "model/iges"],
  ["igl", "application/vnd.igloader"],
  ["igm", "application/vnd.insors.igm"],
  ["igs", "model/iges"],
  ["igx", "application/vnd.micrografx.igx"],
  ["iif", "application/vnd.shana.informed.interchange"],
  ["img", "application/octet-stream"],
  ["imp", "application/vnd.accpac.simply.imp"],
  ["ims", "application/vnd.ms-ims"],
  ["in", "text/plain"],
  ["ini", "text/plain"],
  ["ink", "application/inkml+xml"],
  ["inkml", "application/inkml+xml"],
  ["install", "application/x-install-instructions"],
  ["iota", "application/vnd.astraea-software.iota"],
  ["ipfix", "application/ipfix"],
  ["ipk", "application/vnd.shana.informed.package"],
  ["irm", "application/vnd.ibm.rights-management"],
  ["irp", "application/vnd.irepository.package+xml"],
  ["iso", "application/x-iso9660-image"],
  ["itp", "application/vnd.shana.informed.formtemplate"],
  ["its", "application/its+xml"],
  ["ivp", "application/vnd.immervision-ivp"],
  ["ivu", "application/vnd.immervision-ivu"],
  ["jad", "text/vnd.sun.j2me.app-descriptor"],
  ["jade", "text/jade"],
  ["jam", "application/vnd.jam"],
  ["jar", "application/java-archive"],
  ["jardiff", "application/x-java-archive-diff"],
  ["java", "text/x-java-source"],
  ["jhc", "image/jphc"],
  ["jisp", "application/vnd.jisp"],
  ["jls", "image/jls"],
  ["jlt", "application/vnd.hp-jlyt"],
  ["jng", "image/x-jng"],
  ["jnlp", "application/x-java-jnlp-file"],
  ["joda", "application/vnd.joost.joda-archive"],
  ["jp2", "image/jp2"],
  ["jpe", "image/jpeg"],
  ["jpeg", "image/jpeg"],
  ["jpf", "image/jpx"],
  ["jpg", "image/jpeg"],
  ["jpg2", "image/jp2"],
  ["jpgm", "video/jpm"],
  ["jpgv", "video/jpeg"],
  ["jph", "image/jph"],
  ["jpm", "video/jpm"],
  ["jpx", "image/jpx"],
  ["js", "application/javascript"],
  ["json", "application/json"],
  ["json5", "application/json5"],
  ["jsonld", "application/ld+json"],
  // https://jsonlines.org/
  ["jsonl", "application/jsonl"],
  ["jsonml", "application/jsonml+json"],
  ["jsx", "text/jsx"],
  ["jxr", "image/jxr"],
  ["jxra", "image/jxra"],
  ["jxrs", "image/jxrs"],
  ["jxs", "image/jxs"],
  ["jxsc", "image/jxsc"],
  ["jxsi", "image/jxsi"],
  ["jxss", "image/jxss"],
  ["kar", "audio/midi"],
  ["karbon", "application/vnd.kde.karbon"],
  ["kdb", "application/octet-stream"],
  ["kdbx", "application/x-keepass2"],
  ["key", "application/x-iwork-keynote-sffkey"],
  ["kfo", "application/vnd.kde.kformula"],
  ["kia", "application/vnd.kidspiration"],
  ["kml", "application/vnd.google-earth.kml+xml"],
  ["kmz", "application/vnd.google-earth.kmz"],
  ["kne", "application/vnd.kinar"],
  ["knp", "application/vnd.kinar"],
  ["kon", "application/vnd.kde.kontour"],
  ["kpr", "application/vnd.kde.kpresenter"],
  ["kpt", "application/vnd.kde.kpresenter"],
  ["kpxx", "application/vnd.ds-keypoint"],
  ["ksp", "application/vnd.kde.kspread"],
  ["ktr", "application/vnd.kahootz"],
  ["ktx", "image/ktx"],
  ["ktx2", "image/ktx2"],
  ["ktz", "application/vnd.kahootz"],
  ["kwd", "application/vnd.kde.kword"],
  ["kwt", "application/vnd.kde.kword"],
  ["lasxml", "application/vnd.las.las+xml"],
  ["latex", "application/x-latex"],
  ["lbd", "application/vnd.llamagraphics.life-balance.desktop"],
  ["lbe", "application/vnd.llamagraphics.life-balance.exchange+xml"],
  ["les", "application/vnd.hhe.lesson-player"],
  ["less", "text/less"],
  ["lgr", "application/lgr+xml"],
  ["lha", "application/octet-stream"],
  ["link66", "application/vnd.route66.link66+xml"],
  ["list", "text/plain"],
  ["list3820", "application/vnd.ibm.modcap"],
  ["listafp", "application/vnd.ibm.modcap"],
  ["litcoffee", "text/coffeescript"],
  ["lnk", "application/x-ms-shortcut"],
  ["log", "text/plain"],
  ["lostxml", "application/lost+xml"],
  ["lrf", "application/octet-stream"],
  ["lrm", "application/vnd.ms-lrm"],
  ["ltf", "application/vnd.frogans.ltf"],
  ["lua", "text/x-lua"],
  ["luac", "application/x-lua-bytecode"],
  ["lvp", "audio/vnd.lucent.voice"],
  ["lwp", "application/vnd.lotus-wordpro"],
  ["lzh", "application/octet-stream"],
  ["m1v", "video/mpeg"],
  ["m2a", "audio/mpeg"],
  ["m2v", "video/mpeg"],
  ["m3a", "audio/mpeg"],
  ["m3u", "text/plain"],
  ["m3u8", "application/vnd.apple.mpegurl"],
  ["m4a", "audio/x-m4a"],
  ["m4p", "application/mp4"],
  ["m4s", "video/iso.segment"],
  ["m4u", "application/vnd.mpegurl"],
  ["m4v", "video/x-m4v"],
  ["m13", "application/x-msmediaview"],
  ["m14", "application/x-msmediaview"],
  ["m21", "application/mp21"],
  ["ma", "application/mathematica"],
  ["mads", "application/mads+xml"],
  ["maei", "application/mmt-aei+xml"],
  ["mag", "application/vnd.ecowin.chart"],
  ["maker", "application/vnd.framemaker"],
  ["man", "text/troff"],
  ["manifest", "text/cache-manifest"],
  ["map", "application/json"],
  ["mar", "application/octet-stream"],
  ["markdown", "text/markdown"],
  ["mathml", "application/mathml+xml"],
  ["mb", "application/mathematica"],
  ["mbk", "application/vnd.mobius.mbk"],
  ["mbox", "application/mbox"],
  ["mc1", "application/vnd.medcalcdata"],
  ["mcd", "application/vnd.mcd"],
  ["mcurl", "text/vnd.curl.mcurl"],
  ["md", "text/markdown"],
  ["mdb", "application/x-msaccess"],
  ["mdi", "image/vnd.ms-modi"],
  ["mdx", "text/mdx"],
  ["me", "text/troff"],
  ["mesh", "model/mesh"],
  ["meta4", "application/metalink4+xml"],
  ["metalink", "application/metalink+xml"],
  ["mets", "application/mets+xml"],
  ["mfm", "application/vnd.mfmp"],
  ["mft", "application/rpki-manifest"],
  ["mgp", "application/vnd.osgeo.mapguide.package"],
  ["mgz", "application/vnd.proteus.magazine"],
  ["mid", "audio/midi"],
  ["midi", "audio/midi"],
  ["mie", "application/x-mie"],
  ["mif", "application/vnd.mif"],
  ["mime", "message/rfc822"],
  ["mj2", "video/mj2"],
  ["mjp2", "video/mj2"],
  ["mjs", "application/javascript"],
  ["mk3d", "video/x-matroska"],
  ["mka", "audio/x-matroska"],
  ["mkd", "text/x-markdown"],
  ["mks", "video/x-matroska"],
  ["mkv", "video/x-matroska"],
  ["mlp", "application/vnd.dolby.mlp"],
  ["mmd", "application/vnd.chipnuts.karaoke-mmd"],
  ["mmf", "application/vnd.smaf"],
  ["mml", "text/mathml"],
  ["mmr", "image/vnd.fujixerox.edmics-mmr"],
  ["mng", "video/x-mng"],
  ["mny", "application/x-msmoney"],
  ["mobi", "application/x-mobipocket-ebook"],
  ["mods", "application/mods+xml"],
  ["mov", "video/quicktime"],
  ["movie", "video/x-sgi-movie"],
  ["mp2", "audio/mpeg"],
  ["mp2a", "audio/mpeg"],
  ["mp3", "audio/mpeg"],
  ["mp4", "video/mp4"],
  ["mp4a", "audio/mp4"],
  ["mp4s", "application/mp4"],
  ["mp4v", "video/mp4"],
  ["mp21", "application/mp21"],
  ["mpc", "application/vnd.mophun.certificate"],
  ["mpd", "application/dash+xml"],
  ["mpe", "video/mpeg"],
  ["mpeg", "video/mpeg"],
  ["mpg", "video/mpeg"],
  ["mpg4", "video/mp4"],
  ["mpga", "audio/mpeg"],
  ["mpkg", "application/vnd.apple.installer+xml"],
  ["mpm", "application/vnd.blueice.multipass"],
  ["mpn", "application/vnd.mophun.application"],
  ["mpp", "application/vnd.ms-project"],
  ["mpt", "application/vnd.ms-project"],
  ["mpy", "application/vnd.ibm.minipay"],
  ["mqy", "application/vnd.mobius.mqy"],
  ["mrc", "application/marc"],
  ["mrcx", "application/marcxml+xml"],
  ["ms", "text/troff"],
  ["mscml", "application/mediaservercontrol+xml"],
  ["mseed", "application/vnd.fdsn.mseed"],
  ["mseq", "application/vnd.mseq"],
  ["msf", "application/vnd.epson.msf"],
  ["msg", "application/vnd.ms-outlook"],
  ["msh", "model/mesh"],
  ["msi", "application/x-msdownload"],
  ["msl", "application/vnd.mobius.msl"],
  ["msm", "application/octet-stream"],
  ["msp", "application/octet-stream"],
  ["msty", "application/vnd.muvee.style"],
  ["mtl", "model/mtl"],
  ["mts", "model/vnd.mts"],
  ["mus", "application/vnd.musician"],
  ["musd", "application/mmt-usd+xml"],
  ["musicxml", "application/vnd.recordare.musicxml+xml"],
  ["mvb", "application/x-msmediaview"],
  ["mvt", "application/vnd.mapbox-vector-tile"],
  ["mwf", "application/vnd.mfer"],
  ["mxf", "application/mxf"],
  ["mxl", "application/vnd.recordare.musicxml"],
  ["mxmf", "audio/mobile-xmf"],
  ["mxml", "application/xv+xml"],
  ["mxs", "application/vnd.triscape.mxs"],
  ["mxu", "video/vnd.mpegurl"],
  ["n-gage", "application/vnd.nokia.n-gage.symbian.install"],
  ["n3", "text/n3"],
  ["nb", "application/mathematica"],
  ["nbp", "application/vnd.wolfram.player"],
  ["nc", "application/x-netcdf"],
  ["ncx", "application/x-dtbncx+xml"],
  ["nfo", "text/x-nfo"],
  ["ngdat", "application/vnd.nokia.n-gage.data"],
  ["nitf", "application/vnd.nitf"],
  ["nlu", "application/vnd.neurolanguage.nlu"],
  ["nml", "application/vnd.enliven"],
  ["nnd", "application/vnd.noblenet-directory"],
  ["nns", "application/vnd.noblenet-sealer"],
  ["nnw", "application/vnd.noblenet-web"],
  ["npx", "image/vnd.net-fpx"],
  ["nq", "application/n-quads"],
  ["nsc", "application/x-conference"],
  ["nsf", "application/vnd.lotus-notes"],
  ["nt", "application/n-triples"],
  ["ntf", "application/vnd.nitf"],
  ["numbers", "application/x-iwork-numbers-sffnumbers"],
  ["nzb", "application/x-nzb"],
  ["oa2", "application/vnd.fujitsu.oasys2"],
  ["oa3", "application/vnd.fujitsu.oasys3"],
  ["oas", "application/vnd.fujitsu.oasys"],
  ["obd", "application/x-msbinder"],
  ["obgx", "application/vnd.openblox.game+xml"],
  ["obj", "model/obj"],
  ["oda", "application/oda"],
  ["odb", "application/vnd.oasis.opendocument.database"],
  ["odc", "application/vnd.oasis.opendocument.chart"],
  ["odf", "application/vnd.oasis.opendocument.formula"],
  ["odft", "application/vnd.oasis.opendocument.formula-template"],
  ["odg", "application/vnd.oasis.opendocument.graphics"],
  ["odi", "application/vnd.oasis.opendocument.image"],
  ["odm", "application/vnd.oasis.opendocument.text-master"],
  ["odp", "application/vnd.oasis.opendocument.presentation"],
  ["ods", "application/vnd.oasis.opendocument.spreadsheet"],
  ["odt", "application/vnd.oasis.opendocument.text"],
  ["oga", "audio/ogg"],
  ["ogex", "model/vnd.opengex"],
  ["ogg", "audio/ogg"],
  ["ogv", "video/ogg"],
  ["ogx", "application/ogg"],
  ["omdoc", "application/omdoc+xml"],
  ["onepkg", "application/onenote"],
  ["onetmp", "application/onenote"],
  ["onetoc", "application/onenote"],
  ["onetoc2", "application/onenote"],
  ["opf", "application/oebps-package+xml"],
  ["opml", "text/x-opml"],
  ["oprc", "application/vnd.palm"],
  ["opus", "audio/ogg"],
  ["org", "text/x-org"],
  ["osf", "application/vnd.yamaha.openscoreformat"],
  ["osfpvg", "application/vnd.yamaha.openscoreformat.osfpvg+xml"],
  ["osm", "application/vnd.openstreetmap.data+xml"],
  ["otc", "application/vnd.oasis.opendocument.chart-template"],
  ["otf", "font/otf"],
  ["otg", "application/vnd.oasis.opendocument.graphics-template"],
  ["oth", "application/vnd.oasis.opendocument.text-web"],
  ["oti", "application/vnd.oasis.opendocument.image-template"],
  ["otp", "application/vnd.oasis.opendocument.presentation-template"],
  ["ots", "application/vnd.oasis.opendocument.spreadsheet-template"],
  ["ott", "application/vnd.oasis.opendocument.text-template"],
  ["ova", "application/x-virtualbox-ova"],
  ["ovf", "application/x-virtualbox-ovf"],
  ["owl", "application/rdf+xml"],
  ["oxps", "application/oxps"],
  ["oxt", "application/vnd.openofficeorg.extension"],
  ["p", "text/x-pascal"],
  ["p7a", "application/x-pkcs7-signature"],
  ["p7b", "application/x-pkcs7-certificates"],
  ["p7c", "application/pkcs7-mime"],
  ["p7m", "application/pkcs7-mime"],
  ["p7r", "application/x-pkcs7-certreqresp"],
  ["p7s", "application/pkcs7-signature"],
  ["p8", "application/pkcs8"],
  ["p10", "application/x-pkcs10"],
  ["p12", "application/x-pkcs12"],
  ["pac", "application/x-ns-proxy-autoconfig"],
  ["pages", "application/x-iwork-pages-sffpages"],
  ["pas", "text/x-pascal"],
  ["paw", "application/vnd.pawaafile"],
  ["pbd", "application/vnd.powerbuilder6"],
  ["pbm", "image/x-portable-bitmap"],
  ["pcap", "application/vnd.tcpdump.pcap"],
  ["pcf", "application/x-font-pcf"],
  ["pcl", "application/vnd.hp-pcl"],
  ["pclxl", "application/vnd.hp-pclxl"],
  ["pct", "image/x-pict"],
  ["pcurl", "application/vnd.curl.pcurl"],
  ["pcx", "image/x-pcx"],
  ["pdb", "application/x-pilot"],
  ["pde", "text/x-processing"],
  ["pdf", "application/pdf"],
  ["pem", "application/x-x509-user-cert"],
  ["pfa", "application/x-font-type1"],
  ["pfb", "application/x-font-type1"],
  ["pfm", "application/x-font-type1"],
  ["pfr", "application/font-tdpfr"],
  ["pfx", "application/x-pkcs12"],
  ["pgm", "image/x-portable-graymap"],
  ["pgn", "application/x-chess-pgn"],
  ["pgp", "application/pgp"],
  ["php", "application/x-httpd-php"],
  ["php3", "application/x-httpd-php"],
  ["php4", "application/x-httpd-php"],
  ["phps", "application/x-httpd-php-source"],
  ["phtml", "application/x-httpd-php"],
  ["pic", "image/x-pict"],
  ["pkg", "application/octet-stream"],
  ["pki", "application/pkixcmp"],
  ["pkipath", "application/pkix-pkipath"],
  ["pkpass", "application/vnd.apple.pkpass"],
  ["pl", "application/x-perl"],
  ["plb", "application/vnd.3gpp.pic-bw-large"],
  ["plc", "application/vnd.mobius.plc"],
  ["plf", "application/vnd.pocketlearn"],
  ["pls", "application/pls+xml"],
  ["pm", "application/x-perl"],
  ["pml", "application/vnd.ctc-posml"],
  ["png", "image/png"],
  ["pnm", "image/x-portable-anymap"],
  ["portpkg", "application/vnd.macports.portpkg"],
  ["pot", "application/vnd.ms-powerpoint"],
  ["potm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
  ["potx", "application/vnd.openxmlformats-officedocument.presentationml.template"],
  ["ppa", "application/vnd.ms-powerpoint"],
  ["ppam", "application/vnd.ms-powerpoint.addin.macroEnabled.12"],
  ["ppd", "application/vnd.cups-ppd"],
  ["ppm", "image/x-portable-pixmap"],
  ["pps", "application/vnd.ms-powerpoint"],
  ["ppsm", "application/vnd.ms-powerpoint.slideshow.macroEnabled.12"],
  ["ppsx", "application/vnd.openxmlformats-officedocument.presentationml.slideshow"],
  ["ppt", "application/powerpoint"],
  ["pptm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
  ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
  ["pqa", "application/vnd.palm"],
  ["prc", "application/x-pilot"],
  ["pre", "application/vnd.lotus-freelance"],
  ["prf", "application/pics-rules"],
  ["provx", "application/provenance+xml"],
  ["ps", "application/postscript"],
  ["psb", "application/vnd.3gpp.pic-bw-small"],
  ["psd", "application/x-photoshop"],
  ["psf", "application/x-font-linux-psf"],
  ["pskcxml", "application/pskc+xml"],
  ["pti", "image/prs.pti"],
  ["ptid", "application/vnd.pvi.ptid1"],
  ["pub", "application/x-mspublisher"],
  ["pvb", "application/vnd.3gpp.pic-bw-var"],
  ["pwn", "application/vnd.3m.post-it-notes"],
  ["pya", "audio/vnd.ms-playready.media.pya"],
  ["pyv", "video/vnd.ms-playready.media.pyv"],
  ["qam", "application/vnd.epson.quickanime"],
  ["qbo", "application/vnd.intu.qbo"],
  ["qfx", "application/vnd.intu.qfx"],
  ["qps", "application/vnd.publishare-delta-tree"],
  ["qt", "video/quicktime"],
  ["qwd", "application/vnd.quark.quarkxpress"],
  ["qwt", "application/vnd.quark.quarkxpress"],
  ["qxb", "application/vnd.quark.quarkxpress"],
  ["qxd", "application/vnd.quark.quarkxpress"],
  ["qxl", "application/vnd.quark.quarkxpress"],
  ["qxt", "application/vnd.quark.quarkxpress"],
  ["ra", "audio/x-realaudio"],
  ["ram", "audio/x-pn-realaudio"],
  ["raml", "application/raml+yaml"],
  ["rapd", "application/route-apd+xml"],
  ["rar", "application/x-rar"],
  ["ras", "image/x-cmu-raster"],
  ["rcprofile", "application/vnd.ipunplugged.rcprofile"],
  ["rdf", "application/rdf+xml"],
  ["rdz", "application/vnd.data-vision.rdz"],
  ["relo", "application/p2p-overlay+xml"],
  ["rep", "application/vnd.businessobjects"],
  ["res", "application/x-dtbresource+xml"],
  ["rgb", "image/x-rgb"],
  ["rif", "application/reginfo+xml"],
  ["rip", "audio/vnd.rip"],
  ["ris", "application/x-research-info-systems"],
  ["rl", "application/resource-lists+xml"],
  ["rlc", "image/vnd.fujixerox.edmics-rlc"],
  ["rld", "application/resource-lists-diff+xml"],
  ["rm", "audio/x-pn-realaudio"],
  ["rmi", "audio/midi"],
  ["rmp", "audio/x-pn-realaudio-plugin"],
  ["rms", "application/vnd.jcp.javame.midlet-rms"],
  ["rmvb", "application/vnd.rn-realmedia-vbr"],
  ["rnc", "application/relax-ng-compact-syntax"],
  ["rng", "application/xml"],
  ["roa", "application/rpki-roa"],
  ["roff", "text/troff"],
  ["rp9", "application/vnd.cloanto.rp9"],
  ["rpm", "audio/x-pn-realaudio-plugin"],
  ["rpss", "application/vnd.nokia.radio-presets"],
  ["rpst", "application/vnd.nokia.radio-preset"],
  ["rq", "application/sparql-query"],
  ["rs", "application/rls-services+xml"],
  ["rsa", "application/x-pkcs7"],
  ["rsat", "application/atsc-rsat+xml"],
  ["rsd", "application/rsd+xml"],
  ["rsheet", "application/urc-ressheet+xml"],
  ["rss", "application/rss+xml"],
  ["rtf", "text/rtf"],
  ["rtx", "text/richtext"],
  ["run", "application/x-makeself"],
  ["rusd", "application/route-usd+xml"],
  ["rv", "video/vnd.rn-realvideo"],
  ["s", "text/x-asm"],
  ["s3m", "audio/s3m"],
  ["saf", "application/vnd.yamaha.smaf-audio"],
  ["sass", "text/x-sass"],
  ["sbml", "application/sbml+xml"],
  ["sc", "application/vnd.ibm.secure-container"],
  ["scd", "application/x-msschedule"],
  ["scm", "application/vnd.lotus-screencam"],
  ["scq", "application/scvp-cv-request"],
  ["scs", "application/scvp-cv-response"],
  ["scss", "text/x-scss"],
  ["scurl", "text/vnd.curl.scurl"],
  ["sda", "application/vnd.stardivision.draw"],
  ["sdc", "application/vnd.stardivision.calc"],
  ["sdd", "application/vnd.stardivision.impress"],
  ["sdkd", "application/vnd.solent.sdkm+xml"],
  ["sdkm", "application/vnd.solent.sdkm+xml"],
  ["sdp", "application/sdp"],
  ["sdw", "application/vnd.stardivision.writer"],
  ["sea", "application/octet-stream"],
  ["see", "application/vnd.seemail"],
  ["seed", "application/vnd.fdsn.seed"],
  ["sema", "application/vnd.sema"],
  ["semd", "application/vnd.semd"],
  ["semf", "application/vnd.semf"],
  ["senmlx", "application/senml+xml"],
  ["sensmlx", "application/sensml+xml"],
  ["ser", "application/java-serialized-object"],
  ["setpay", "application/set-payment-initiation"],
  ["setreg", "application/set-registration-initiation"],
  ["sfd-hdstx", "application/vnd.hydrostatix.sof-data"],
  ["sfs", "application/vnd.spotfire.sfs"],
  ["sfv", "text/x-sfv"],
  ["sgi", "image/sgi"],
  ["sgl", "application/vnd.stardivision.writer-global"],
  ["sgm", "text/sgml"],
  ["sgml", "text/sgml"],
  ["sh", "application/x-sh"],
  ["shar", "application/x-shar"],
  ["shex", "text/shex"],
  ["shf", "application/shf+xml"],
  ["shtml", "text/html"],
  ["sid", "image/x-mrsid-image"],
  ["sieve", "application/sieve"],
  ["sig", "application/pgp-signature"],
  ["sil", "audio/silk"],
  ["silo", "model/mesh"],
  ["sis", "application/vnd.symbian.install"],
  ["sisx", "application/vnd.symbian.install"],
  ["sit", "application/x-stuffit"],
  ["sitx", "application/x-stuffitx"],
  ["siv", "application/sieve"],
  ["skd", "application/vnd.koan"],
  ["skm", "application/vnd.koan"],
  ["skp", "application/vnd.koan"],
  ["skt", "application/vnd.koan"],
  ["sldm", "application/vnd.ms-powerpoint.slide.macroenabled.12"],
  ["sldx", "application/vnd.openxmlformats-officedocument.presentationml.slide"],
  ["slim", "text/slim"],
  ["slm", "text/slim"],
  ["sls", "application/route-s-tsid+xml"],
  ["slt", "application/vnd.epson.salt"],
  ["sm", "application/vnd.stepmania.stepchart"],
  ["smf", "application/vnd.stardivision.math"],
  ["smi", "application/smil"],
  ["smil", "application/smil"],
  ["smv", "video/x-smv"],
  ["smzip", "application/vnd.stepmania.package"],
  ["snd", "audio/basic"],
  ["snf", "application/x-font-snf"],
  ["so", "application/octet-stream"],
  ["spc", "application/x-pkcs7-certificates"],
  ["spdx", "text/spdx"],
  ["spf", "application/vnd.yamaha.smaf-phrase"],
  ["spl", "application/x-futuresplash"],
  ["spot", "text/vnd.in3d.spot"],
  ["spp", "application/scvp-vp-response"],
  ["spq", "application/scvp-vp-request"],
  ["spx", "audio/ogg"],
  ["sql", "application/x-sql"],
  ["src", "application/x-wais-source"],
  ["srt", "application/x-subrip"],
  ["sru", "application/sru+xml"],
  ["srx", "application/sparql-results+xml"],
  ["ssdl", "application/ssdl+xml"],
  ["sse", "application/vnd.kodak-descriptor"],
  ["ssf", "application/vnd.epson.ssf"],
  ["ssml", "application/ssml+xml"],
  ["sst", "application/octet-stream"],
  ["st", "application/vnd.sailingtracker.track"],
  ["stc", "application/vnd.sun.xml.calc.template"],
  ["std", "application/vnd.sun.xml.draw.template"],
  ["stf", "application/vnd.wt.stf"],
  ["sti", "application/vnd.sun.xml.impress.template"],
  ["stk", "application/hyperstudio"],
  ["stl", "model/stl"],
  ["stpx", "model/step+xml"],
  ["stpxz", "model/step-xml+zip"],
  ["stpz", "model/step+zip"],
  ["str", "application/vnd.pg.format"],
  ["stw", "application/vnd.sun.xml.writer.template"],
  ["styl", "text/stylus"],
  ["stylus", "text/stylus"],
  ["sub", "text/vnd.dvb.subtitle"],
  ["sus", "application/vnd.sus-calendar"],
  ["susp", "application/vnd.sus-calendar"],
  ["sv4cpio", "application/x-sv4cpio"],
  ["sv4crc", "application/x-sv4crc"],
  ["svc", "application/vnd.dvb.service"],
  ["svd", "application/vnd.svd"],
  ["svg", "image/svg+xml"],
  ["svgz", "image/svg+xml"],
  ["swa", "application/x-director"],
  ["swf", "application/x-shockwave-flash"],
  ["swi", "application/vnd.aristanetworks.swi"],
  ["swidtag", "application/swid+xml"],
  ["sxc", "application/vnd.sun.xml.calc"],
  ["sxd", "application/vnd.sun.xml.draw"],
  ["sxg", "application/vnd.sun.xml.writer.global"],
  ["sxi", "application/vnd.sun.xml.impress"],
  ["sxm", "application/vnd.sun.xml.math"],
  ["sxw", "application/vnd.sun.xml.writer"],
  ["t", "text/troff"],
  ["t3", "application/x-t3vm-image"],
  ["t38", "image/t38"],
  ["taglet", "application/vnd.mynfc"],
  ["tao", "application/vnd.tao.intent-module-archive"],
  ["tap", "image/vnd.tencent.tap"],
  ["tar", "application/x-tar"],
  ["tcap", "application/vnd.3gpp2.tcap"],
  ["tcl", "application/x-tcl"],
  ["td", "application/urc-targetdesc+xml"],
  ["teacher", "application/vnd.smart.teacher"],
  ["tei", "application/tei+xml"],
  ["teicorpus", "application/tei+xml"],
  ["tex", "application/x-tex"],
  ["texi", "application/x-texinfo"],
  ["texinfo", "application/x-texinfo"],
  ["text", "text/plain"],
  ["tfi", "application/thraud+xml"],
  ["tfm", "application/x-tex-tfm"],
  ["tfx", "image/tiff-fx"],
  ["tga", "image/x-tga"],
  ["tgz", "application/x-tar"],
  ["thmx", "application/vnd.ms-officetheme"],
  ["tif", "image/tiff"],
  ["tiff", "image/tiff"],
  ["tk", "application/x-tcl"],
  ["tmo", "application/vnd.tmobile-livetv"],
  ["toml", "application/toml"],
  ["torrent", "application/x-bittorrent"],
  ["tpl", "application/vnd.groove-tool-template"],
  ["tpt", "application/vnd.trid.tpt"],
  ["tr", "text/troff"],
  ["tra", "application/vnd.trueapp"],
  ["trig", "application/trig"],
  ["trm", "application/x-msterminal"],
  ["ts", "video/mp2t"],
  ["tsd", "application/timestamped-data"],
  ["tsv", "text/tab-separated-values"],
  ["ttc", "font/collection"],
  ["ttf", "font/ttf"],
  ["ttl", "text/turtle"],
  ["ttml", "application/ttml+xml"],
  ["twd", "application/vnd.simtech-mindmapper"],
  ["twds", "application/vnd.simtech-mindmapper"],
  ["txd", "application/vnd.genomatix.tuxedo"],
  ["txf", "application/vnd.mobius.txf"],
  ["txt", "text/plain"],
  ["u8dsn", "message/global-delivery-status"],
  ["u8hdr", "message/global-headers"],
  ["u8mdn", "message/global-disposition-notification"],
  ["u8msg", "message/global"],
  ["u32", "application/x-authorware-bin"],
  ["ubj", "application/ubjson"],
  ["udeb", "application/x-debian-package"],
  ["ufd", "application/vnd.ufdl"],
  ["ufdl", "application/vnd.ufdl"],
  ["ulx", "application/x-glulx"],
  ["umj", "application/vnd.umajin"],
  ["unityweb", "application/vnd.unity"],
  ["uoml", "application/vnd.uoml+xml"],
  ["uri", "text/uri-list"],
  ["uris", "text/uri-list"],
  ["urls", "text/uri-list"],
  ["usdz", "model/vnd.usdz+zip"],
  ["ustar", "application/x-ustar"],
  ["utz", "application/vnd.uiq.theme"],
  ["uu", "text/x-uuencode"],
  ["uva", "audio/vnd.dece.audio"],
  ["uvd", "application/vnd.dece.data"],
  ["uvf", "application/vnd.dece.data"],
  ["uvg", "image/vnd.dece.graphic"],
  ["uvh", "video/vnd.dece.hd"],
  ["uvi", "image/vnd.dece.graphic"],
  ["uvm", "video/vnd.dece.mobile"],
  ["uvp", "video/vnd.dece.pd"],
  ["uvs", "video/vnd.dece.sd"],
  ["uvt", "application/vnd.dece.ttml+xml"],
  ["uvu", "video/vnd.uvvu.mp4"],
  ["uvv", "video/vnd.dece.video"],
  ["uvva", "audio/vnd.dece.audio"],
  ["uvvd", "application/vnd.dece.data"],
  ["uvvf", "application/vnd.dece.data"],
  ["uvvg", "image/vnd.dece.graphic"],
  ["uvvh", "video/vnd.dece.hd"],
  ["uvvi", "image/vnd.dece.graphic"],
  ["uvvm", "video/vnd.dece.mobile"],
  ["uvvp", "video/vnd.dece.pd"],
  ["uvvs", "video/vnd.dece.sd"],
  ["uvvt", "application/vnd.dece.ttml+xml"],
  ["uvvu", "video/vnd.uvvu.mp4"],
  ["uvvv", "video/vnd.dece.video"],
  ["uvvx", "application/vnd.dece.unspecified"],
  ["uvvz", "application/vnd.dece.zip"],
  ["uvx", "application/vnd.dece.unspecified"],
  ["uvz", "application/vnd.dece.zip"],
  ["vbox", "application/x-virtualbox-vbox"],
  ["vbox-extpack", "application/x-virtualbox-vbox-extpack"],
  ["vcard", "text/vcard"],
  ["vcd", "application/x-cdlink"],
  ["vcf", "text/x-vcard"],
  ["vcg", "application/vnd.groove-vcard"],
  ["vcs", "text/x-vcalendar"],
  ["vcx", "application/vnd.vcx"],
  ["vdi", "application/x-virtualbox-vdi"],
  ["vds", "model/vnd.sap.vds"],
  ["vhd", "application/x-virtualbox-vhd"],
  ["vis", "application/vnd.visionary"],
  ["viv", "video/vnd.vivo"],
  ["vlc", "application/videolan"],
  ["vmdk", "application/x-virtualbox-vmdk"],
  ["vob", "video/x-ms-vob"],
  ["vor", "application/vnd.stardivision.writer"],
  ["vox", "application/x-authorware-bin"],
  ["vrml", "model/vrml"],
  ["vsd", "application/vnd.visio"],
  ["vsf", "application/vnd.vsf"],
  ["vss", "application/vnd.visio"],
  ["vst", "application/vnd.visio"],
  ["vsw", "application/vnd.visio"],
  ["vtf", "image/vnd.valve.source.texture"],
  ["vtt", "text/vtt"],
  ["vtu", "model/vnd.vtu"],
  ["vxml", "application/voicexml+xml"],
  ["w3d", "application/x-director"],
  ["wad", "application/x-doom"],
  ["wadl", "application/vnd.sun.wadl+xml"],
  ["war", "application/java-archive"],
  ["wasm", "application/wasm"],
  ["wav", "audio/x-wav"],
  ["wax", "audio/x-ms-wax"],
  ["wbmp", "image/vnd.wap.wbmp"],
  ["wbs", "application/vnd.criticaltools.wbs+xml"],
  ["wbxml", "application/wbxml"],
  ["wcm", "application/vnd.ms-works"],
  ["wdb", "application/vnd.ms-works"],
  ["wdp", "image/vnd.ms-photo"],
  ["weba", "audio/webm"],
  ["webapp", "application/x-web-app-manifest+json"],
  ["webm", "video/webm"],
  ["webmanifest", "application/manifest+json"],
  ["webp", "image/webp"],
  ["wg", "application/vnd.pmi.widget"],
  ["wgt", "application/widget"],
  ["wks", "application/vnd.ms-works"],
  ["wm", "video/x-ms-wm"],
  ["wma", "audio/x-ms-wma"],
  ["wmd", "application/x-ms-wmd"],
  ["wmf", "image/wmf"],
  ["wml", "text/vnd.wap.wml"],
  ["wmlc", "application/wmlc"],
  ["wmls", "text/vnd.wap.wmlscript"],
  ["wmlsc", "application/vnd.wap.wmlscriptc"],
  ["wmv", "video/x-ms-wmv"],
  ["wmx", "video/x-ms-wmx"],
  ["wmz", "application/x-msmetafile"],
  ["woff", "font/woff"],
  ["woff2", "font/woff2"],
  ["word", "application/msword"],
  ["wpd", "application/vnd.wordperfect"],
  ["wpl", "application/vnd.ms-wpl"],
  ["wps", "application/vnd.ms-works"],
  ["wqd", "application/vnd.wqd"],
  ["wri", "application/x-mswrite"],
  ["wrl", "model/vrml"],
  ["wsc", "message/vnd.wfa.wsc"],
  ["wsdl", "application/wsdl+xml"],
  ["wspolicy", "application/wspolicy+xml"],
  ["wtb", "application/vnd.webturbo"],
  ["wvx", "video/x-ms-wvx"],
  ["x3d", "model/x3d+xml"],
  ["x3db", "model/x3d+fastinfoset"],
  ["x3dbz", "model/x3d+binary"],
  ["x3dv", "model/x3d-vrml"],
  ["x3dvz", "model/x3d+vrml"],
  ["x3dz", "model/x3d+xml"],
  ["x32", "application/x-authorware-bin"],
  ["x_b", "model/vnd.parasolid.transmit.binary"],
  ["x_t", "model/vnd.parasolid.transmit.text"],
  ["xaml", "application/xaml+xml"],
  ["xap", "application/x-silverlight-app"],
  ["xar", "application/vnd.xara"],
  ["xav", "application/xcap-att+xml"],
  ["xbap", "application/x-ms-xbap"],
  ["xbd", "application/vnd.fujixerox.docuworks.binder"],
  ["xbm", "image/x-xbitmap"],
  ["xca", "application/xcap-caps+xml"],
  ["xcs", "application/calendar+xml"],
  ["xdf", "application/xcap-diff+xml"],
  ["xdm", "application/vnd.syncml.dm+xml"],
  ["xdp", "application/vnd.adobe.xdp+xml"],
  ["xdssc", "application/dssc+xml"],
  ["xdw", "application/vnd.fujixerox.docuworks"],
  ["xel", "application/xcap-el+xml"],
  ["xenc", "application/xenc+xml"],
  ["xer", "application/patch-ops-error+xml"],
  ["xfdf", "application/vnd.adobe.xfdf"],
  ["xfdl", "application/vnd.xfdl"],
  ["xht", "application/xhtml+xml"],
  ["xhtml", "application/xhtml+xml"],
  ["xhvml", "application/xv+xml"],
  ["xif", "image/vnd.xiff"],
  ["xl", "application/excel"],
  ["xla", "application/vnd.ms-excel"],
  ["xlam", "application/vnd.ms-excel.addin.macroEnabled.12"],
  ["xlc", "application/vnd.ms-excel"],
  ["xlf", "application/xliff+xml"],
  ["xlm", "application/vnd.ms-excel"],
  ["xls", "application/vnd.ms-excel"],
  ["xlsb", "application/vnd.ms-excel.sheet.binary.macroEnabled.12"],
  ["xlsm", "application/vnd.ms-excel.sheet.macroEnabled.12"],
  ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  ["xlt", "application/vnd.ms-excel"],
  ["xltm", "application/vnd.ms-excel.template.macroEnabled.12"],
  ["xltx", "application/vnd.openxmlformats-officedocument.spreadsheetml.template"],
  ["xlw", "application/vnd.ms-excel"],
  ["xm", "audio/xm"],
  ["xml", "application/xml"],
  ["xns", "application/xcap-ns+xml"],
  ["xo", "application/vnd.olpc-sugar"],
  ["xop", "application/xop+xml"],
  ["xpi", "application/x-xpinstall"],
  ["xpl", "application/xproc+xml"],
  ["xpm", "image/x-xpixmap"],
  ["xpr", "application/vnd.is-xpr"],
  ["xps", "application/vnd.ms-xpsdocument"],
  ["xpw", "application/vnd.intercon.formnet"],
  ["xpx", "application/vnd.intercon.formnet"],
  ["xsd", "application/xml"],
  ["xsl", "application/xml"],
  ["xslt", "application/xslt+xml"],
  ["xsm", "application/vnd.syncml+xml"],
  ["xspf", "application/xspf+xml"],
  ["xul", "application/vnd.mozilla.xul+xml"],
  ["xvm", "application/xv+xml"],
  ["xvml", "application/xv+xml"],
  ["xwd", "image/x-xwindowdump"],
  ["xyz", "chemical/x-xyz"],
  ["xz", "application/x-xz"],
  ["yaml", "text/yaml"],
  ["yang", "application/yang"],
  ["yin", "application/yin+xml"],
  ["yml", "text/yaml"],
  ["ymp", "text/x-suse-ymp"],
  ["z", "application/x-compress"],
  ["z1", "application/x-zmachine"],
  ["z2", "application/x-zmachine"],
  ["z3", "application/x-zmachine"],
  ["z4", "application/x-zmachine"],
  ["z5", "application/x-zmachine"],
  ["z6", "application/x-zmachine"],
  ["z7", "application/x-zmachine"],
  ["z8", "application/x-zmachine"],
  ["zaz", "application/vnd.zzazz.deck+xml"],
  ["zip", "application/zip"],
  ["zir", "application/vnd.zul"],
  ["zirz", "application/vnd.zul"],
  ["zmm", "application/vnd.handheld-entertainment+xml"],
  ["zsh", "text/x-scriptzsh"]
]);
function Ne(e, t, a) {
  const n = $r(e), { webkitRelativePath: r } = e, o = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof n.path != "string" && Ft(n, "path", o), Ft(n, "relativePath", o), n;
}
function $r(e) {
  const { name: t } = e;
  if (t && t.lastIndexOf(".") !== -1 && !e.type) {
    const n = t.split(".").pop().toLowerCase(), r = Lr.get(n);
    r && Object.defineProperty(e, "type", {
      value: r,
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  return e;
}
function Ft(e, t, a) {
  Object.defineProperty(e, t, {
    value: a,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Fr = [
  // Thumbnail cache files for macOS and Windows
  ".DS_Store",
  // macOs
  "Thumbs.db"
  // Windows
];
function qr(e) {
  return we(this, void 0, void 0, function* () {
    return ze(e) && Br(e.dataTransfer) ? Kr(e.dataTransfer, e.type) : Wr(e) ? Ur(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Hr(e) : [];
  });
}
function Br(e) {
  return ze(e);
}
function Wr(e) {
  return ze(e) && ze(e.target);
}
function ze(e) {
  return typeof e == "object" && e !== null;
}
function Ur(e) {
  return pt(e.target.files).map((t) => Ne(t));
}
function Hr(e) {
  return we(this, void 0, void 0, function* () {
    return (yield Promise.all(e.map((a) => a.getFile()))).map((a) => Ne(a));
  });
}
function Kr(e, t) {
  return we(this, void 0, void 0, function* () {
    if (e.items) {
      const a = pt(e.items).filter((r) => r.kind === "file");
      if (t !== "drop")
        return a;
      const n = yield Promise.all(a.map(Yr));
      return qt(ga(n));
    }
    return qt(pt(e.files).map((a) => Ne(a)));
  });
}
function qt(e) {
  return e.filter((t) => Fr.indexOf(t.name) === -1);
}
function pt(e) {
  if (e === null)
    return [];
  const t = [];
  for (let a = 0; a < e.length; a++) {
    const n = e[a];
    t.push(n);
  }
  return t;
}
function Yr(e) {
  if (typeof e.webkitGetAsEntry != "function")
    return Bt(e);
  const t = e.webkitGetAsEntry();
  return t && t.isDirectory ? ba(t) : Bt(e, t);
}
function ga(e) {
  return e.reduce((t, a) => [
    ...t,
    ...Array.isArray(a) ? ga(a) : [a]
  ], []);
}
function Bt(e, t) {
  return we(this, void 0, void 0, function* () {
    var a;
    if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") {
      const o = yield e.getAsFileSystemHandle();
      if (o === null)
        throw new Error(`${e} is not a File`);
      if (o !== void 0) {
        const l = yield o.getFile();
        return l.handle = o, Ne(l);
      }
    }
    const n = e.getAsFile();
    if (!n)
      throw new Error(`${e} is not a File`);
    return Ne(n, (a = t == null ? void 0 : t.fullPath) !== null && a !== void 0 ? a : void 0);
  });
}
function Vr(e) {
  return we(this, void 0, void 0, function* () {
    return e.isDirectory ? ba(e) : Gr(e);
  });
}
function ba(e) {
  const t = e.createReader();
  return new Promise((a, n) => {
    const r = [];
    function o() {
      t.readEntries((l) => we(this, void 0, void 0, function* () {
        if (l.length) {
          const s = Promise.all(l.map(Vr));
          r.push(s), o();
        } else
          try {
            const s = yield Promise.all(r);
            a(s);
          } catch (s) {
            n(s);
          }
      }), (l) => {
        n(l);
      });
    }
    o();
  });
}
function Gr(e) {
  return we(this, void 0, void 0, function* () {
    return new Promise((t, a) => {
      e.file((n) => {
        const r = Ne(n, e.fullPath);
        t(r);
      }, (n) => {
        a(n);
      });
    });
  });
}
var nt = function(e, t) {
  if (e && t) {
    var a = Array.isArray(t) ? t : t.split(",");
    if (a.length === 0)
      return !0;
    var n = e.name || "", r = (e.type || "").toLowerCase(), o = r.replace(/\/.*$/, "");
    return a.some(function(l) {
      var s = l.trim().toLowerCase();
      return s.charAt(0) === "." ? n.toLowerCase().endsWith(s) : s.endsWith("/*") ? o === s.replace(/\/.*$/, "") : r === s;
    });
  }
  return !0;
};
function Wt(e) {
  return Jr(e) || Zr(e) || wa(e) || Qr();
}
function Qr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Zr(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Jr(e) {
  if (Array.isArray(e)) return dt(e);
}
function Ut(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function Ht(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ut(Object(a), !0).forEach(function(n) {
      ya(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Ut(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function ya(e, t, a) {
  return t in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function De(e, t) {
  return to(e) || eo(e, t) || wa(e, t) || Xr();
}
function Xr() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wa(e, t) {
  if (e) {
    if (typeof e == "string") return dt(e, t);
    var a = Object.prototype.toString.call(e).slice(8, -1);
    if (a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set") return Array.from(e);
    if (a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)) return dt(e, t);
  }
}
function dt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, n = new Array(t); a < t; a++)
    n[a] = e[a];
  return n;
}
function eo(e, t) {
  var a = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (a != null) {
    var n = [], r = !0, o = !1, l, s;
    try {
      for (a = a.call(e); !(r = (l = a.next()).done) && (n.push(l.value), !(t && n.length === t)); r = !0)
        ;
    } catch (p) {
      o = !0, s = p;
    } finally {
      try {
        !r && a.return != null && a.return();
      } finally {
        if (o) throw s;
      }
    }
    return n;
  }
}
function to(e) {
  if (Array.isArray(e)) return e;
}
var ao = typeof nt == "function" ? nt : nt.default, no = "file-invalid-type", io = "file-too-large", ro = "file-too-small", oo = "too-many-files", lo = function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", a = t.split(","), n = a.length > 1 ? "one of ".concat(a.join(", ")) : a[0];
  return {
    code: no,
    message: "File type must be ".concat(n)
  };
}, Kt = function(t) {
  return {
    code: io,
    message: "File is larger than ".concat(t, " ").concat(t === 1 ? "byte" : "bytes")
  };
}, Yt = function(t) {
  return {
    code: ro,
    message: "File is smaller than ".concat(t, " ").concat(t === 1 ? "byte" : "bytes")
  };
}, so = {
  code: oo,
  message: "Too many files"
};
function co(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function ka(e, t) {
  var a = e.type === "application/x-moz-file" || ao(e, t) || co(e);
  return [a, a ? null : lo(t)];
}
function Na(e, t, a) {
  if (ye(e.size))
    if (ye(t) && ye(a)) {
      if (e.size > a) return [!1, Kt(a)];
      if (e.size < t) return [!1, Yt(t)];
    } else {
      if (ye(t) && e.size < t) return [!1, Yt(t)];
      if (ye(a) && e.size > a) return [!1, Kt(a)];
    }
  return [!0, null];
}
function ye(e) {
  return e != null;
}
function po(e) {
  var t = e.files, a = e.accept, n = e.minSize, r = e.maxSize, o = e.multiple, l = e.maxFiles, s = e.validator;
  return !o && t.length > 1 || o && l >= 1 && t.length > l ? !1 : t.every(function(p) {
    var d = ka(p, a), c = De(d, 1), m = c[0], g = Na(p, n, r), f = De(g, 1), j = f[0], A = s ? s(p) : null;
    return m && j && !A;
  });
}
function Le(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function _e(e) {
  return e.dataTransfer ? Array.prototype.some.call(e.dataTransfer.types, function(t) {
    return t === "Files" || t === "application/x-moz-file";
  }) : !!e.target && !!e.target.files;
}
function Vt(e) {
  e.preventDefault();
}
function uo(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function mo(e) {
  return e.indexOf("Edge/") !== -1;
}
function fo() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window.navigator.userAgent;
  return uo(e) || mo(e);
}
function ve() {
  for (var e = arguments.length, t = new Array(e), a = 0; a < e; a++)
    t[a] = arguments[a];
  return function(n) {
    for (var r = arguments.length, o = new Array(r > 1 ? r - 1 : 0), l = 1; l < r; l++)
      o[l - 1] = arguments[l];
    return t.some(function(s) {
      return !Le(n) && s && s.apply(void 0, [n].concat(o)), Le(n);
    });
  };
}
function xo() {
  return "showOpenFilePicker" in window;
}
function vo(e) {
  if (ye(e)) {
    var t = Object.entries(e).filter(function(a) {
      var n = De(a, 2), r = n[0], o = n[1], l = !0;
      return Ea(r) || (console.warn('Skipped "'.concat(r, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), l = !1), (!Array.isArray(o) || !o.every(ja)) && (console.warn('Skipped "'.concat(r, '" because an invalid file extension was provided.')), l = !1), l;
    }).reduce(function(a, n) {
      var r = De(n, 2), o = r[0], l = r[1];
      return Ht(Ht({}, a), {}, ya({}, o, l));
    }, {});
    return [{
      // description is required due to https://crbug.com/1264708
      description: "Files",
      accept: t
    }];
  }
  return e;
}
function ho(e) {
  if (ye(e))
    return Object.entries(e).reduce(function(t, a) {
      var n = De(a, 2), r = n[0], o = n[1];
      return [].concat(Wt(t), [r], Wt(o));
    }, []).filter(function(t) {
      return Ea(t) || ja(t);
    }).join(",");
}
function go(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function bo(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function Ea(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function ja(e) {
  return /^.*\.[\w]+$/.test(e);
}
var yo = ["children"], wo = ["open"], ko = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"], No = ["refKey", "onChange", "onClick"];
function Gt(e) {
  return Co(e) || jo(e) || Ca(e) || Eo();
}
function Eo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function jo(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Co(e) {
  if (Array.isArray(e)) return ut(e);
}
function it(e, t) {
  return Ao(e) || _o(e, t) || Ca(e, t) || So();
}
function So() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ca(e, t) {
  if (e) {
    if (typeof e == "string") return ut(e, t);
    var a = Object.prototype.toString.call(e).slice(8, -1);
    if (a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set") return Array.from(e);
    if (a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)) return ut(e, t);
  }
}
function ut(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, n = new Array(t); a < t; a++)
    n[a] = e[a];
  return n;
}
function _o(e, t) {
  var a = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (a != null) {
    var n = [], r = !0, o = !1, l, s;
    try {
      for (a = a.call(e); !(r = (l = a.next()).done) && (n.push(l.value), !(t && n.length === t)); r = !0)
        ;
    } catch (p) {
      o = !0, s = p;
    } finally {
      try {
        !r && a.return != null && a.return();
      } finally {
        if (o) throw s;
      }
    }
    return n;
  }
}
function Ao(e) {
  if (Array.isArray(e)) return e;
}
function Qt(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function le(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Qt(Object(a), !0).forEach(function(n) {
      mt(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Qt(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function mt(e, t, a) {
  return t in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function $e(e, t) {
  if (e == null) return {};
  var a = Do(e, t), n, r;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++)
      n = o[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (a[n] = e[n]);
  }
  return a;
}
function Do(e, t) {
  if (e == null) return {};
  var a = {}, n = Object.keys(e), r, o;
  for (o = 0; o < n.length; o++)
    r = n[o], !(t.indexOf(r) >= 0) && (a[r] = e[r]);
  return a;
}
var yt = /* @__PURE__ */ X(function(e, t) {
  var a = e.children, n = $e(e, yo), r = _a(n), o = r.open, l = $e(r, wo);
  return Ma(t, function() {
    return {
      open: o
    };
  }, [o]), /* @__PURE__ */ Pa.createElement(za, null, a(le(le({}, l), {}, {
    open: o
  })));
});
yt.displayName = "Dropzone";
var Sa = {
  disabled: !1,
  getFilesFromEvent: qr,
  maxSize: 1 / 0,
  minSize: 0,
  multiple: !0,
  maxFiles: 0,
  preventDropOnDocument: !0,
  noClick: !1,
  noKeyboard: !1,
  noDrag: !1,
  noDragEventsBubbling: !1,
  validator: null,
  useFsAccessApi: !1,
  autoFocus: !1
};
yt.defaultProps = Sa;
yt.propTypes = {
  /**
   * Render function that exposes the dropzone state and prop getter fns
   *
   * @param {object} params
   * @param {Function} params.getRootProps Returns the props you should apply to the root drop container you render
   * @param {Function} params.getInputProps Returns the props you should apply to hidden file input you render
   * @param {Function} params.open Open the native file selection dialog
   * @param {boolean} params.isFocused Dropzone area is in focus
   * @param {boolean} params.isFileDialogActive File dialog is opened
   * @param {boolean} params.isDragActive Active drag is in progress
   * @param {boolean} params.isDragAccept Dragged files are accepted
   * @param {boolean} params.isDragReject Some dragged files are rejected
   * @param {boolean} params.isDragGlobal Files are being dragged anywhere on the document
   * @param {File[]} params.acceptedFiles Accepted files
   * @param {FileRejection[]} params.fileRejections Rejected files and why they were rejected
   */
  children: oe.func,
  /**
   * Set accepted file types.
   * Checkout https://developer.mozilla.org/en-US/docs/Web/API/window/showOpenFilePicker types option for more information.
   * Keep in mind that mime type determination is not reliable across platforms. CSV files,
   * for example, are reported as text/plain under macOS but as application/vnd.ms-excel under
   * Windows. In some cases there might not be a mime type set at all (https://github.com/react-dropzone/react-dropzone/issues/276).
   */
  accept: oe.objectOf(oe.arrayOf(oe.string)),
  /**
   * Allow drag 'n' drop (or selection from the file dialog) of multiple files
   */
  multiple: oe.bool,
  /**
   * If false, allow dropped items to take over the current browser window
   */
  preventDropOnDocument: oe.bool,
  /**
   * If true, disables click to open the native file selection dialog
   */
  noClick: oe.bool,
  /**
   * If true, disables SPACE/ENTER to open the native file selection dialog.
   * Note that it also stops tracking the focus state.
   */
  noKeyboard: oe.bool,
  /**
   * If true, disables drag 'n' drop
   */
  noDrag: oe.bool,
  /**
   * If true, stops drag event propagation to parents
   */
  noDragEventsBubbling: oe.bool,
  /**
   * Minimum file size (in bytes)
   */
  minSize: oe.number,
  /**
   * Maximum file size (in bytes)
   */
  maxSize: oe.number,
  /**
   * Maximum accepted number of files
   * The default value is 0 which means there is no limitation to how many files are accepted.
   */
  maxFiles: oe.number,
  /**
   * Enable/disable the dropzone
   */
  disabled: oe.bool,
  /**
   * Use this to provide a custom file aggregator
   *
   * @param {(DragEvent|Event|Array<FileSystemFileHandle>)} event A drag event or input change event (if files were selected via the file dialog)
   */
  getFilesFromEvent: oe.func,
  /**
   * Cb for when closing the file dialog with no selection
   */
  onFileDialogCancel: oe.func,
  /**
   * Cb for when opening the file dialog
   */
  onFileDialogOpen: oe.func,
  /**
   * Set to true to use the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API
   * to open the file picker instead of using an `<input type="file">` click event.
   */
  useFsAccessApi: oe.bool,
  /**
   * Set to true to focus the root element on render
   */
  autoFocus: oe.bool,
  /**
   * Cb for when the `dragenter` event occurs.
   *
   * @param {DragEvent} event
   */
  onDragEnter: oe.func,
  /**
   * Cb for when the `dragleave` event occurs
   *
   * @param {DragEvent} event
   */
  onDragLeave: oe.func,
  /**
   * Cb for when the `dragover` event occurs
   *
   * @param {DragEvent} event
   */
  onDragOver: oe.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that this callback is invoked after the `getFilesFromEvent` callback is done.
   *
   * Files are accepted or rejected based on the `accept`, `multiple`, `minSize` and `maxSize` props.
   * `accept` must be a valid [MIME type](http://www.iana.org/assignments/media-types/media-types.xhtml) according to [input element specification](https://www.w3.org/wiki/HTML/Elements/input/file) or a valid file extension.
   * If `multiple` is set to false and additional files are dropped,
   * all files besides the first will be rejected.
   * Any file which does not have a size in the [`minSize`, `maxSize`] range, will be rejected as well.
   *
   * Note that the `onDrop` callback will always be invoked regardless if the dropped files were accepted or rejected.
   * If you'd like to react to a specific scenario, use the `onDropAccepted`/`onDropRejected` props.
   *
   * `onDrop` will provide you with an array of [File](https://developer.mozilla.org/en-US/docs/Web/API/File) objects which you can then process and send to a server.
   * For example, with [SuperAgent](https://github.com/visionmedia/superagent) as a http/ajax library:
   *
   * ```js
   * function onDrop(acceptedFiles) {
   *   const req = request.post('/upload')
   *   acceptedFiles.forEach(file => {
   *     req.attach(file.name, file)
   *   })
   *   req.end(callback)
   * }
   * ```
   *
   * @param {File[]} acceptedFiles
   * @param {FileRejection[]} fileRejections
   * @param {(DragEvent|Event)} event A drag event or input change event (if files were selected via the file dialog)
   */
  onDrop: oe.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that if no files are accepted, this callback is not invoked.
   *
   * @param {File[]} files
   * @param {(DragEvent|Event)} event
   */
  onDropAccepted: oe.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that if no files are rejected, this callback is not invoked.
   *
   * @param {FileRejection[]} fileRejections
   * @param {(DragEvent|Event)} event
   */
  onDropRejected: oe.func,
  /**
   * Cb for when there's some error from any of the promises.
   *
   * @param {Error} error
   */
  onError: oe.func,
  /**
   * Custom validation function. It must return null if there's no errors.
   * @param {File} file
   * @returns {FileError|FileError[]|null}
   */
  validator: oe.func
};
var ft = {
  isFocused: !1,
  isFileDialogActive: !1,
  isDragActive: !1,
  isDragAccept: !1,
  isDragReject: !1,
  isDragGlobal: !1,
  acceptedFiles: [],
  fileRejections: []
};
function _a() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = le(le({}, Sa), e), a = t.accept, n = t.disabled, r = t.getFilesFromEvent, o = t.maxSize, l = t.minSize, s = t.multiple, p = t.maxFiles, d = t.onDragEnter, c = t.onDragLeave, m = t.onDragOver, g = t.onDrop, f = t.onDropAccepted, j = t.onDropRejected, A = t.onFileDialogCancel, R = t.onFileDialogOpen, k = t.useFsAccessApi, w = t.autoFocus, _ = t.preventDropOnDocument, b = t.noClick, u = t.noKeyboard, y = t.noDrag, I = t.noDragEventsBubbling, Q = t.onError, q = t.validator, E = he(function() {
    return ho(a);
  }, [a]), P = he(function() {
    return vo(a);
  }, [a]), V = he(function() {
    return typeof R == "function" ? R : Zt;
  }, [R]), Y = he(function() {
    return typeof A == "function" ? A : Zt;
  }, [A]), $ = ce(null), L = ce(null), Z = Ia(To, ft), J = it(Z, 2), te = J[0], B = J[1], x = te.isFocused, C = te.isFileDialogActive, z = ce(typeof window < "u" && window.isSecureContext && k && xo()), F = function() {
    !z.current && C && setTimeout(function() {
      if (L.current) {
        var H = L.current.files;
        H.length || (B({
          type: "closeDialog"
        }), Y());
      }
    }, 300);
  };
  ue(function() {
    return window.addEventListener("focus", F, !1), function() {
      window.removeEventListener("focus", F, !1);
    };
  }, [L, C, Y, z]);
  var W = ce([]), G = ce([]), S = function(H) {
    $.current && $.current.contains(H.target) || (H.preventDefault(), W.current = []);
  };
  ue(function() {
    return _ && (document.addEventListener("dragover", Vt, !1), document.addEventListener("drop", S, !1)), function() {
      _ && (document.removeEventListener("dragover", Vt), document.removeEventListener("drop", S));
    };
  }, [$, _]), ue(function() {
    var O = function(xe) {
      G.current = [].concat(Gt(G.current), [xe.target]), _e(xe) && B({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, H = function(xe) {
      G.current = G.current.filter(function(ge) {
        return ge !== xe.target && ge !== null;
      }), !(G.current.length > 0) && B({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, se = function() {
      G.current = [], B({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, pe = function() {
      G.current = [], B({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", O, !1), document.addEventListener("dragleave", H, !1), document.addEventListener("dragend", se, !1), document.addEventListener("drop", pe, !1), function() {
      document.removeEventListener("dragenter", O), document.removeEventListener("dragleave", H), document.removeEventListener("dragend", se), document.removeEventListener("drop", pe);
    };
  }, [$]), ue(function() {
    return !n && w && $.current && $.current.focus(), function() {
    };
  }, [$, w, n]);
  var D = K(function(O) {
    Q ? Q(O) : console.error(O);
  }, [Q]), U = K(function(O) {
    O.preventDefault(), O.persist(), Oe(O), W.current = [].concat(Gt(W.current), [O.target]), _e(O) && Promise.resolve(r(O)).then(function(H) {
      if (!(Le(O) && !I)) {
        var se = H.length, pe = se > 0 && po({
          files: H,
          accept: E,
          minSize: l,
          maxSize: o,
          multiple: s,
          maxFiles: p,
          validator: q
        }), me = se > 0 && !pe;
        B({
          isDragAccept: pe,
          isDragReject: me,
          isDragActive: !0,
          type: "setDraggedFiles"
        }), d && d(O);
      }
    }).catch(function(H) {
      return D(H);
    });
  }, [r, d, D, I, E, l, o, s, p, q]), N = K(function(O) {
    O.preventDefault(), O.persist(), Oe(O);
    var H = _e(O);
    if (H && O.dataTransfer)
      try {
        O.dataTransfer.dropEffect = "copy";
      } catch {
      }
    return H && m && m(O), !1;
  }, [m, I]), M = K(function(O) {
    O.preventDefault(), O.persist(), Oe(O);
    var H = W.current.filter(function(pe) {
      return $.current && $.current.contains(pe);
    }), se = H.indexOf(O.target);
    se !== -1 && H.splice(se, 1), W.current = H, !(H.length > 0) && (B({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1
    }), _e(O) && c && c(O));
  }, [$, c, I]), ae = K(function(O, H) {
    var se = [], pe = [];
    O.forEach(function(me) {
      var xe = ka(me, E), ge = it(xe, 2), We = ge[0], Ue = ge[1], He = Na(me, l, o), Pe = it(He, 2), Ke = Pe[0], Ye = Pe[1], Ve = q ? q(me) : null;
      if (We && Ke && !Ve)
        se.push(me);
      else {
        var Ge = [Ue, Ye];
        Ve && (Ge = Ge.concat(Ve)), pe.push({
          file: me,
          errors: Ge.filter(function(Oa) {
            return Oa;
          })
        });
      }
    }), (!s && se.length > 1 || s && p >= 1 && se.length > p) && (se.forEach(function(me) {
      pe.push({
        file: me,
        errors: [so]
      });
    }), se.splice(0)), B({
      acceptedFiles: se,
      fileRejections: pe,
      isDragReject: pe.length > 0,
      type: "setFiles"
    }), g && g(se, pe, H), pe.length > 0 && j && j(pe, H), se.length > 0 && f && f(se, H);
  }, [B, s, E, l, o, p, g, f, j, q]), T = K(function(O) {
    O.preventDefault(), O.persist(), Oe(O), W.current = [], _e(O) && Promise.resolve(r(O)).then(function(H) {
      Le(O) && !I || ae(H, O);
    }).catch(function(H) {
      return D(H);
    }), B({
      type: "reset"
    });
  }, [r, ae, D, I]), de = K(function() {
    if (z.current) {
      B({
        type: "openDialog"
      }), V();
      var O = {
        multiple: s,
        types: P
      };
      window.showOpenFilePicker(O).then(function(H) {
        return r(H);
      }).then(function(H) {
        ae(H, null), B({
          type: "closeDialog"
        });
      }).catch(function(H) {
        go(H) ? (Y(H), B({
          type: "closeDialog"
        })) : bo(H) ? (z.current = !1, L.current ? (L.current.value = null, L.current.click()) : D(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : D(H);
      });
      return;
    }
    L.current && (B({
      type: "openDialog"
    }), V(), L.current.value = null, L.current.click());
  }, [B, V, Y, k, ae, D, P, s]), be = K(function(O) {
    !$.current || !$.current.isEqualNode(O.target) || (O.key === " " || O.key === "Enter" || O.keyCode === 32 || O.keyCode === 13) && (O.preventDefault(), de());
  }, [$, de]), Ce = K(function() {
    B({
      type: "focus"
    });
  }, []), wt = K(function() {
    B({
      type: "blur"
    });
  }, []), kt = K(function() {
    b || (fo() ? setTimeout(de, 0) : de());
  }, [b, de]), ke = function(H) {
    return n ? null : H;
  }, Be = function(H) {
    return u ? null : ke(H);
  }, Te = function(H) {
    return y ? null : ke(H);
  }, Oe = function(H) {
    I && H.stopPropagation();
  }, Aa = he(function() {
    return function() {
      var O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, H = O.refKey, se = H === void 0 ? "ref" : H, pe = O.role, me = O.onKeyDown, xe = O.onFocus, ge = O.onBlur, We = O.onClick, Ue = O.onDragEnter, He = O.onDragOver, Pe = O.onDragLeave, Ke = O.onDrop, Ye = $e(O, ko);
      return le(le(mt({
        onKeyDown: Be(ve(me, be)),
        onFocus: Be(ve(xe, Ce)),
        onBlur: Be(ve(ge, wt)),
        onClick: ke(ve(We, kt)),
        onDragEnter: Te(ve(Ue, U)),
        onDragOver: Te(ve(He, N)),
        onDragLeave: Te(ve(Pe, M)),
        onDrop: Te(ve(Ke, T)),
        role: typeof pe == "string" && pe !== "" ? pe : "presentation"
      }, se, $), !n && !u ? {
        tabIndex: 0
      } : {}), Ye);
    };
  }, [$, be, Ce, wt, kt, U, N, M, T, u, y, n]), Da = K(function(O) {
    O.stopPropagation();
  }, []), Ta = he(function() {
    return function() {
      var O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, H = O.refKey, se = H === void 0 ? "ref" : H, pe = O.onChange, me = O.onClick, xe = $e(O, No), ge = mt({
        accept: E,
        multiple: s,
        type: "file",
        style: {
          border: 0,
          clip: "rect(0, 0, 0, 0)",
          clipPath: "inset(50%)",
          height: "1px",
          margin: "0 -1px -1px 0",
          overflow: "hidden",
          padding: 0,
          position: "absolute",
          width: "1px",
          whiteSpace: "nowrap"
        },
        onChange: ke(ve(pe, T)),
        onClick: ke(ve(me, Da)),
        tabIndex: -1
      }, se, L);
      return le(le({}, ge), xe);
    };
  }, [L, a, s, T, n]);
  return le(le({}, te), {}, {
    isFocused: x && !n,
    getRootProps: Aa,
    getInputProps: Ta,
    rootRef: $,
    inputRef: L,
    open: ke(de)
  });
}
function To(e, t) {
  switch (t.type) {
    case "focus":
      return le(le({}, e), {}, {
        isFocused: !0
      });
    case "blur":
      return le(le({}, e), {}, {
        isFocused: !1
      });
    case "openDialog":
      return le(le({}, ft), {}, {
        isFileDialogActive: !0
      });
    case "closeDialog":
      return le(le({}, e), {}, {
        isFileDialogActive: !1
      });
    case "setDraggedFiles":
      return le(le({}, e), {}, {
        isDragActive: t.isDragActive,
        isDragAccept: t.isDragAccept,
        isDragReject: t.isDragReject
      });
    case "setFiles":
      return le(le({}, e), {}, {
        acceptedFiles: t.acceptedFiles,
        fileRejections: t.fileRejections,
        isDragReject: t.isDragReject
      });
    case "setDragGlobal":
      return le(le({}, e), {}, {
        isDragGlobal: t.isDragGlobal
      });
    case "reset":
      return le({}, ft);
    default:
      return e;
  }
}
function Zt() {
}
const Oo = (e) => e.startsWith("image/") ? Nn : e.startsWith("video/") ? Hn : e.startsWith("audio/") ? Ln : e.includes("pdf") || e.includes("document") ? xn : hn, Jt = (e) => {
  if (e === 0) return "0 Bytes";
  const t = 1024, a = ["Bytes", "KB", "MB", "GB"], n = Math.floor(Math.log(e) / Math.log(t));
  return parseFloat((e / Math.pow(t, n)).toFixed(2)) + " " + a[n];
};
function qo({
  onFilesAccepted: e,
  onFilesRejected: t,
  accept: a = { "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"] },
  maxFiles: n = 5,
  maxSize: r = 5 * 1024 * 1024,
  // 5MB
  multiple: o = !0,
  disabled: l = !1,
  className: s,
  showPreview: p = !0
}) {
  const [d, c] = re([]), [m, g] = re([]), f = K(
    (_, b) => {
      if (_.length > 0) {
        const u = o ? [...d, ..._] : _;
        if (c(u), e(u), p) {
          const y = _.filter((I) => I.type.startsWith("image/")).map((I) => ({
            file: I,
            url: URL.createObjectURL(I)
          }));
          g((I) => o ? [...I, ...y] : y);
        }
      }
      b.length > 0 && t && t(b);
    },
    [d, o, e, t, p]
  ), j = (_) => {
    const b = d.filter((y) => y !== _);
    c(b), e(b);
    const u = m.find((y) => y.file === _);
    u && (URL.revokeObjectURL(u.url), g((y) => y.filter((I) => I.file !== _)));
  }, { getRootProps: A, getInputProps: R, isDragActive: k, isDragReject: w } = _a({
    onDrop: f,
    accept: a,
    maxFiles: n,
    maxSize: r,
    multiple: o,
    disabled: l
  });
  return /* @__PURE__ */ v("div", { className: h("space-y-4", s), children: [
    /* @__PURE__ */ v(
      "div",
      {
        ...A(),
        className: h(
          "flex flex-col items-center justify-center px-6 py-8 border border-dashed rounded-[14px] cursor-pointer text-center",
          "transition-colors duration-150 ease-out",
          "bg-[#FAF9FD]",
          "border-[#B9B3D6] hover:border-primary hover:bg-primary-soft",
          k && !w && "border-primary bg-primary-soft",
          w && "border-error bg-error-soft",
          l && "opacity-50 cursor-not-allowed"
        ),
        children: [
          /* @__PURE__ */ i("input", { ...R() }),
          /* @__PURE__ */ i(
            "div",
            {
              className: h(
                "w-12 h-12 mb-3 rounded-xl flex items-center justify-center",
                "bg-primary-soft",
                "transition-colors duration-150",
                k && "bg-white"
              ),
              children: /* @__PURE__ */ i(
                Wn,
                {
                  className: h(
                    "w-6 h-6 text-primary-ink",
                    k && "motion-safe:animate-bounce"
                  )
                }
              )
            }
          ),
          /* @__PURE__ */ i("p", { className: "font-display text-[15px] font-extrabold text-neutral-800 mb-0.5", children: k ? w ? "Archivo no permitido" : "Suelta los archivos aquí" : "Arrastra archivos aquí" }),
          /* @__PURE__ */ i("p", { className: "text-[13px] text-neutral-600 mb-2", children: "o haz clic para seleccionar" }),
          /* @__PURE__ */ v("p", { className: "text-2xs text-neutral-500", children: [
            "PNG, JPG hasta ",
            Jt(r)
          ] })
        ]
      }
    ),
    d.length > 0 && /* @__PURE__ */ v("div", { className: "space-y-2", children: [
      /* @__PURE__ */ v("p", { className: "text-xs font-semibold text-neutral-600", children: [
        "Archivos seleccionados (",
        d.length,
        ")"
      ] }),
      /* @__PURE__ */ i("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: d.map((_, b) => {
        const u = Oo(_.type), y = m.find((I) => I.file === _);
        return /* @__PURE__ */ v(
          "div",
          {
            className: h(
              "group flex items-center gap-3 p-3 bg-white border border-neutral-200 rounded-xl shadow-card",
              "transition-all duration-200",
              "hover:shadow-card-hover hover:border-primary-line"
            ),
            children: [
              y ? /* @__PURE__ */ i("div", { className: "w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-100", children: /* @__PURE__ */ i(
                "img",
                {
                  src: y.url,
                  alt: _.name,
                  className: "w-full h-full object-cover"
                }
              ) }) : /* @__PURE__ */ i(
                "div",
                {
                  className: h(
                    "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0",
                    "bg-primary-soft"
                  ),
                  children: /* @__PURE__ */ i(u, { "aria-hidden": "true", className: "w-5 h-5 text-primary-ink" })
                }
              ),
              /* @__PURE__ */ v("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ i("p", { className: "text-[13px] font-semibold text-neutral-800 truncate", children: _.name }),
                /* @__PURE__ */ i("p", { className: "text-xs text-neutral-500", children: Jt(_.size) })
              ] }),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  onClick: (I) => {
                    I.stopPropagation(), j(_);
                  },
                  className: h(
                    "p-1.5 rounded-lg opacity-0 group-hover:opacity-100 focus-visible:opacity-100",
                    "text-neutral-500 hover:text-error-dark hover:bg-error-soft",
                    "transition-all duration-200"
                  ),
                  children: /* @__PURE__ */ i(Ee, { "aria-hidden": "true", className: "w-4 h-4" })
                }
              )
            ]
          },
          `${_.name}-${b}`
        );
      }) })
    ] })
  ] });
}
export {
  Gi as A,
  Wi as B,
  Ii as C,
  oa as D,
  qe as E,
  qo as F,
  Qi as G,
  yr as H,
  Mo as I,
  je as J,
  $o as K,
  cr as L,
  ma as M,
  gr as P,
  Pi as R,
  ra as S,
  vr as T,
  Ki as a,
  da as b,
  Fo as c,
  pr as d,
  Me as e,
  zi as f,
  _r as g,
  $i as h,
  Mi as i,
  la as j,
  Di as k,
  kr as l,
  gi as m,
  ot as n,
  Sr as o,
  mi as p,
  dr as q,
  ca as r,
  or as s,
  zo as t,
  xr as u,
  bi as v,
  fa as w,
  Cr as x,
  Lo as y,
  h as z
};
//# sourceMappingURL=index-DN8AoZpx.js.map
