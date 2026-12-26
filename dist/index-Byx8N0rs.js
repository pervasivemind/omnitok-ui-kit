import { jsxs as v, jsx as i, Fragment as fe } from "react/jsx-runtime";
import La, { forwardRef as X, createElement as lt, useState as ie, useRef as ce, useCallback as U, useMemo as ge, useEffect as de, useId as aa, useContext as vt, createContext as ht, useLayoutEffect as za, useReducer as $a, useImperativeHandle as Fa, Fragment as qa } from "react";
import { createPortal as Ba } from "react-dom";
const na = (...e) => e.filter((t, a, n) => !!t && t.trim() !== "" && n.indexOf(t) === a).join(" ").trim();
const Wa = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Ua = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, a, n) => n ? n.toUpperCase() : a.toLowerCase()
);
const Et = (e) => {
  const t = Ua(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
var Ha = {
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
const Ka = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
};
const Va = X(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: r = "",
    children: o,
    iconNode: l,
    ...s
  }, p) => lt(
    "svg",
    {
      ref: p,
      ...Ha,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(t) : a,
      className: na("lucide", r),
      ...!o && !Ka(s) && { "aria-hidden": "true" },
      ...s
    },
    [
      ...l.map(([u, c]) => lt(u, c)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
const ee = (e, t) => {
  const a = X(
    ({ className: n, ...r }, o) => lt(Va, {
      ref: o,
      iconNode: t,
      className: na(
        `lucide-${Wa(Et(e))}`,
        `lucide-${e}`,
        n
      ),
      ...r
    })
  );
  return a.displayName = Et(e), a;
};
const Ya = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Ga = ee("arrow-down", Ya);
const Qa = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
], Za = ee("arrow-up-down", Qa);
const Ja = [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
], Xa = ee("arrow-up", Ja);
const en = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], qe = ee("check", en);
const tn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], _e = ee("chevron-down", tn);
const an = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], nn = ee("chevron-left", an);
const rn = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], gt = ee("chevron-right", rn);
const on = [
  ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
  ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
], ln = ee("chevrons-left", on);
const sn = [
  ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
  ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
], cn = ee("chevrons-right", sn);
const pn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], bt = ee("circle-alert", pn);
const dn = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], ia = ee("circle-check-big", dn);
const un = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], mn = ee("copy", un);
const fn = [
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
], xn = ee("eye-off", fn);
const vn = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], hn = ee("eye", vn);
const gn = [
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
], bn = ee("file-text", gn);
const yn = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }]
], wn = ee("file", yn);
const kn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
], Nn = ee("globe", kn);
const En = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "r6nss1"
    }
  ]
], Cn = ee("house", En);
const jn = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
], Sn = ee("image", jn);
const _n = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], ra = ee("info", _n);
const An = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Dn = ee("loader-circle", An);
const Tn = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], On = ee("lock", Tn);
const Pn = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
], In = ee("log-out", Pn);
const Rn = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
], Mn = ee("mail", Rn);
const Ln = [
  ["path", { d: "M4 5h16", key: "1tepv9" }],
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 19h16", key: "1djgab" }]
], zn = ee("menu", Ln);
const $n = [["path", { d: "M5 12h14", key: "1ays0h" }]], Fn = ee("minus", $n);
const qn = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
], Bn = ee("music", qn);
const Wn = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], Un = ee("search", Wn);
const Hn = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], oa = ee("triangle-alert", Hn);
const Kn = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
], Vn = ee("upload", Kn);
const Yn = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
], Gn = ee("video", Yn);
const Qn = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ce = ee("x", Qn);
function la(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var r = e.length;
    for (t = 0; t < r; t++) e[t] && (a = la(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Zn() {
  for (var e, t, a = 0, n = "", r = arguments.length; a < r; a++) (e = arguments[a]) && (t = la(e)) && (n && (n += " "), n += t);
  return n;
}
function g(...e) {
  return Zn(e);
}
const Jn = {
  // v3: the action colour. Pink-to-violet gradient (tenant-overridable token),
  // white text >= 4.6:1 on both ends, soft pink glow.
  primary: "bg-[image:var(--omni-gradient-action)] text-white shadow-[var(--omni-shadow-action)] enabled:hover:brightness-95 focus:ring-accent",
  secondary: "bg-primary-soft text-primary-ink border border-primary-line enabled:hover:bg-[#E7E5F4] focus:ring-primary",
  accept: "bg-success text-white hover:bg-success-dark active:bg-success-dark focus:ring-success",
  danger: "bg-error text-white hover:bg-error-dark active:bg-error-dark focus:ring-error",
  info: "bg-info text-white hover:bg-info-dark active:bg-info-dark focus:ring-info",
  outline: "bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary"
}, Xn = "bg-transparent text-neutral-700 hover:bg-primary-soft hover:text-primary-ink active:bg-primary-line focus:ring-primary", ei = "bg-transparent text-neutral-700 hover:bg-error-soft hover:text-error-dark active:bg-error-soft focus:ring-error", ti = {
  xs: "px-2.5 py-1 text-2xs gap-1",
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-[13px] leading-5 gap-2",
  lg: "px-5 py-2.5 text-sm gap-2.5"
}, ai = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20
}, Le = X(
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
    children: u,
    ...c
  }, f) => {
    const h = s || a;
    return /* @__PURE__ */ v(
      "button",
      {
        ref: f,
        disabled: h,
        className: g(
          // Base styles
          "inline-flex items-center justify-center font-semibold rounded-xl",
          // State motion only: colour, shadow and a 1px lift on hover.
          "transition-[background-color,box-shadow,transform,filter,color] duration-150",
          "enabled:hover:-translate-y-px enabled:hover:shadow-[0_3px_10px_#1A124018] motion-reduce:transform-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          // Variant styles
          n ? e === "danger" ? ei : Xn : Jn[e],
          // Size styles
          ti[t],
          // Full width
          l && "w-full",
          // Disabled state
          h && "opacity-50 cursor-not-allowed",
          p
        ),
        ...c,
        children: [
          a ? /* @__PURE__ */ i(Dn, { className: "animate-spin", size: ai[t] }) : r,
          u,
          !a && o
        ]
      }
    );
  }
);
Le.displayName = "Button";
const ni = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-3.5 py-2 text-[13px] leading-5",
  lg: "px-4 py-2.5 text-sm"
}, ii = {
  sm: "pl-8",
  md: "pl-10",
  lg: "pl-12"
}, ri = {
  sm: "pr-8",
  md: "pr-10",
  lg: "pr-12"
}, st = X(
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
    id: u,
    ...c
  }, f) => {
    const h = u || `input-${Math.random().toString(36).slice(2, 9)}`, m = !!n;
    return /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1.5", l && "w-full"), children: [
      t && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: h,
          className: "text-xs font-semibold text-neutral-600",
          children: t
        }
      ),
      /* @__PURE__ */ v("div", { className: "relative", children: [
        r && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500", children: r }),
        /* @__PURE__ */ i(
          "input",
          {
            ref: f,
            id: h,
            disabled: s,
            className: g(
              // Base styles
              "w-full rounded-[10px] border bg-white",
              "transition-colors duration-200",
              "placeholder:text-neutral-500",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
              // Size styles
              ni[e],
              // Icon padding
              r && ii[e],
              o && ri[e],
              // Border color
              m ? "border-error focus:ring-error focus:border-error" : "border-control",
              // Disabled state
              s && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              p
            ),
            "aria-invalid": m,
            "aria-describedby": m ? `${h}-error` : a ? `${h}-helper` : void 0,
            ...c
          }
        ),
        o && /* @__PURE__ */ i("div", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500", children: o })
      ] }),
      m && /* @__PURE__ */ i("p", { id: `${h}-error`, className: "text-xs text-error", children: n }),
      !m && a && /* @__PURE__ */ i("p", { id: `${h}-helper`, className: "text-xs text-neutral-500", children: a })
    ] });
  }
);
st.displayName = "Input";
const oi = {
  sm: "px-3 py-1.5 text-xs pr-8",
  md: "px-3.5 py-2 text-[13px] leading-5 pr-10",
  lg: "px-4 py-2.5 text-sm pr-12"
}, li = {
  sm: "pl-8",
  md: "pl-10",
  lg: "pl-12"
}, si = {
  sm: "min-h-[32px] px-3 py-1 text-xs",
  md: "min-h-[38px] px-3.5 py-1.5 text-[13px]",
  lg: "min-h-[44px] px-4 py-2 text-sm"
}, ci = {
  sm: "pl-7",
  md: "pl-9",
  lg: "pl-11"
}, pi = {
  sm: 14,
  md: 16,
  lg: 20
}, sa = X(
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
    leftIcon: u,
    className: c,
    id: f,
    value: h,
    defaultValue: m,
    onChange: E,
    name: D,
    ...A
  }, S) => {
    const k = f || `select-${Math.random().toString(36).slice(2, 9)}`, N = !!n, b = h !== void 0, [d, y] = ie(
      m !== void 0 ? String(m) : ""
    ), L = b ? String(h ?? "") : d, Q = r.find((w) => w.value === L)?.label ?? "", [H, _] = ie(""), [I, V] = ie(!1), [K, z] = ie(-1), M = ce(null), J = ce(null), Z = ce(null), te = ce(null), q = U(
      (w) => {
        te.current = w, typeof S == "function" ? S(w) : S && (S.current = w);
      },
      [S]
    ), x = ge(() => r.filter(
      (w) => !H || w.label.toLowerCase().includes(H.toLowerCase())
    ), [r, H]), C = U((w) => {
      const $ = te.current;
      if (!$) return;
      Object.getOwnPropertyDescriptor(
        HTMLSelectElement.prototype,
        "value"
      )?.set?.call($, w), $.dispatchEvent(new Event("change", { bubbles: !0 }));
    }, []), R = U(
      (w) => {
        b || y(w.target.value), E?.(w), V(!1), _(""), z(-1);
      },
      [b, E]
    ), F = U(
      (w) => {
        p || r.find((G) => G.value === w)?.disabled || C(w);
      },
      [p, r, C]
    ), B = U(
      (w, $) => {
        const G = x.length;
        if (G === 0) return -1;
        for (let le = 0; le < G; le++) {
          const T = (w + $ * (le + 1) + G) % G;
          if (!x[T].disabled) return T;
        }
        return -1;
      },
      [x]
    ), Y = U(() => x.findIndex((w) => !w.disabled), [x]), j = U(
      (w) => {
        if (!p)
          switch (w.key) {
            case "ArrowDown": {
              w.preventDefault(), I ? z(($) => B($, 1)) : (V(!0), z(Y()));
              break;
            }
            case "ArrowUp": {
              w.preventDefault(), I && z(($) => B($, -1));
              break;
            }
            case "Enter": {
              if (w.preventDefault(), I && K >= 0 && K < x.length) {
                const $ = x[K];
                $.disabled || F($.value);
              } else I || V(!0);
              break;
            }
            case "Escape": {
              w.preventDefault(), V(!1), z(-1);
              break;
            }
          }
      },
      [
        p,
        I,
        K,
        x,
        F,
        B,
        Y
      ]
    );
    de(() => {
      if (!s) return;
      const w = ($) => {
        M.current && !M.current.contains($.target) && (V(!1), z(-1), _(""));
      };
      return document.addEventListener("mousedown", w), () => document.removeEventListener("mousedown", w);
    }, [s]), de(() => {
      K >= 0 && Z.current && Z.current.querySelectorAll('[role="option"]')[K]?.scrollIntoView({ block: "nearest" });
    }, [K]);
    const O = () => {
      p || (J.current?.focus(), V(!0));
    };
    return s ? /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1.5", l && "w-full"), children: [
      t && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: `${k}-input`,
          className: "text-xs font-semibold text-neutral-600",
          children: t
        }
      ),
      /* @__PURE__ */ v("div", { ref: M, className: "relative", children: [
        u && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none z-10", children: u }),
        /* @__PURE__ */ i(
          "div",
          {
            onClick: O,
            className: g(
              // Base styles
              "flex items-center gap-1.5 w-full rounded-[10px] border bg-white cursor-text",
              "transition-colors duration-200",
              // Size styles
              si[e],
              // Left icon padding
              u && ci[e],
              // Right padding for chevron
              "pr-8",
              // Focus ring (applied when dropdown is open)
              I && !N && "ring-2 ring-primary border-primary",
              I && N && "ring-2 ring-error border-error",
              // Border color
              N ? "border-error" : "border-control",
              // Disabled state
              p && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              c
            ),
            "aria-invalid": N,
            "aria-describedby": N ? `${k}-error` : a ? `${k}-helper` : void 0,
            children: /* @__PURE__ */ i(
              "input",
              {
                ref: J,
                id: `${k}-input`,
                type: "text",
                value: I ? H : Q,
                onChange: (w) => {
                  _(w.target.value), I || V(!0), z(0);
                },
                onFocus: () => {
                  p || V(!0);
                },
                onKeyDown: j,
                placeholder: Q || o,
                disabled: p,
                className: g(
                  "flex-1 min-w-[60px] outline-none bg-transparent",
                  "placeholder:text-neutral-500",
                  p && "cursor-not-allowed"
                ),
                role: "combobox",
                "aria-expanded": I,
                "aria-controls": `${k}-listbox`,
                "aria-activedescendant": K >= 0 ? `${k}-option-${K}` : void 0,
                "aria-autocomplete": "list",
                autoComplete: "off"
              }
            )
          }
        ),
        /* @__PURE__ */ i(
          _e,
          {
            className: g(
              "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none transition-transform duration-200",
              I && "rotate-180"
            ),
            size: pi[e]
          }
        ),
        I && /* @__PURE__ */ i(
          "ul",
          {
            ref: Z,
            id: `${k}-listbox`,
            role: "listbox",
            className: g(
              "absolute z-50 mt-1 w-full rounded-xl border border-neutral-200 bg-white p-1 shadow-menu",
              "max-h-60 overflow-auto",
              "py-1"
            ),
            children: x.length === 0 ? /* @__PURE__ */ i("li", { className: "px-3 py-2 text-xs text-neutral-500", children: H ? "No matching options" : "No options available" }) : x.map((w, $) => /* @__PURE__ */ i(
              "li",
              {
                id: `${k}-option-${$}`,
                role: "option",
                "aria-selected": w.value === L,
                "aria-disabled": w.disabled,
                onClick: () => {
                  w.disabled || F(w.value);
                },
                className: g(
                  "rounded-[7px] px-3 py-2 text-[13px] leading-5 transition-colors duration-100",
                  // Disabled state (takes precedence over other visual states)
                  w.disabled ? "text-neutral-400 cursor-not-allowed select-none" : g(
                    "cursor-pointer",
                    $ === K ? "bg-primary-soft text-primary-ink font-semibold" : "text-neutral-700 hover:bg-primary-soft"
                  )
                ),
                children: w.label
              },
              w.value
            ))
          }
        ),
        /* @__PURE__ */ v(
          "select",
          {
            ref: q,
            id: k,
            name: D,
            disabled: p,
            ...b ? { value: h } : { defaultValue: m },
            onChange: R,
            className: "sr-only",
            tabIndex: -1,
            "aria-hidden": "true",
            ...A,
            children: [
              o && /* @__PURE__ */ i("option", { value: "", disabled: !0, children: o }),
              r.map((w) => /* @__PURE__ */ i("option", { value: w.value, disabled: w.disabled, children: w.label }, w.value))
            ]
          }
        )
      ] }),
      N && /* @__PURE__ */ i("p", { id: `${k}-error`, className: "text-xs text-error", children: n }),
      !N && a && /* @__PURE__ */ i("p", { id: `${k}-helper`, className: "text-xs text-neutral-500", children: a })
    ] }) : /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1.5", l && "w-full"), children: [
      t && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: k,
          className: "text-xs font-semibold text-neutral-600",
          children: t
        }
      ),
      /* @__PURE__ */ v("div", { className: "relative", children: [
        u && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none", children: u }),
        /* @__PURE__ */ v(
          "select",
          {
            ref: S,
            id: k,
            name: D,
            disabled: p,
            value: h,
            defaultValue: m,
            onChange: E,
            className: g(
              // Base styles
              "w-full rounded-[10px] border bg-white appearance-none cursor-pointer text-neutral-800",
              "transition-colors duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
              // Size styles
              oi[e],
              // Icon padding
              u && li[e],
              // Border color
              N ? "border-error focus:ring-error focus:border-error" : "border-control",
              // Disabled state
              p && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              c
            ),
            "aria-invalid": N,
            "aria-describedby": N ? `${k}-error` : a ? `${k}-helper` : void 0,
            ...A,
            children: [
              o && /* @__PURE__ */ i("option", { value: "", disabled: !0, children: o }),
              r.map((w) => /* @__PURE__ */ i("option", { value: w.value, disabled: w.disabled, children: w.label }, w.value))
            ]
          }
        ),
        /* @__PURE__ */ i(
          _e,
          {
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none",
            size: e === "sm" ? 14 : e === "lg" ? 20 : 16
          }
        )
      ] }),
      N && /* @__PURE__ */ i("p", { id: `${k}-error`, className: "text-xs text-error", children: n }),
      !N && a && /* @__PURE__ */ i("p", { id: `${k}-helper`, className: "text-xs text-neutral-500", children: a })
    ] });
  }
);
sa.displayName = "Select";
const di = {
  sm: "min-h-[32px] px-3 py-1 text-xs",
  md: "min-h-[38px] px-3.5 py-1.5 text-[13px]",
  lg: "min-h-[44px] px-4 py-2 text-sm"
}, ui = {
  sm: "px-1.5 py-0.5 text-2xs gap-0.5",
  md: "px-2 py-0.5 text-xs gap-1",
  lg: "px-2.5 py-1 text-xs gap-1"
}, mi = {
  sm: "pl-7",
  md: "pl-9",
  lg: "pl-11"
}, fi = {
  sm: 12,
  md: 14,
  lg: 14
}, xi = {
  sm: 14,
  md: 16,
  lg: 20
}, vi = { base: "bg-primary-soft text-primary-ink", hover: "hover:bg-primary-line" }, hi = X(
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
    fullWidth: u = !1,
    disabled: c = !1,
    maxItems: f,
    searchable: h = !0,
    leftIcon: m,
    className: E,
    id: D
  }, A) => {
    const S = D || `multiselect-${Math.random().toString(36).slice(2, 9)}`, k = !!s, N = t !== void 0, [b, d] = ie(a), y = N ? t : b, [L, Q] = ie(""), [H, _] = ie(!1), [I, V] = ie(-1), K = ce(null), z = ce(null), M = ce(null), J = U(
      (j) => {
        N || d(j), n?.(j);
      },
      [N, n]
    ), Z = ge(() => e.filter((j) => {
      const O = y.includes(j.value), w = !L || j.label.toLowerCase().includes(L.toLowerCase());
      return !O && w;
    }), [e, y, L]), te = f === void 0 || y.length < f, q = U(
      (j) => {
        if (!te || c || e.find(($) => $.value === j)?.disabled) return;
        const w = [...y, j];
        J(w), Q(""), V(-1), z.current?.focus();
      },
      [te, c, e, y, J]
    ), x = U(
      (j, O) => {
        if (O?.stopPropagation(), c) return;
        const w = y.filter(($) => $ !== j);
        J(w), z.current?.focus();
      },
      [c, y, J]
    ), C = U(
      (j, O) => {
        const w = Z.length;
        if (w === 0) return -1;
        for (let $ = 0; $ < w; $++) {
          const G = (j + O * ($ + 1) + w) % w;
          if (!Z[G].disabled) return G;
        }
        return -1;
      },
      [Z]
    ), R = U(() => Z.findIndex((j) => !j.disabled), [Z]), F = U(
      (j) => {
        if (!c)
          switch (j.key) {
            case "ArrowDown": {
              j.preventDefault(), H ? V((O) => C(O, 1)) : (_(!0), V(R()));
              break;
            }
            case "ArrowUp": {
              j.preventDefault(), H && V((O) => C(O, -1));
              break;
            }
            case "Enter": {
              if (j.preventDefault(), H && I >= 0 && I < Z.length) {
                const O = Z[I];
                O.disabled || q(O.value);
              } else H || _(!0);
              break;
            }
            case "Backspace": {
              if (L === "" && y.length > 0) {
                const O = y[y.length - 1];
                x(O);
              }
              break;
            }
            case "Escape": {
              j.preventDefault(), _(!1), V(-1);
              break;
            }
          }
      },
      [
        c,
        H,
        I,
        Z,
        q,
        L,
        y,
        x,
        C,
        R
      ]
    );
    de(() => {
      const j = (O) => {
        K.current && !K.current.contains(O.target) && (_(!1), V(-1), Q(""));
      };
      return document.addEventListener("mousedown", j), () => document.removeEventListener("mousedown", j);
    }, []), de(() => {
      I >= 0 && M.current && M.current.querySelectorAll('[role="option"]')[I]?.scrollIntoView({ block: "nearest" });
    }, [I]);
    const B = () => {
      c || (z.current?.focus(), _(!0));
    }, Y = (j) => e.find((O) => O.value === j)?.label ?? j;
    return /* @__PURE__ */ v("div", { ref: A, className: g("flex flex-col gap-1.5", u && "w-full"), children: [
      o && /* @__PURE__ */ i("label", { htmlFor: `${S}-input`, className: "text-xs font-semibold text-neutral-600", children: o }),
      /* @__PURE__ */ v("div", { ref: K, className: "relative", children: [
        m && /* @__PURE__ */ i("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none z-10", children: m }),
        /* @__PURE__ */ v(
          "div",
          {
            onClick: B,
            className: g(
              // Base styles
              "flex flex-wrap items-center gap-1.5 w-full rounded-[10px] border bg-white cursor-text",
              "transition-colors duration-200",
              // Size styles
              di[r],
              // Left icon padding
              m && mi[r],
              // Right padding for chevron
              "pr-8",
              // Focus ring (applied when dropdown is open)
              H && !k && "ring-2 ring-primary border-primary",
              H && k && "ring-2 ring-error border-error",
              // Border color
              k ? "border-error" : "border-control",
              // Disabled state
              c && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
              E
            ),
            "aria-invalid": k,
            "aria-describedby": k ? `${S}-error` : l ? `${S}-helper` : void 0,
            children: [
              y.map((j) => {
                const O = vi;
                return /* @__PURE__ */ v(
                  "span",
                  {
                    className: g(
                      "inline-flex items-center rounded-full font-semibold",
                      "transition-colors duration-150",
                      O.base,
                      !c && O.hover,
                      ui[r]
                    ),
                    children: [
                      Y(j),
                      !c && /* @__PURE__ */ i(
                        "button",
                        {
                          type: "button",
                          onClick: (w) => x(j, w),
                          className: g(
                            "inline-flex items-center justify-center rounded-sm transition-colors",
                            O.hover
                          ),
                          "aria-label": `Remove ${Y(j)}`,
                          tabIndex: -1,
                          children: /* @__PURE__ */ i(Ce, { size: fi[r] })
                        }
                      )
                    ]
                  },
                  j
                );
              }),
              h ? /* @__PURE__ */ i(
                "input",
                {
                  ref: z,
                  id: `${S}-input`,
                  type: "text",
                  value: L,
                  onChange: (j) => {
                    Q(j.target.value), H || _(!0), V(0);
                  },
                  onFocus: () => {
                    c || _(!0);
                  },
                  onKeyDown: F,
                  placeholder: y.length === 0 ? p : "",
                  disabled: c,
                  className: g(
                    "flex-1 min-w-[60px] outline-none bg-transparent",
                    "placeholder:text-neutral-500",
                    c && "cursor-not-allowed"
                  ),
                  role: "combobox",
                  "aria-expanded": H,
                  "aria-controls": `${S}-listbox`,
                  "aria-activedescendant": I >= 0 ? `${S}-option-${I}` : void 0,
                  "aria-autocomplete": "list",
                  autoComplete: "off"
                }
              ) : /* @__PURE__ */ v(fe, { children: [
                y.length === 0 && /* @__PURE__ */ i("span", { className: "text-neutral-500", children: p }),
                /* @__PURE__ */ i(
                  "input",
                  {
                    ref: z,
                    id: `${S}-input`,
                    className: "absolute opacity-0 w-0 h-0",
                    onFocus: () => {
                      c || _(!0);
                    },
                    onKeyDown: F,
                    disabled: c,
                    tabIndex: 0,
                    role: "combobox",
                    "aria-expanded": H,
                    "aria-controls": `${S}-listbox`,
                    "aria-activedescendant": I >= 0 ? `${S}-option-${I}` : void 0,
                    readOnly: !0
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ i(
          _e,
          {
            className: g(
              "absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none transition-transform duration-200",
              H && "rotate-180"
            ),
            size: xi[r]
          }
        ),
        H && /* @__PURE__ */ i(
          "ul",
          {
            ref: M,
            id: `${S}-listbox`,
            role: "listbox",
            "aria-multiselectable": "true",
            className: g(
              "absolute z-50 mt-1 w-full rounded-xl border border-neutral-200 bg-white p-1 shadow-menu",
              "max-h-60 overflow-auto",
              "py-1"
            ),
            children: Z.length === 0 ? /* @__PURE__ */ i("li", { className: "px-3 py-2 text-xs text-neutral-500", children: L ? "No matching options" : "No options available" }) : Z.map((j, O) => /* @__PURE__ */ i(
              "li",
              {
                id: `${S}-option-${O}`,
                role: "option",
                "aria-selected": y.includes(j.value),
                "aria-disabled": j.disabled || !te,
                onClick: () => {
                  !j.disabled && te && q(j.value);
                },
                className: g(
                  "rounded-[7px] px-3 py-2 text-[13px] leading-5 transition-colors duration-100",
                  // Disabled state (takes precedence over other visual states)
                  j.disabled || !te ? "text-neutral-400 cursor-not-allowed select-none" : g(
                    "cursor-pointer",
                    O === I ? "bg-primary-soft text-primary-ink font-semibold" : "text-neutral-700 hover:bg-primary-soft"
                  )
                ),
                children: j.label
              },
              j.value
            ))
          }
        )
      ] }),
      k && /* @__PURE__ */ i("p", { id: `${S}-error`, className: "text-xs text-error", children: s }),
      !k && l && /* @__PURE__ */ i("p", { id: `${S}-helper`, className: "text-xs text-neutral-500", children: l })
    ] });
  }
);
hi.displayName = "MultiSelect";
const gi = {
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
function bi(e, t) {
  return e.startsWith("bottom") ? { marginTop: t } : e.startsWith("top") ? { marginBottom: t } : e.startsWith("left") ? { marginRight: t } : e.startsWith("right") ? { marginLeft: t } : {};
}
const ca = X(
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
    className: u,
    ...c
  }, f) => {
    const h = o !== void 0, [m, E] = ie(!1), D = h ? o : m, A = ce(null), S = ce(null), k = ce(null), N = U(
      (Q) => {
        h || E(Q), l?.(Q);
      },
      [h, l]
    ), b = U(() => N(!1), [N]), d = U(() => {
      r || N(!D);
    }, [r, D, N]), y = U(
      (Q) => {
        Q.key === "Escape" && (Q.preventDefault(), b(), k.current?.focus()), Q.key === "Tab" && b();
      },
      [b]
    );
    de(() => {
      const Q = (H) => {
        A.current && !A.current.contains(H.target) && b();
      };
      return document.addEventListener("mousedown", Q), () => document.removeEventListener("mousedown", Q);
    }, [b]);
    const L = `dropdown-${ce(Math.random().toString(36).slice(2, 9)).current}`;
    return /* @__PURE__ */ v(
      "div",
      {
        ref: A,
        className: g("relative inline-flex items-center", u),
        ...c,
        children: [
          /* @__PURE__ */ i(
            "div",
            {
              ref: k,
              role: "button",
              tabIndex: r ? -1 : 0,
              "aria-haspopup": "true",
              "aria-expanded": D,
              "aria-controls": D ? `${L}-panel` : void 0,
              "aria-disabled": r,
              onClick: d,
              onKeyDown: y,
              className: g(
                "inline-flex",
                s,
                r && "opacity-50 cursor-not-allowed pointer-events-none"
              ),
              children: e
            }
          ),
          D && /* @__PURE__ */ i(
            "div",
            {
              ref: (Q) => {
                S.current = Q, typeof f == "function" ? f(Q) : f && (f.current = Q);
              },
              id: `${L}-panel`,
              onKeyDown: y,
              style: bi(a, n),
              className: g(
                "absolute z-50 w-max",
                "rounded-xl border border-neutral-200 bg-white p-1 shadow-menu",
                "animate-fade-in",
                gi[a],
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
ca.displayName = "Dropdown";
const yi = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-4 py-2.5 text-base"
}, wi = {
  sm: "w-3.5 h-3.5",
  md: "w-4 h-4",
  lg: "w-5 h-5"
}, ki = X(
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
    ...u
  }, c) => {
    const [f, h] = ie(!1), [m, E] = ie(-1), D = ce(null), A = t.filter((_) => !_.disabled), S = U(
      (_, I) => {
        const V = t.length;
        if (V === 0) return -1;
        for (let K = 0; K < V; K++) {
          const z = (_ + I * (K + 1) + V) % V;
          if (!t[z].disabled) return z;
        }
        return -1;
      },
      [t]
    ), k = U(() => t.findIndex((_) => !_.disabled), [t]), N = U(() => {
      for (let _ = t.length - 1; _ >= 0; _--)
        if (!t[_].disabled) return _;
      return -1;
    }, [t]), b = U(() => {
      s || A.length === 0 || (h(!0), E(-1));
    }, [s, A.length]), d = U(() => {
      h(!1), E(-1);
    }, []), y = U(
      (_) => {
        _.disabled || (_.onClick?.(), a?.(_.value), d());
      },
      [a, d]
    ), L = U(
      (_) => {
        _ ? b() : d();
      },
      [b, d]
    ), Q = U(
      (_) => {
        if (!s)
          switch (_.key) {
            case "ArrowDown": {
              _.preventDefault(), f ? E(
                (I) => I === -1 ? k() : S(I, 1)
              ) : b();
              break;
            }
            case "ArrowUp": {
              _.preventDefault(), f ? E(
                (I) => I === -1 ? N() : S(I, -1)
              ) : b();
              break;
            }
            case "Enter":
            case " ": {
              if (_.preventDefault(), f && m >= 0 && m < t.length) {
                const I = t[m];
                I.href && !I.disabled && (window.location.href = I.href), y(I);
              } else f || b();
              break;
            }
          }
      },
      [
        s,
        f,
        m,
        t,
        b,
        y,
        S,
        k,
        N
      ]
    );
    de(() => {
      m >= 0 && D.current && D.current.querySelectorAll('[role="menuitem"]')[m]?.scrollIntoView({ block: "nearest" });
    }, [m]);
    const H = (_, I) => {
      const V = I === m, K = /* @__PURE__ */ v(fe, { children: [
        _.icon && /* @__PURE__ */ i(
          "span",
          {
            className: g(
              "flex-shrink-0",
              wi[l],
              _.danger && !_.disabled ? "text-error" : "text-neutral-400",
              V && !_.danger && "text-primary"
            ),
            children: _.icon
          }
        ),
        /* @__PURE__ */ i("span", { className: "flex-1 truncate", children: _.label }),
        _.badge && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500", children: _.badge })
      ] }), z = g(
        "flex items-center gap-2 w-full rounded-[7px] text-[13px]",
        "transition-colors duration-100",
        yi[l],
        _.disabled ? "text-neutral-300 cursor-not-allowed opacity-50" : g(
          "cursor-pointer",
          _.danger ? g("text-error", V ? "bg-error/10" : "hover:bg-error/10") : g(
            "text-neutral-700",
            V ? "bg-primary-soft text-primary-ink" : "hover:bg-primary-soft"
          )
        )
      ), M = () => {
        _.disabled || (_.onClick?.(), a?.(_.value), d());
      };
      return /* @__PURE__ */ v("div", { children: [
        _.dividerBefore && /* @__PURE__ */ i("div", { className: "my-1 border-t border-neutral-200", role: "separator" }),
        _.href && !_.disabled ? /* @__PURE__ */ i(
          "a",
          {
            href: _.href,
            role: "menuitem",
            tabIndex: -1,
            className: z,
            onClick: (J) => {
              _.onClick?.(), a?.(_.value), d(), _.onClick && J.preventDefault();
            },
            onMouseEnter: () => E(I),
            onMouseLeave: () => E(-1),
            "aria-disabled": _.disabled,
            children: K
          }
        ) : /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            role: "menuitem",
            tabIndex: -1,
            className: g(z, "text-left"),
            onClick: M,
            onMouseEnter: () => E(I),
            onMouseLeave: () => E(-1),
            disabled: _.disabled,
            "aria-disabled": _.disabled,
            children: K
          }
        )
      ] }, _.value);
    };
    return /* @__PURE__ */ i(
      ca,
      {
        ref: c,
        trigger: n,
        placement: r,
        offset: o,
        disabled: s,
        open: f,
        onOpenChange: L,
        onKeyDown: Q,
        contentClassName: "min-w-[180px] py-1 px-1 max-h-80 overflow-auto",
        className: p,
        ...u,
        children: /* @__PURE__ */ v("div", { ref: D, role: "menu", "aria-orientation": "vertical", children: [
          e && /* @__PURE__ */ v("div", { children: [
            e,
            /* @__PURE__ */ i("div", { className: "my-1 border-t border-neutral-200", role: "separator" })
          ] }),
          t.map((_, I) => H(_, I))
        ] })
      }
    );
  }
);
ki.displayName = "DropdownMenu";
const Ni = X(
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
    value: u,
    ...c
  }, f) => {
    const h = p || `textarea-${Math.random().toString(36).slice(2, 9)}`, m = !!a, E = typeof u == "string" ? u.length : 0;
    return /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1.5", n && "w-full"), children: [
      e && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: h,
          className: "text-xs font-semibold text-neutral-600",
          children: e
        }
      ),
      /* @__PURE__ */ i(
        "textarea",
        {
          ref: f,
          id: h,
          disabled: l,
          maxLength: o,
          value: u,
          className: g(
            // Base styles
            "w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[13px] leading-5",
            "transition-colors duration-200",
            "placeholder:text-neutral-500",
            "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
            "resize-y min-h-[100px]",
            // Border color
            m ? "border-error focus:ring-error focus:border-error" : "border-control",
            // Disabled state
            l && "!bg-neutral-100 text-neutral-500 cursor-not-allowed",
            s
          ),
          "aria-invalid": m,
          "aria-describedby": m ? `${h}-error` : t ? `${h}-helper` : void 0,
          ...c
        }
      ),
      /* @__PURE__ */ v("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ v("div", { children: [
          m && /* @__PURE__ */ i("p", { id: `${h}-error`, className: "text-xs text-error", children: a }),
          !m && t && /* @__PURE__ */ i("p", { id: `${h}-helper`, className: "text-xs text-neutral-500", children: t })
        ] }),
        r && o && /* @__PURE__ */ v("span", { className: "text-xs text-neutral-500 tabular-nums", children: [
          E,
          "/",
          o
        ] })
      ] })
    ] });
  }
);
Ni.displayName = "Textarea";
let Ze = null;
function Ei() {
  return Ze || (Ze = Promise.all([
    import("./index-BkoV_16g.js").then((e) => e.i),
    // prismjs core ships markup/css/clike/javascript — no grammars eagerly imported
    import("./prism-KfupkiN6.js").then((e) => e.p)
  ]).then(([e, t]) => ({
    Editor: e.default ?? e,
    Prism: t.default ?? t
  }))), Ze;
}
const Ci = {
  json: () => import("./prism-json-Is12JVXD.js"),
  bash: () => import("./prism-bash-OulwQp7R.js"),
  yaml: () => import("./prism-yaml-2Jtadv8G.js"),
  markdown: () => import("./prism-markdown-CYpelYu6.js"),
  sql: () => import("./prism-sql-DTcUWSPT.js"),
  jsx: () => import("./prism-jsx-CkNbYpsC.js"),
  typescript: () => import("./prism-typescript-C3Zm65qv.js").then((e) => e.p),
  // tsx depends on both jsx and typescript being registered first
  tsx: async () => {
    await import("./prism-jsx-CkNbYpsC.js"), await import("./prism-typescript-C3Zm65qv.js").then((e) => e.p), await import("./prism-tsx-CIEDC5b3.js");
  }
}, Ct = /* @__PURE__ */ new Map();
function ji(e, t) {
  if (e.languages[t]) return Promise.resolve();
  const a = Ci[t];
  if (!a) return Promise.resolve();
  let n = Ct.get(t);
  return n || (n = a(), Ct.set(t, n)), n;
}
const Si = /\b(?:SELECT|FROM|WHERE|GROUP\s+BY|ORDER\s+BY|HAVING|QUALIFY|WINDOW|LIMIT|OFFSET|WITH|UNION(?:\s+ALL)?|INTERSECT|EXCEPT|(?:(?:LEFT|RIGHT|FULL|INNER|CROSS|NATURAL|ASOF|POSITIONAL|SEMI|ANTI)\s+)?(?:OUTER\s+)?JOIN|ON|USING|VALUES)\b/i, _i = [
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
].join("|"), Ai = new RegExp(
  String.raw`\b(?!(?:${_i})\b)[a-z_][a-z0-9_]*(?=\s*\()`,
  "i"
), Di = /\b(?:FILTER|EXCLUDE|AND|BETWEEN|ILIKE|IN|IS|LIKE|NOT|OR|SIMILAR|GLOB)\b/i, Ti = /[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|::?/;
let Je = null;
function Oi(e) {
  const t = e.languages.sql;
  if (t)
    return Je?.from !== t && (Je = {
      from: t,
      grammar: {
        comment: t.comment,
        variable: t.variable,
        string: t.string,
        identifier: t.identifier,
        clause: Si,
        function: Ai,
        keyword: [].concat(t.keyword, Di),
        boolean: t.boolean,
        number: t.number,
        operator: Ti,
        punctuation: t.punctuation
      }
    }), Je.grammar;
}
function Pi(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Pe = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  fontSize: 13,
  lineHeight: 1.5
}, Ii = X(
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
    insertSpaces: u = !0,
    minHeight: c = 120,
    displayOnly: f = !1,
    showLineNumbers: h = !1,
    showCount: m = !1,
    showCopyButton: E = !1,
    disabled: D = !1,
    className: A,
    id: S,
    ...k
  }, N) => {
    const b = aa(), d = S || `code-editor-${b}`, y = !!a, [L, Q] = ie(null), [H, _] = ie(null), [I, V] = ie(!1), K = ce(null);
    de(() => {
      let C = !0;
      return (async () => {
        const R = await Ei();
        C && (Q(R), await ji(R.Prism, l), C && _(l));
      })(), () => {
        C = !1;
      };
    }, [l]), de(
      () => () => {
        K.current && clearTimeout(K.current);
      },
      []
    );
    const z = L?.Prism, M = !!z && H === l, J = (C) => {
      if (z && M) {
        const R = (l === "sql" ? Oi(z) : z.languages[l]) ?? z.languages.javascript;
        if (R) return z.highlight(C, R, l);
      }
      return Pi(C);
    }, Z = () => {
      navigator.clipboard?.writeText(r), V(!0), K.current && clearTimeout(K.current), K.current = setTimeout(() => V(!1), 2e3);
    }, te = Math.max(1, r.split(`
`).length), q = y ? `${d}-error` : t ? `${d}-helper` : void 0, x = f || !L ? (
      // Display-only, or fallback before the editor lib resolves.
      f ? /* @__PURE__ */ i(
        "pre",
        {
          className: "m-0 overflow-auto px-4 py-3",
          style: { ...Pe, minHeight: c },
          children: /* @__PURE__ */ i("code", { dangerouslySetInnerHTML: { __html: J(r) } })
        }
      ) : (
        // Editable fallback: a plain textarea so there is no layout shift.
        /* @__PURE__ */ i(
          "textarea",
          {
            id: d,
            value: r,
            disabled: D,
            placeholder: s,
            spellCheck: !1,
            onChange: (C) => o?.(C.target.value),
            className: "m-0 w-full resize-none border-0 bg-transparent px-4 py-3 focus:outline-none",
            style: { ...Pe, minHeight: c }
          }
        )
      )
    ) : /* @__PURE__ */ i(
      L.Editor,
      {
        value: r,
        onValueChange: (C) => o?.(C),
        highlight: J,
        padding: { top: 12, right: 16, bottom: 12, left: 16 },
        tabSize: p,
        insertSpaces: u,
        textareaId: d,
        disabled: D,
        placeholder: s,
        style: { ...Pe, minHeight: c },
        textareaClassName: "focus:outline-none"
      }
    );
    return /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1.5", n && "w-full"), children: [
      e && /* @__PURE__ */ i(
        "label",
        {
          htmlFor: d,
          className: "text-xs font-semibold text-neutral-600",
          children: e
        }
      ),
      /* @__PURE__ */ v("div", { className: "relative", children: [
        E && /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            onClick: Z,
            "aria-label": I ? "Copied" : "Copy code",
            className: g(
              "absolute right-2 top-2 z-10 rounded-lg p-1.5",
              "bg-white text-neutral-500 border border-neutral-200",
              "transition-colors hover:bg-neutral-100 hover:text-neutral-700",
              "focus:outline-none focus:ring-2 focus:ring-primary"
            ),
            children: I ? /* @__PURE__ */ i(qe, { size: 16, className: "text-success" }) : /* @__PURE__ */ i(mn, { size: 16 })
          }
        ),
        /* @__PURE__ */ i(
          "div",
          {
            ref: N,
            "aria-invalid": y || void 0,
            "aria-describedby": q,
            "data-language": l,
            className: g(
              "omnitok-code-editor",
              "overflow-hidden rounded-[10px] border bg-white",
              "transition-colors duration-200",
              !f && !D && "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20",
              y ? "border-error focus-within:border-error focus-within:ring-error/20" : "border-control",
              D && "cursor-not-allowed bg-neutral-100 text-neutral-500",
              A
            ),
            ...k,
            children: /* @__PURE__ */ v("div", { className: "flex", children: [
              h && /* @__PURE__ */ i(
                "div",
                {
                  "aria-hidden": "true",
                  className: "select-none border-r border-neutral-200 bg-neutral-50 py-3 pl-4 pr-3 text-right text-neutral-500 tabular-nums",
                  style: Pe,
                  children: Array.from({ length: te }, (C, R) => /* @__PURE__ */ i("div", { children: R + 1 }, R))
                }
              ),
              /* @__PURE__ */ i("div", { className: "min-w-0 flex-1", children: x })
            ] })
          }
        )
      ] }),
      (y || t || m && !f) && /* @__PURE__ */ v("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ v("div", { children: [
          y && /* @__PURE__ */ i("p", { id: `${d}-error`, className: "text-xs text-error", children: a }),
          !y && t && /* @__PURE__ */ i("p", { id: `${d}-helper`, className: "text-xs text-neutral-500", children: t })
        ] }),
        m && !f && /* @__PURE__ */ v("span", { className: "text-xs text-neutral-500 tabular-nums", children: [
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
Ii.displayName = "CodeEditor";
const Ri = {
  checked: "peer-checked:bg-primary peer-checked:border-primary",
  ring: "peer-focus:ring-primary"
}, Mi = { checked: "peer-checked:bg-primary", ring: "peer-focus:ring-primary" }, pa = X(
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
    onChange: u,
    ...c
  }, f) => {
    const h = p || `checkbox-${Math.random().toString(36).slice(2, 9)}`, m = !!a, E = (S) => {
      u?.(S), o?.(S.target.checked);
    }, D = () => {
      const S = Ri;
      return /* @__PURE__ */ i(
        "div",
        {
          className: g(
            "w-[18px] h-[18px] rounded-[5px] border-2 transition-colors",
            "flex items-center justify-center",
            "peer-focus:ring-2 peer-focus:ring-offset-2",
            "[&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100",
            S.ring,
            S.checked,
            m ? "border-error" : "border-neutral-400 peer-hover:border-primary"
          ),
          children: n ? /* @__PURE__ */ i(Fn, { className: "w-3 h-3 text-white transition-opacity" }) : /* @__PURE__ */ i(qe, { className: "w-3 h-3 text-white transition-opacity" })
        }
      );
    }, A = () => {
      const S = Mi;
      return /* @__PURE__ */ i(
        "div",
        {
          className: g(
            "relative w-11 h-6 rounded-full transition-colors",
            "peer-focus:ring-2 peer-focus:ring-offset-2",
            "peer-checked:[&>div]:translate-x-5",
            S.ring,
            S.checked,
            m ? "bg-error/30" : "bg-neutral-400"
          ),
          children: /* @__PURE__ */ i(
            "div",
            {
              className: g(
                "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white",
                "shadow-sm transition-transform duration-200"
              )
            }
          )
        }
      );
    };
    return /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1", s), children: [
      /* @__PURE__ */ v(
        "label",
        {
          htmlFor: h,
          className: g(
            "flex items-start gap-3 cursor-pointer",
            l && "cursor-not-allowed opacity-60"
          ),
          children: [
            /* @__PURE__ */ v("div", { className: g("relative flex items-center", r ? "justify-start" : "justify-center"), children: [
              /* @__PURE__ */ i(
                "input",
                {
                  ref: f,
                  type: "checkbox",
                  id: h,
                  disabled: l,
                  className: "peer sr-only",
                  "aria-invalid": m,
                  onChange: E,
                  ...c
                }
              ),
              r ? A() : D()
            ] }),
            (e || t) && /* @__PURE__ */ v("div", { className: "flex flex-col", children: [
              e && /* @__PURE__ */ i("span", { className: "text-[13px] font-medium text-neutral-800", children: e }),
              t && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500", children: t })
            ] })
          ]
        }
      ),
      m && /* @__PURE__ */ i("p", { className: g("text-xs text-error", r ? "ml-14" : "ml-8"), children: a })
    ] });
  }
);
pa.displayName = "Checkbox";
const Li = X(
  ({ label: e, description: t, error: a, disabled: n, className: r, id: o, ...l }, s) => {
    const p = o || `radio-${Math.random().toString(36).slice(2, 9)}`, u = !!a;
    return /* @__PURE__ */ v("div", { className: g("flex flex-col gap-1", r), children: [
      /* @__PURE__ */ v(
        "label",
        {
          htmlFor: p,
          className: g(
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
                  "aria-invalid": u,
                  ...l
                }
              ),
              /* @__PURE__ */ i(
                "div",
                {
                  className: g(
                    "w-[18px] h-[18px] rounded-full border-2 transition-colors",
                    "flex items-center justify-center",
                    "peer-focus:ring-2 peer-focus:ring-primary peer-focus:ring-offset-2",
                    "peer-checked:border-primary",
                    u ? "border-error" : "border-neutral-400 peer-hover:border-primary"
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
      u && /* @__PURE__ */ i("p", { className: "text-xs text-error ml-8", children: a })
    ] });
  }
);
Li.displayName = "Radio";
const zi = {
  default: "bg-white border border-neutral-200 rounded-[14px] shadow-card",
  bordered: "bg-white border border-neutral-300 rounded-[14px]",
  elevated: "bg-white border border-neutral-200 rounded-[14px] shadow-card-hover"
}, $i = X(
  ({ children: e, noPadding: t = !1, hoverable: a = !1, variant: n = "default", className: r, ...o }, l) => /* @__PURE__ */ i(
    "div",
    {
      ref: l,
      className: g(
        zi[n],
        !t && "p-4",
        a && "transition-[box-shadow,border-color] duration-150 hover:shadow-card-hover hover:border-primary/30 cursor-pointer",
        r
      ),
      ...o,
      children: e
    }
  )
);
$i.displayName = "Card";
const Fi = X(
  ({ children: e, action: t, className: a, ...n }, r) => /* @__PURE__ */ v(
    "div",
    {
      ref: r,
      className: g(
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
Fi.displayName = "CardHeader";
const qi = X(
  ({ children: e, className: t, ...a }, n) => /* @__PURE__ */ i("div", { ref: n, className: g("p-4", t), ...a, children: e })
);
qi.displayName = "CardBody";
const Bi = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
  between: "justify-between"
}, Wi = X(
  ({ children: e, align: t = "right", className: a, ...n }, r) => /* @__PURE__ */ i(
    "div",
    {
      ref: r,
      className: g(
        "flex items-center gap-3 px-4 py-3 bg-[#FAFAFC] border-t border-neutral-200 text-xs text-neutral-600 last:rounded-b-[14px]",
        Bi[t],
        a
      ),
      ...n,
      children: e
    }
  )
);
Wi.displayName = "CardFooter";
const Ui = {
  // v3: tint behind, the dark tone in front (>= 5:1 on every tint).
  primary: "bg-primary-soft text-primary-ink",
  neutral: "bg-neutral-100 text-neutral-700",
  success: "bg-success-soft text-success-dark",
  warning: "bg-warning-soft text-warning-dark",
  error: "bg-error-soft text-error-dark",
  info: "bg-info-soft text-info-dark"
}, Hi = {
  sm: "px-2 py-0.5 text-2xs",
  md: "px-2.5 py-0.5 text-xs",
  lg: "px-3 py-1 text-[13px]"
}, Ki = {
  primary: "bg-primary",
  neutral: "bg-neutral-400",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info"
}, Vi = X(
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
      className: g(
        "inline-block rounded-full",
        a === "sm" && "w-2 h-2",
        a === "md" && "w-2.5 h-2.5",
        a === "lg" && "w-3 h-3",
        Ki[t],
        o
      ),
      ...l
    }
  ) : /* @__PURE__ */ i(
    "span",
    {
      ref: s,
      className: g(
        "inline-flex items-center font-semibold tabular-nums",
        n ? "rounded-full" : "rounded-[7px]",
        Ui[t],
        Hi[a],
        o
      ),
      ...l,
      children: e
    }
  )
);
Vi.displayName = "Badge";
const jt = {
  xs: "w-6 h-6 text-2xs",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-xl"
}, Yi = {
  xs: "w-1.5 h-1.5 border",
  sm: "w-2 h-2 border",
  md: "w-2.5 h-2.5 border-2",
  lg: "w-3 h-3 border-2",
  xl: "w-4 h-4 border-2"
}, Gi = {
  online: "bg-success",
  offline: "bg-neutral-400",
  busy: "bg-error",
  away: "bg-warning"
}, Qi = X(
  ({ size: e = "md", src: t, alt: a = "", initials: n, status: r, className: o, ...l }, s) => {
    const p = (u) => u ? u.split(" ").map((c) => c[0]).join("").toUpperCase().slice(0, 2) : "?";
    return /* @__PURE__ */ v("div", { ref: s, className: g("relative inline-block", o), children: [
      t ? /* @__PURE__ */ i(
        "img",
        {
          src: t,
          alt: a,
          className: g(
            "rounded-full object-cover",
            jt[e]
          ),
          ...l
        }
      ) : /* @__PURE__ */ i(
        "div",
        {
          className: g(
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
          className: g(
            "absolute bottom-0 right-0 rounded-full border-white",
            Yi[e],
            Gi[r]
          )
        }
      )
    ] });
  }
);
Qi.displayName = "Avatar";
const Zi = {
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
    "layout.closeMenu": "Cerrar menú",
    // Controls without visible text (Modal, SidePanel, Alert, Toast, Breadcrumb)
    "common.close": "Cerrar",
    "common.dismiss": "Cerrar aviso",
    "breadcrumb.ariaLabel": "Ruta de navegación"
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
    "layout.closeMenu": "Close menu",
    // Controls without visible text (Modal, SidePanel, Alert, Toast, Breadcrumb)
    "common.close": "Close",
    "common.dismiss": "Dismiss",
    "breadcrumb.ariaLabel": "Breadcrumb"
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
    "layout.closeMenu": "Fechar menu",
    // Controls without visible text (Modal, SidePanel, Alert, Toast, Breadcrumb)
    "common.close": "Fechar",
    "common.dismiss": "Fechar aviso",
    "breadcrumb.ariaLabel": "Trilha de navegação"
  }
}, Ji = /\{(\w+)\}/g;
function Xi(e, t) {
  if (!t) return e;
  const a = { ...e };
  for (const [n, r] of Object.entries(t))
    a[n] = { ...a[n] ?? {}, ...r };
  return a;
}
function Be({
  language: e,
  messagesByLanguage: t,
  fallbackLanguage: a = "en"
}) {
  const n = Xi(Zi, t);
  return {
    language: e,
    messagesByLanguage: n,
    t: (o, l) => {
      const s = n[e] ?? {}, p = n[a] ?? {}, u = s[o] ?? p[o] ?? o;
      return l ? u.replace(Ji, (c, f) => {
        const h = String(f), m = l[h];
        return m == null ? c : String(m);
      }) : u;
    }
  };
}
const er = Be({ language: "es" }), da = ht(er);
function Fo({
  children: e,
  language: t,
  messages: a,
  fallbackLanguage: n = "es"
}) {
  const r = ge(
    () => Be({ language: t, messagesByLanguage: a, fallbackLanguage: n }),
    [t, a, n]
  );
  return /* @__PURE__ */ i(da.Provider, { value: r, children: e });
}
function xe() {
  return vt(da);
}
const tr = {
  // v3: the state's tint, a 1px border of its colour and the dark tone for
  // text; the icon carries the shape (never colour alone).
  info: "bg-info-soft border-info/30 text-info-dark",
  success: "bg-success-soft border-success/30 text-success-dark",
  warning: "bg-warning-soft border-warning/30 text-warning-dark",
  error: "bg-error-soft border-error/30 text-error-dark"
}, ar = {
  info: ra,
  success: ia,
  warning: oa,
  error: bt
}, nr = X(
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
    const { t: u } = xe(), c = ar[e];
    return /* @__PURE__ */ v(
      "div",
      {
        ref: p,
        role: "alert",
        className: g(
          "flex gap-3 px-4 py-3.5 rounded-xl border",
          tr[e],
          l
        ),
        ...s,
        children: [
          !o && /* @__PURE__ */ i(c, { "aria-hidden": "true", className: "flex-shrink-0 w-[18px] h-[18px] mt-0.5" }),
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
              "aria-label": u("common.dismiss"),
              children: /* @__PURE__ */ i(Ce, { "aria-hidden": "true", className: "w-4 h-4" })
            }
          )
        ]
      }
    );
  }
);
nr.displayName = "Alert";
const ir = "flex w-full items-center gap-2.5 rounded-lg px-3 text-left text-[12px] leading-tight text-[var(--omni-sb-text)] transition-colors duration-150 hover:bg-white/[.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40", rr = "bg-[color-mix(in_srgb,var(--omni-sb-accent)_12.5%,transparent)] text-white font-semibold shadow-[inset_3px_0_0_var(--omni-sb-accent)]", or = "relative flex h-4 w-4 flex-shrink-0 items-center justify-center text-[var(--omni-sb-muted)] [&>svg]:h-4 [&>svg]:w-4", lr = "text-[var(--omni-sb-accent-ink)]";
function sr({
  item: e,
  collapsed: t,
  active: a,
  expanded: n,
  hasChildren: r,
  onPress: o,
  onAnchorClick: l
}) {
  const s = g(
    ir,
    t ? "min-h-[38px] justify-center px-0" : "min-h-[36px] py-1.5",
    a && rr,
    r && !t && "font-semibold"
  ), p = /* @__PURE__ */ v(fe, { children: [
    /* @__PURE__ */ i("span", { className: g(or, a && lr), children: e.icon ?? /* @__PURE__ */ i("span", { className: "h-1.5 w-1.5 rounded-full bg-current opacity-60" }) }),
    !t && /* @__PURE__ */ v(fe, { children: [
      /* @__PURE__ */ i("span", { className: "min-w-0 flex-1 truncate", children: e.label }),
      e.badge != null && e.badge !== "" && /* @__PURE__ */ i("span", { className: "rounded-full bg-[var(--omni-sb-badge)] px-1.5 py-px text-2xs font-bold leading-4 tabular-nums text-white", children: e.badge }),
      e.tag && /* @__PURE__ */ i("span", { className: "rounded border border-white/20 px-1 text-2xs font-semibold uppercase tracking-[.06em] text-[var(--omni-sb-muted)]", children: e.tag }),
      a && !r && /* @__PURE__ */ i("span", { "aria-hidden": "true", className: "h-1 w-1 flex-shrink-0 rounded-full bg-[var(--omni-sb-accent)]" }),
      r && /* @__PURE__ */ i(
        _e,
        {
          "aria-hidden": "true",
          className: g("h-3.5 w-3.5 text-[var(--omni-sb-muted)] transition-transform", n && "rotate-180")
        }
      )
    ] }),
    t && r && /* @__PURE__ */ i(gt, { "aria-hidden": "true", className: "absolute right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-white/50" })
  ] }), u = {
    id: e.elementId,
    className: g(s, t && "relative"),
    title: t ? e.label : void 0,
    "aria-current": a && !r ? "page" : void 0
  };
  return e.href && !r ? /* @__PURE__ */ i("a", { href: e.href, onClick: l, ...u, children: p }) : /* @__PURE__ */ i("button", { type: "button", onClick: o, "aria-expanded": r ? n : void 0, ...u, children: p });
}
function ct({ item: e, collapsed: t, activeId: a, isExpanded: n, toggle: r, onItemClick: o, onCollapsedChange: l, level: s }) {
  const p = !!e.children && e.children.length > 0, u = e.active || e.id === a, c = p && n(e), f = (E) => {
    E.ctrlKey || E.metaKey || E.shiftKey || E.button !== 0 || (E.preventDefault(), o?.(e), e.onClick?.());
  }, h = () => {
    if (p) {
      t ? (l?.(!1), c || r(e)) : r(e), o?.(e), e.onClick?.();
      return;
    }
    o?.(e), e.onClick?.();
  }, m = p && c && !t && /* @__PURE__ */ i("div", { className: g("mt-0.5 space-y-px", e.kind === "section" ? "ml-5 border-l border-white/[.11] pl-1.5" : "ml-4"), children: e.children.map((E) => /* @__PURE__ */ i(
    ct,
    {
      item: E,
      collapsed: t,
      activeId: a,
      isExpanded: n,
      toggle: r,
      onItemClick: o,
      onCollapsedChange: l,
      level: s + 1
    },
    E.id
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
    p && /* @__PURE__ */ i("div", { className: g("space-y-px", !t && "ml-5 border-l border-white/[.11] pl-1.5"), children: e.children.map((E) => /* @__PURE__ */ i(
      ct,
      {
        item: E,
        collapsed: t,
        activeId: a,
        isExpanded: n,
        toggle: r,
        onItemClick: o,
        onCollapsedChange: l,
        level: s + 1
      },
      E.id
    )) })
  ] }) : /* @__PURE__ */ v("div", { children: [
    e.dividerBefore && /* @__PURE__ */ i("div", { className: "my-2 border-t border-white/[.11]", role: "separator" }),
    /* @__PURE__ */ i(
      sr,
      {
        item: e,
        collapsed: t,
        active: u,
        expanded: c,
        hasChildren: p,
        onPress: h,
        onAnchorClick: f
      }
    ),
    m
  ] });
}
function St({ selector: e, collapsed: t }) {
  const { t: a } = xe(), { active: n, options: r, onSelect: o } = e, l = r.length > 1 || r.length === 1 && n == null, [s, p] = ie(!1), [u, c] = ie(""), [f, h] = ie(null), m = ce(null), E = ce(null), D = e.searchThreshold ?? 8, A = r.length >= D, S = U(() => {
    const y = m.current?.getBoundingClientRect();
    y && h(t ? { left: y.right + 10, top: y.top, width: 250 } : { left: y.left, top: y.bottom + 6, width: Math.max(y.width, 230) });
  }, [t]);
  za(() => {
    s && S();
  }, [s, S]), de(() => {
    if (!s) return;
    const y = (Q) => {
      Q.key === "Escape" && (p(!1), m.current?.focus());
    }, L = (Q) => {
      const H = Q.target;
      E.current?.contains(H) || m.current?.contains(H) || p(!1);
    };
    return document.addEventListener("keydown", y), document.addEventListener("mousedown", L), window.addEventListener("resize", S), () => {
      document.removeEventListener("keydown", y), document.removeEventListener("mousedown", L), window.removeEventListener("resize", S);
    };
  }, [s, S]), de(() => {
    s || c("");
  }, [s]);
  const k = ge(() => {
    const y = u.trim().toLowerCase();
    return y ? r.filter((L) => L.label.toLowerCase().includes(y)) : r;
  }, [r, u]), N = (n?.initial ?? n?.label ?? "?").trim().charAt(0).toUpperCase(), b = e.caption ?? a("sidebar.project"), d = (y) => {
    y.disabled || (p(!1), o?.(y));
  };
  return /* @__PURE__ */ v("div", { className: g(t ? "my-2" : "mb-1"), children: [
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
        ref: m,
        type: "button",
        disabled: !l,
        "aria-haspopup": "listbox",
        "aria-expanded": s,
        "aria-label": t ? `${b}: ${n?.label ?? ""}` : void 0,
        title: t ? n?.label : void 0,
        onClick: () => {
          if (l) {
            if (t) {
              p((y) => !y);
              return;
            }
            p((y) => !y);
          }
        },
        className: g(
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
              children: N
            }
          ),
          !t && /* @__PURE__ */ v(fe, { children: [
            /* @__PURE__ */ v("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ i("span", { className: "block truncate text-[12px] font-semibold leading-tight text-white", children: n?.label ?? a("sidebar.chooseProject") }),
              n?.meta && /* @__PURE__ */ i("span", { className: "block truncate text-[11px] leading-tight text-[var(--omni-sb-muted)]", children: n.meta })
            ] }),
            l && /* @__PURE__ */ i(
              _e,
              {
                "aria-hidden": "true",
                className: g("h-4 w-4 flex-shrink-0 text-[var(--omni-sb-muted)] transition-transform", s && "rotate-180")
              }
            )
          ] })
        ]
      }
    ),
    s && f && Ba(
      /* @__PURE__ */ v(
        "div",
        {
          ref: E,
          role: "listbox",
          "aria-label": e.menuTitle ?? a("sidebar.changeProject"),
          "data-dropdown-surface": "list",
          style: { position: "fixed", left: f.left, top: f.top, width: f.width },
          className: "z-[1000] max-h-[60vh] overflow-y-auto rounded-xl border border-[var(--omni-line)] bg-white p-1.5 font-sans text-[12px] text-[var(--omni-text)] shadow-[var(--omni-shadow-menu)]",
          children: [
            /* @__PURE__ */ i("div", { className: "px-2.5 pb-1 pt-1.5 text-2xs font-semibold uppercase tracking-[.1em] text-[var(--omni-muted)]", children: e.menuTitle ?? a("sidebar.changeProject") }),
            A && /* @__PURE__ */ v("label", { className: "mx-1 mb-1.5 flex items-center gap-1.5 rounded-lg border border-[var(--omni-line)] px-2 py-1.5 text-[var(--omni-muted)] focus-within:border-[var(--omni-accent)]", children: [
              /* @__PURE__ */ i(Un, { "aria-hidden": "true", className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ i(
                "input",
                {
                  autoFocus: !0,
                  value: u,
                  onChange: (y) => c(y.target.value),
                  placeholder: e.searchPlaceholder ?? a("sidebar.searchProject"),
                  className: "min-w-0 flex-1 bg-transparent text-[12px] text-[var(--omni-text)] outline-none placeholder:text-[var(--omni-muted)]"
                }
              )
            ] }),
            k.length === 0 && /* @__PURE__ */ i("div", { className: "px-2.5 py-2 text-[var(--omni-muted)]", children: e.emptyLabel ?? a("sidebar.noProjects") }),
            k.map((y) => {
              const L = y.id === n?.id;
              return /* @__PURE__ */ v(
                "button",
                {
                  type: "button",
                  role: "option",
                  "aria-selected": L,
                  disabled: y.disabled,
                  onClick: () => d(y),
                  className: g(
                    "flex w-full items-center gap-2 rounded-[7px] px-2.5 py-2 text-left leading-tight",
                    L ? "bg-[var(--omni-active)] font-semibold text-[var(--omni-accent)]" : "hover:bg-[var(--omni-canvas)]",
                    y.disabled && "cursor-default text-[var(--omni-muted)] hover:bg-transparent"
                  ),
                  children: [
                    /* @__PURE__ */ i("span", { className: "flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center", children: L && /* @__PURE__ */ i(qe, { "aria-hidden": "true", className: "h-3.5 w-3.5" }) }),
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
function pt(e, t, a) {
  let n = !1;
  for (const r of e)
    r.children && r.children.length > 0 ? pt(r.children, t, a) && (a.push(r.id), n = !0) : (r.id === t || r.active) && (n = !0);
  return n;
}
const ua = X(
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
    onExpandedChange: u,
    className: c,
    ...f
  }, h) => {
    const m = p !== void 0, [E, D] = ie(() => {
      const k = [];
      return pt(e, o, k), new Set(k);
    });
    de(() => {
      if (m) return;
      const k = [];
      pt(e, o, k), k.length !== 0 && D((N) => {
        const b = new Set(N);
        return k.forEach((d) => b.add(d)), b;
      });
    }, [e, o, m]);
    const A = U(
      (k) => m ? p.includes(k.id) : E.has(k.id),
      [m, p, E]
    ), S = U(
      (k) => {
        const N = !A(k);
        if (m) {
          u?.(k.id, N);
          return;
        }
        D((b) => {
          const d = new Set(b);
          return N ? d.add(k.id) : d.delete(k.id), d;
        }), u?.(k.id, N);
      },
      [m, A, u]
    );
    return /* @__PURE__ */ v(
      "aside",
      {
        ref: h,
        "data-omni-sidebar": "",
        "data-collapsed": n ? "" : void 0,
        className: g(
          "flex flex-shrink-0 flex-col overflow-hidden [background:var(--omni-sb-bg)] font-sans text-[var(--omni-sb-text)]",
          "transition-[width] duration-200",
          "m-3 h-[calc(100%-24px)] rounded-[14px] border border-[var(--omni-navy-line)] shadow-[0_2px_8px_#1A124008]",
          n ? "w-16" : "w-[250px]",
          c
        ),
        ...f,
        children: [
          /* @__PURE__ */ v("nav", { className: g("scrollbar-thin flex-1 overflow-y-auto overflow-x-hidden", n ? "px-2 py-2" : "px-2.5 py-2.5"), children: [
            s && !e.some((k) => k.kind === "project-selector") && /* @__PURE__ */ i(St, { selector: s, collapsed: n }),
            e.map(
              (k) => k.kind === "project-selector" ? s ? /* @__PURE__ */ i(St, { selector: s, collapsed: n }, k.id) : null : /* @__PURE__ */ i(
                ct,
                {
                  item: k,
                  collapsed: n,
                  activeId: o,
                  isExpanded: A,
                  toggle: S,
                  onItemClick: l,
                  onCollapsedChange: r,
                  level: 0
                },
                k.id
              )
            )
          ] }),
          n ? a && /* @__PURE__ */ i("div", { className: "border-t border-white/[.11] p-2", children: a }) : t && /* @__PURE__ */ i("div", { className: "border-t border-white/[.11] p-2.5", children: t })
        ]
      }
    );
  }
);
ua.displayName = "Sidebar";
function cr(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t[0]).join("").toUpperCase();
}
function _t({ name: e, initials: t, src: a }) {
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
const pr = X(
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
    onSignOut: u,
    signOutLabel: c,
    collapsed: f = !1,
    children: h,
    className: m,
    ...E
  }, D) => {
    const { t: A } = xe(), S = a ?? cr(e);
    return f ? /* @__PURE__ */ v("div", { ref: D, "data-omni-sidebar-account": "", className: g("flex justify-center py-1", m), title: e, ...E, children: [
      /* @__PURE__ */ i(_t, { name: e, initials: S, src: n }),
      /* @__PURE__ */ i("span", { className: "sr-only", children: e })
    ] }) : /* @__PURE__ */ v("div", { ref: D, "data-omni-sidebar-account": "", className: g("flex flex-col gap-0.5 px-1", m), ...E, children: [
      r && /* @__PURE__ */ i("div", { className: "px-2 pb-1.5", children: /* @__PURE__ */ v("span", { className: "inline-flex items-center rounded-md border border-white/25 bg-white/10 px-2 py-0.5 text-2xs font-bold tracking-wide tabular-nums text-white/90", children: [
        "v",
        r
      ] }) }),
      h,
      o && o.length > 1 && /* @__PURE__ */ v("div", { className: "flex items-center gap-2.5 px-2 py-1", children: [
        /* @__PURE__ */ i(Nn, { "aria-hidden": "true", className: "h-4 w-4 flex-shrink-0 text-[var(--omni-sb-muted)]" }),
        /* @__PURE__ */ i(
          "div",
          {
            role: "group",
            "aria-label": p ?? A("sidebar.language"),
            className: "inline-flex overflow-hidden rounded-lg border border-white/30 bg-white/[.04]",
            children: o.map((k) => {
              const N = k.code === l;
              return /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  "aria-pressed": N,
                  onClick: () => s?.(k.code),
                  className: g(
                    "border-r border-white/20 px-2.5 py-1 text-2xs font-semibold uppercase tracking-wide transition-colors last:border-r-0",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60",
                    N ? "bg-white text-[var(--omni-navy)]" : "text-[var(--omni-sb-text)] hover:bg-white/10"
                  ),
                  children: k.label ?? k.code.toUpperCase()
                },
                k.code
              );
            })
          }
        )
      ] }),
      u && /* @__PURE__ */ v(
        "button",
        {
          type: "button",
          onClick: u,
          className: "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[12px] text-[var(--omni-sb-text)] transition-colors hover:bg-white/[.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
          children: [
            /* @__PURE__ */ i(In, { "aria-hidden": "true", className: "h-4 w-4 text-[var(--omni-sb-muted)]" }),
            /* @__PURE__ */ i("span", { children: c ?? A("sidebar.signOut") })
          ]
        }
      ),
      /* @__PURE__ */ v("div", { className: "mt-1 flex items-center gap-2.5 border-t border-white/[.11] px-2 pt-2.5", children: [
        /* @__PURE__ */ i(_t, { name: e, initials: S, src: n }),
        /* @__PURE__ */ v("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ i("div", { className: "truncate text-[12px] font-semibold text-white", children: e }),
          t && /* @__PURE__ */ i("div", { className: "truncate text-2xs text-[var(--omni-sb-muted)]", children: t })
        ] })
      ] })
    ] });
  }
);
pr.displayName = "SidebarAccount";
const dr = [
  "M461.823 2.25586C465.977 2.25586 469.344 5.62337 469.344 9.7774V43.4767L491.037 30.4118C494.595 28.2686 499.217 29.4159 501.361 32.9744C503.504 36.5329 502.356 41.155 498.798 43.2982L475.344 57.4237L499.386 75.182C502.728 77.65 503.435 82.3595 500.967 85.7009C498.499 89.0422 493.79 89.7502 490.449 87.2821L469.344 71.6936V81.232C469.344 85.3861 465.977 88.7536 461.823 88.7536C457.669 88.7536 454.301 85.3861 454.301 81.232V9.7774C454.301 5.62337 457.669 2.25586 461.823 2.25586Z",
  "M342.982 69.5385C342.982 65.3844 346.35 62.0169 350.504 62.0169C354.658 62.0169 358.025 65.3844 358.025 69.5385C358.025 74.9499 355.948 79.7446 352.235 83.1311C348.605 86.4418 343.869 88.002 339.11 88.002C328.953 88.002 319.665 80.8565 319.665 69.5385L319.665 33.7817L312.144 33.7817C307.99 33.7817 304.622 30.4143 304.622 26.2602C304.622 22.1061 308.007 18.8038 312.144 18.7386L319.665 18.7386L319.665 9.02577C319.665 4.87173 323.562 1.50423 327.716 1.50423C331.87 1.50423 334.708 4.87174 334.708 9.02577L334.708 18.8038C334.708 18.8038 347.119 18.8038 350.88 18.8038C354.641 18.8038 357.993 22.3736 358.025 26.3253C358.056 30.0868 354.641 33.7817 351.256 33.7817L334.669 33.8469C334.669 33.8469 334.63 66.8702 334.669 69.5385C334.708 72.2067 336.926 73.1057 339.11 72.9589C341.123 72.8235 342.982 71.4546 342.982 69.5385Z",
  "M285.819 18.8047C289.973 18.8047 293.34 22.1722 293.34 26.3262L293.34 78.977C293.34 83.131 289.973 86.4986 285.819 86.4986C281.665 86.4986 278.297 83.131 278.297 78.977L278.297 26.3262C278.297 22.1722 281.665 18.8047 285.819 18.8047Z",
  "M293.34 7.52154C293.34 11.6756 289.973 15.0431 285.819 15.0431C281.665 15.0431 278.297 11.6756 278.297 7.52154C278.297 3.36751 281.665 0 285.819 0C289.973 0 293.34 3.36751 293.34 7.52154Z",
  "M221.66 37.9902C218.992 39.9468 218.125 42.028 218.125 43.6256V79.7288C218.125 83.8828 214.757 87.2503 210.603 87.2503C206.449 87.2503 203.082 83.8828 203.082 79.7288V43.6256C203.082 36.0843 207.265 29.8918 212.764 25.8594C218.267 21.8238 225.506 19.5566 233.168 19.5566C240.83 19.5566 248.068 21.8238 253.571 25.8594C259.07 29.8918 263.254 36.0843 263.254 43.6256V79.7288C263.254 83.8828 259.886 87.2503 255.732 87.2503C251.578 87.2503 248.211 83.8828 248.211 79.7288V43.6256C248.211 42.028 247.343 39.9468 244.675 37.9902C242.012 36.0369 237.968 34.5997 233.168 34.5997C228.368 34.5997 224.324 36.0369 221.66 37.9902Z",
  "M101.315 37.2383C98.6474 39.1949 97.78 41.276 97.78 42.8736V78.977C97.78 83.1311 94.4125 86.4986 90.2585 86.4986C86.1044 86.4986 82.7369 83.1311 82.7369 78.977V42.8736C82.7369 35.3324 86.9209 29.1398 92.4195 25.1074C97.9227 21.0718 105.161 18.8047 112.823 18.8047C120.485 18.8047 127.724 21.0718 133.227 25.1074C133.974 25.6553 134.696 26.2429 135.388 26.8684C136.079 26.2429 136.802 25.6553 137.549 25.1074C143.052 21.0718 150.29 18.8047 157.952 18.8047C165.615 18.8047 172.853 21.0718 178.356 25.1074C183.855 29.1398 188.039 35.3324 188.039 42.8736V78.977C188.039 83.1311 184.671 86.4986 180.517 86.4986C176.363 86.4986 172.995 83.1311 172.995 78.977V42.8736C172.995 41.276 172.128 39.1949 169.46 37.2383C166.796 35.2849 162.752 33.8478 157.952 33.8478C153.152 33.8478 149.108 35.2849 146.445 37.2383C143.777 39.1949 142.909 41.276 142.909 42.8736V78.977C142.909 83.1311 139.542 86.4986 135.388 86.4986C131.234 86.4986 127.866 83.1311 127.866 78.977V42.8736C127.866 41.276 126.999 39.1949 124.331 37.2383C121.667 35.2849 117.623 33.8478 112.823 33.8478C108.023 33.8478 103.979 35.2849 101.315 37.2383Z",
  "M33.8469 72.2074C44.232 72.2074 52.6508 63.7887 52.6508 53.4036C52.6508 43.0185 44.232 34.5997 33.8469 34.5997C23.4619 34.5997 15.0431 43.0185 15.0431 53.4036C15.0431 63.7887 23.4619 72.2074 33.8469 72.2074ZM33.8469 87.2505C52.5401 87.2505 67.6939 72.0967 67.6939 53.4036C67.6939 34.7104 52.5401 19.5566 33.8469 19.5566C15.1538 19.5566 0 34.7104 0 53.4036C0 72.0967 15.1538 87.2505 33.8469 87.2505Z",
  "M406.163 31.8284C391.462 31.8284 384.05 38.91 384.05 52.6503C384.05 66.0164 391.652 73.1765 406.163 73.5729L412.797 73.2002L410.517 84.7943C413.417 82.4323 416.757 79.4775 419.958 76.1097C427.086 68.611 429.382 62.5887 429.382 52.6503C429.382 40.0282 420.865 31.8284 406.163 31.8284ZM369.308 52.2546C369.308 32.4405 385.971 16.5469 406.163 16.5469C426.356 16.5469 443.019 32.3745 443.019 52.2546C443.019 71.078 436.853 76.1497 429.382 84.0091C421.708 92.0832 411.652 97.2378 409.014 99.0234C405.104 101.669 399.987 98.7977 399.987 94.2567L397.687 84.0091C380.644 84.0091 369.308 71.078 369.308 52.2546Z"
];
function ma({ caption: e, className: t }) {
  return /* @__PURE__ */ v("div", { "data-omni-powered-by": "", className: g("flex items-center gap-2 whitespace-nowrap", t), children: [
    /* @__PURE__ */ i("span", { className: "hidden text-[10px] font-medium uppercase tracking-[.12em] text-[#C9C4E6] sm:inline", children: e }),
    /* @__PURE__ */ i("span", { className: "inline-flex items-center rounded-[5px] bg-[#4D4A9D] px-1.5 py-[5px] text-white", children: /* @__PURE__ */ i("svg", { viewBox: "0 0 503 101", role: "img", "aria-label": "omnitok", className: "block h-[13px] w-auto", fill: "currentColor", children: dr.map((a) => /* @__PURE__ */ i("path", { fillRule: "evenodd", clipRule: "evenodd", d: a }, a)) }) })
  ] });
}
const fa = X(
  ({ brand: e, brandText: t, label: a, poweredBy: n = !0, poweredByCaption: r, actions: o, onMenuToggle: l, menuLabel: s, className: p, ...u }, c) => {
    const { t: f } = xe(), h = e != null || t != null && t !== "";
    return /* @__PURE__ */ v(
      "header",
      {
        ref: c,
        "data-omni-brand-header": "",
        className: g(
          "flex h-[42px] flex-shrink-0 items-center gap-3.5 border-b border-[var(--omni-navy-border)] [background:var(--omni-header-bg)] px-4 font-sans text-[#E4DFF3]",
          p
        ),
        ...u,
        children: [
          l && /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: l,
              "aria-label": s ?? f("header.toggleMenu"),
              className: "-ml-1.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-md text-[#BEB6D8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
              children: /* @__PURE__ */ i(zn, { className: "h-[18px] w-[18px]", "aria-hidden": "true" })
            }
          ),
          h && /* @__PURE__ */ i("div", { "data-omni-brand": "", className: "flex min-w-0 flex-shrink-0 items-center [&_img]:max-h-6 [&_img]:w-auto [&_img]:max-w-[160px]", children: e ?? /* @__PURE__ */ i("span", { className: "truncate font-display text-[15px] font-bold tracking-[-.01em] text-white", children: t }) }),
          a != null && a !== "" && /* @__PURE__ */ i(
            "div",
            {
              "data-omni-brand-label": "",
              className: g(
                "hidden min-w-0 truncate text-[11px] uppercase tracking-[.06em] text-[#C9C4E6] md:block",
                h && "border-l border-white/[.15] pl-3.5"
              ),
              children: a
            }
          ),
          /* @__PURE__ */ v("div", { className: "ml-auto flex flex-shrink-0 items-center gap-3", children: [
            o,
            n && /* @__PURE__ */ i(ma, { caption: r ?? f("header.poweredBy") })
          ] })
        ]
      }
    );
  }
);
fa.displayName = "BrandHeader";
const At = "(min-width: 1024px)";
function ur() {
  const [e, t] = ie(
    () => typeof window > "u" || typeof window.matchMedia != "function" ? !0 : window.matchMedia(At).matches
  );
  return de(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function") return;
    const a = window.matchMedia(At), n = () => t(a.matches);
    return a.addEventListener("change", n), () => a.removeEventListener("change", n);
  }, []), e;
}
const mr = X(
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
    onSidebarExpandedChange: u,
    sidebarCollapsed: c,
    onSidebarCollapsedChange: f,
    brandHeader: h,
    header: m,
    hideSidebar: E = !1,
    hideHeader: D = !1,
    rightPanel: A,
    rightPanelWidth: S = "360px",
    mainClassName: k,
    className: N,
    ...b
  }, d) => {
    const { t: y } = xe(), [L, Q] = ie(!1), H = c ?? L, _ = U(
      (q) => {
        c === void 0 && Q(q), f?.(q);
      },
      [c, f]
    ), [I, V] = ie(!1), K = ur(), z = !!t, M = !!m;
    de(() => {
      K && V(!1);
    }, [K]);
    const J = () => {
      K ? _(!H) : V((q) => !q);
    }, Z = /* @__PURE__ */ i(
      ua,
      {
        items: a,
        footer: n,
        footerCollapsed: r,
        collapsed: K ? H : !1,
        onCollapsedChange: _,
        activeId: o,
        projectSelector: s,
        expandedIds: p,
        onExpandedChange: u,
        onItemClick: (q) => {
          l?.(q), V(!1);
        }
      }
    ), te = /* @__PURE__ */ v("div", { className: "flex min-h-0 flex-1 overflow-hidden", children: [
      /* @__PURE__ */ i(
        "main",
        {
          "data-omni-main": "",
          className: g("flex-1 overflow-y-auto", k ?? "p-6", A && "hidden md:block"),
          children: e
        }
      ),
      A && /* @__PURE__ */ i(
        "aside",
        {
          "data-omni-right-panel": "",
          className: g(
            "w-full flex-shrink-0 overflow-y-auto bg-white md:w-[var(--panel-width)]",
            // Docked panel with the left corners rounded (.omni-panel spec).
            "md:my-3 md:rounded-l-[18px] md:border md:border-r-0 md:border-neutral-200 md:shadow-card"
          ),
          style: { "--panel-width": S },
          children: A
        }
      )
    ] });
    return /* @__PURE__ */ v(
      "div",
      {
        ref: d,
        "data-omni-shell": "v3",
        className: g("flex h-screen flex-col bg-[var(--omni-canvas)] font-sans text-[var(--omni-text)]", N),
        ...b,
        children: [
          !D && (M ? m : /* @__PURE__ */ i(fa, { ...h, onMenuToggle: E ? void 0 : J })),
          /* @__PURE__ */ v("div", { className: "flex min-h-0 flex-1", children: [
            !E && /* @__PURE__ */ v(fe, { children: [
              !z && I && /* @__PURE__ */ i(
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
                  className: g(
                    "z-50 flex-shrink-0 transition-transform duration-300 lg:static lg:z-auto lg:h-full lg:translate-x-0 lg:transform-none",
                    "fixed bottom-0 left-0 top-[42px]",
                    !z && I ? "translate-x-0" : "-translate-x-full",
                    z && "translate-x-0"
                  ),
                  children: z ? t : Z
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
mr.displayName = "Layout";
const fr = X(
  ({
    items: e,
    showHomeIcon: t = !1,
    separator: a,
    maxItems: n,
    className: r,
    ...o
  }, l) => {
    const { t: s } = xe(), p = () => a || /* @__PURE__ */ i(gt, { className: "w-3.5 h-3.5 text-neutral-400 mx-1.5", "aria-hidden": "true" }), u = (h, m, E) => {
      const D = /* @__PURE__ */ v(fe, { children: [
        m === 0 && t && /* @__PURE__ */ i(Cn, { className: "w-3.5 h-3.5 mr-1", "aria-hidden": "true" }),
        h.icon && /* @__PURE__ */ i("span", { className: "mr-1", children: h.icon }),
        h.label
      ] }), A = g(
        "inline-flex items-center text-xs",
        E ? "font-semibold text-neutral-800" : "text-neutral-500 hover:text-neutral-800 hover:underline transition-colors"
      );
      return h.href && !E ? /* @__PURE__ */ i("a", { href: h.href, className: A, children: D }) : /* @__PURE__ */ i("span", { className: A, children: D });
    };
    let c = e;
    if (n && e.length > n && n) {
      const h = e.slice(0, 1), m = e.slice(-(n - 2));
      c = [
        ...h,
        { label: "..." },
        ...m
      ];
    }
    return /* @__PURE__ */ i("nav", { ref: l, "aria-label": s("breadcrumb.ariaLabel"), className: r, ...o, children: /* @__PURE__ */ i("ol", { className: "flex items-center flex-wrap", children: c.map((h, m) => {
      const E = m === c.length - 1;
      return /* @__PURE__ */ v("li", { className: "inline-flex items-center", children: [
        u(h, m, E),
        !E && p()
      ] }, m);
    }) }) });
  }
);
fr.displayName = "Breadcrumb";
const xr = X(
  ({ onClose: e, title: t, description: a, children: n, footer: r, className: o, ...l }, s) => {
    const { t: p } = xe();
    return /* @__PURE__ */ v(
      "div",
      {
        ref: s,
        className: g("flex flex-col h-full bg-white animate-slide-in-right motion-reduce:animate-none", o),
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
                "aria-label": p("common.close"),
                children: /* @__PURE__ */ i(Ce, { "aria-hidden": "true", className: "w-[18px] h-[18px]" })
              }
            )
          ] }),
          /* @__PURE__ */ i("div", { className: "flex-1 overflow-y-auto px-5 py-4 text-[13px] leading-5 text-neutral-700", children: n }),
          r && /* @__PURE__ */ i("div", { className: "flex items-center justify-end gap-2 px-5 py-3 border-t border-neutral-200 bg-[#FAFAFC] flex-shrink-0", children: r })
        ]
      }
    );
  }
);
xr.displayName = "SidePanel";
function vr({
  columns: e,
  data: t,
  rowKey: a,
  sortColumn: n,
  sortDirection: r,
  onSort: o,
  onRowClick: l,
  loading: s = !1,
  emptyMessage: p = "No data available",
  striped: u = !1,
  hoverable: c = !0,
  compact: f = !1,
  className: h,
  ...m
}, E) {
  const D = (b, d) => typeof a == "function" ? a(b) : String(b[a] ?? d), A = (b, d, y) => d.render ? d.render(b, y) : d.accessor ? String(b[d.accessor] ?? "") : "", S = (b) => {
    if (!b.sortable || !o) return;
    let d = "asc";
    n === b.key && (r === "asc" ? d = "desc" : r === "desc" && (d = null)), o(b.key, d);
  }, k = (b) => {
    if (!b.sortable) return null;
    const d = n === b.key, y = g(
      "w-3.5 h-3.5 ml-1 flex-shrink-0",
      d ? "text-primary-ink" : "text-neutral-400"
    );
    return d && r === "asc" ? /* @__PURE__ */ i(Xa, { className: y }) : d && r === "desc" ? /* @__PURE__ */ i(Ga, { className: y }) : /* @__PURE__ */ i(Za, { className: y });
  }, N = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
  };
  return /* @__PURE__ */ i("div", { className: "overflow-x-auto", children: /* @__PURE__ */ v(
    "table",
    {
      ref: E,
      className: g("w-full border-collapse", h),
      ...m,
      children: [
        /* @__PURE__ */ i("thead", { className: "bg-white border-b border-neutral-200", children: /* @__PURE__ */ i("tr", { children: e.map((b) => /* @__PURE__ */ i(
          "th",
          {
            className: g(
              "text-2xs font-semibold uppercase tracking-[.06em] text-neutral-500 whitespace-nowrap",
              f ? "px-3 py-2" : "px-4 py-3",
              N[b.align || "left"],
              b.sortable && "cursor-pointer select-none hover:text-neutral-800"
            ),
            style: { width: b.width },
            onClick: () => S(b),
            children: /* @__PURE__ */ v("div", { className: g(
              "flex items-center",
              b.align === "center" && "justify-center",
              b.align === "right" && "justify-end"
            ), children: [
              b.header,
              k(b)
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
        ) }) : t.map((b, d) => /* @__PURE__ */ i(
          "tr",
          {
            className: g(
              "transition-colors",
              u && d % 2 === 1 && "bg-neutral-50",
              c && "hover:bg-neutral-50",
              l && "cursor-pointer"
            ),
            onClick: () => l?.(b, d),
            children: e.map((y) => /* @__PURE__ */ i(
              "td",
              {
                className: g(
                  "text-neutral-700 text-[13px] leading-5",
                  f ? "px-3 py-2" : "px-4 py-3",
                  N[y.align || "left"]
                ),
                children: A(b, y, d)
              },
              y.key
            ))
          },
          D(b, d)
        )) })
      ]
    }
  ) });
}
const qo = X(vr), xa = ht(null), hr = {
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
}, gr = {
  sm: "px-3 py-1.5 text-2xs",
  md: "px-[15px] py-2 text-xs",
  lg: "px-5 py-2.5 text-[13px]"
}, br = X(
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
    ...u
  }, c) => {
    const [f, h] = ie(
      a || e[0]?.id || ""
    ), m = t ?? f, E = hr[r], D = (A) => {
      t === void 0 && h(A), n?.(A);
    };
    return /* @__PURE__ */ i(xa.Provider, { value: { activeId: m }, children: /* @__PURE__ */ v("div", { ref: c, className: s, ...u, children: [
      /* @__PURE__ */ i(
        "div",
        {
          role: "tablist",
          className: g(
            "flex",
            E.list,
            o ? "w-full" : "flex-wrap"
          ),
          children: e.map((A) => /* @__PURE__ */ v(
            "button",
            {
              role: "tab",
              type: "button",
              "aria-selected": m === A.id,
              "aria-controls": `tabpanel-${A.id}`,
              disabled: A.disabled,
              onClick: () => D(A.id),
              className: g(
                "flex items-center justify-center gap-[7px] font-semibold transition-[background-color,border-color,box-shadow,color] duration-150 min-w-0",
                E.tab,
                gr[l],
                m === A.id ? E.active : E.inactive,
                o && "flex-1",
                A.disabled && "opacity-50 cursor-not-allowed"
              ),
              children: [
                r === "default" && m === A.id && /* @__PURE__ */ i(qe, { "aria-hidden": "true", className: "w-3.5 h-3.5 shrink-0", strokeWidth: 3 }),
                A.icon,
                /* @__PURE__ */ i("span", { className: "truncate", children: A.label }),
                A.badge !== void 0 && /* @__PURE__ */ i(
                  "span",
                  {
                    className: g(
                      "px-1.5 py-0.5 text-2xs font-semibold rounded-full shrink-0 tabular-nums",
                      m === A.id ? "bg-white/20" : "bg-neutral-100 text-neutral-600"
                    ),
                    children: A.badge
                  }
                )
              ]
            },
            A.id
          ))
        }
      ),
      p
    ] }) });
  }
);
br.displayName = "Tabs";
const yr = X(
  ({ id: e, children: t, className: a, ...n }, r) => {
    const o = vt(xa);
    if (!o)
      throw new Error("TabPanel must be used within Tabs");
    return o.activeId !== e ? null : /* @__PURE__ */ i(
      "div",
      {
        ref: r,
        role: "tabpanel",
        id: `tabpanel-${e}`,
        "aria-labelledby": e,
        className: g("pt-4", a),
        ...n,
        children: t
      }
    );
  }
);
yr.displayName = "TabPanel";
const Dt = {
  sm: "h-8 min-w-8 text-xs",
  md: "h-9 min-w-9 text-[13px]",
  lg: "h-10 min-w-10 text-sm"
}, wr = {
  sm: 14,
  md: 16,
  lg: 20
}, kr = X(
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
    itemsPerPageOptions: u,
    onItemsPerPageChange: c,
    infoPosition: f = "start",
    disabled: h = !1,
    size: m = "md",
    className: E,
    ...D
  }, A) => {
    const S = xe(), { t: k } = l ? Be({
      language: l,
      messagesByLanguage: S.messagesByLanguage
    }) : S, b = (() => {
      const M = [], Z = n * 2 + 3 + 2;
      if (t <= Z)
        return Array.from({ length: t }, (R, F) => F + 1);
      const te = Math.max(e - n, 1), q = Math.min(e + n, t), x = te > 2, C = q < t - 1;
      if (!x && C) {
        const R = 1 + 2 * n + 1;
        for (let F = 1; F <= R; F++) M.push(F);
        M.push("ellipsis"), M.push(t);
      } else if (x && !C) {
        M.push(1), M.push("ellipsis");
        const R = t - (2 * n + 1);
        for (let F = R; F <= t; F++) M.push(F);
      } else {
        M.push(1), M.push("ellipsis");
        for (let R = te; R <= q; R++) M.push(R);
        M.push("ellipsis"), M.push(t);
      }
      return M;
    })(), d = wr[m], y = g(
      "flex items-center justify-center rounded-[9px] transition-colors tabular-nums",
      "focus:outline-none focus:ring-2 focus:ring-offset-2",
      "focus:ring-primary",
      Dt[m],
      h && "opacity-50 cursor-not-allowed"
    ), L = ({ page: M, isActive: J }) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        onClick: () => !h && a(M),
        disabled: h,
        "aria-current": J ? "page" : void 0,
        className: g(
          y,
          "px-3",
          J ? "bg-[var(--omni-selected)] text-white font-bold" : "text-neutral-600 hover:bg-primary-soft hover:text-primary-ink"
        ),
        children: M
      }
    ), Q = ({ direction: M, double: J }) => {
      const Z = M === "prev", te = J ? Z ? 1 : t : Z ? e - 1 : e + 1, q = h || (Z ? e === 1 : e === t), x = J ? Z ? ln : cn : Z ? nn : gt;
      return /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          onClick: () => !q && a(te),
          disabled: q,
          "aria-label": k(J ? Z ? "pagination.firstPage" : "pagination.lastPage" : Z ? "pagination.previousPage" : "pagination.nextPage"),
          className: g(
            y,
            q ? "text-neutral-400 cursor-not-allowed" : "text-neutral-600 hover:bg-primary-soft hover:text-primary-ink"
          ),
          children: /* @__PURE__ */ i(x, { size: d })
        }
      );
    }, H = s && p ? (e - 1) * p + 1 : void 0, _ = s && p ? Math.min(e * p, s) : void 0, I = o && s !== void 0, V = Array.isArray(u) && u.length > 0, K = I || V ? /* @__PURE__ */ v("div", { className: "flex items-center gap-2", children: [
      I && /* @__PURE__ */ i("span", { className: "text-xs text-neutral-500 tabular-nums whitespace-nowrap", children: k("pagination.info", {
        start: H ?? "",
        end: _ ?? "",
        total: s
      }) }),
      V && /* @__PURE__ */ i(
        sa,
        {
          size: m,
          disabled: h,
          "aria-label": k("pagination.itemsPerPage"),
          value: p !== void 0 ? String(p) : void 0,
          options: u.map((M) => ({ value: String(M), label: String(M) })),
          onChange: (M) => c?.(Number(M.target.value))
        }
      )
    ] }) : null, z = /* @__PURE__ */ v("div", { className: "flex items-center gap-2", children: [
      r && /* @__PURE__ */ i(Q, { direction: "prev", double: !0 }),
      /* @__PURE__ */ i(Q, { direction: "prev" }),
      /* @__PURE__ */ i("div", { className: "flex items-center gap-1", children: b.map(
        (M, J) => M === "ellipsis" ? /* @__PURE__ */ i(
          "span",
          {
            className: g("px-2 text-neutral-500", Dt[m]),
            children: "..."
          },
          `ellipsis-${J}`
        ) : /* @__PURE__ */ i(L, { page: M, isActive: M === e }, M)
      ) }),
      /* @__PURE__ */ i(Q, { direction: "next" }),
      r && /* @__PURE__ */ i(Q, { direction: "next", double: !0 })
    ] });
    return /* @__PURE__ */ i(
      "nav",
      {
        ref: A,
        role: "navigation",
        "aria-label": k("pagination.ariaLabel"),
        className: g(
          "flex items-center gap-2",
          f === "end" && "justify-between w-full",
          E
        ),
        ...D,
        children: f === "end" ? /* @__PURE__ */ v(fe, { children: [
          z,
          K
        ] }) : /* @__PURE__ */ v(fe, { children: [
          K,
          z
        ] })
      }
    );
  }
);
kr.displayName = "Pagination";
const Nr = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
function Tt(e) {
  return Array.from(e.querySelectorAll(Nr)).filter(
    (t) => !t.closest("[inert]") && t.getClientRects().length > 0
  );
}
function Er(e, t) {
  const a = ce(null);
  de(() => {
    if (!e) return;
    const n = t.current;
    if (!n) return;
    a.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const r = requestAnimationFrame(() => {
      if (n.contains(document.activeElement)) return;
      const l = Tt(n)[0];
      l ? l.focus() : (n.hasAttribute("tabindex") || n.setAttribute("tabindex", "-1"), n.focus());
    }), o = (l) => {
      if (l.key !== "Tab") return;
      const s = Tt(n);
      if (s.length === 0) {
        l.preventDefault();
        return;
      }
      const p = s[0], u = s[s.length - 1], c = document.activeElement;
      l.shiftKey && (c === p || !n.contains(c)) ? (l.preventDefault(), u.focus()) : !l.shiftKey && (c === u || !n.contains(c)) && (l.preventDefault(), p.focus());
    };
    return document.addEventListener("keydown", o), () => {
      cancelAnimationFrame(r), document.removeEventListener("keydown", o);
      const l = a.current;
      a.current = null, l && l.isConnected && l.focus();
    };
  }, [e, t]);
}
const Cr = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-4xl"
}, va = X(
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
    showCloseButton: u = !0,
    centered: c = !0,
    className: f,
    ...h
  }, m) => {
    const { t: E } = xe(), D = ce(null), A = U(
      (N) => {
        D.current = N, typeof m == "function" ? m(N) : m && (m.current = N);
      },
      [m]
    );
    Er(e, D);
    const S = aa(), k = U(
      (N) => {
        N.key === "Escape" && p && t();
      },
      [p, t]
    );
    return de(() => (e && (document.addEventListener("keydown", k), document.body.style.overflow = "hidden"), () => {
      document.removeEventListener("keydown", k), document.body.style.overflow = "";
    }), [e, k]), e ? /* @__PURE__ */ v(
      "div",
      {
        className: "fixed inset-0 z-50 flex overflow-y-auto",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": a ? S : void 0,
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
              className: g(
                "relative flex min-h-full w-full p-4",
                c ? "items-center justify-center" : "items-start justify-center pt-16"
              ),
              children: /* @__PURE__ */ v(
                "div",
                {
                  ref: A,
                  className: g(
                    // v3: radius 18, line border, deep soft shadow; the header is white.
                    "relative w-full bg-white rounded-[18px] border border-neutral-200 shadow-modal",
                    "animate-fade-in",
                    Cr[l],
                    f
                  ),
                  onClick: (N) => N.stopPropagation(),
                  ...h,
                  children: [
                    (a || u) && /* @__PURE__ */ v("div", { className: "flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-neutral-200 rounded-t-[18px]", children: [
                      /* @__PURE__ */ v("div", { className: "min-w-0", children: [
                        a && /* @__PURE__ */ i("h2", { id: S, className: "font-display text-[17px] font-extrabold leading-6 text-neutral-800", children: a }),
                        n && /* @__PURE__ */ i("p", { className: "mt-0.5 text-[13px] leading-5 text-neutral-600", children: n })
                      ] }),
                      u && /* @__PURE__ */ i(
                        "button",
                        {
                          type: "button",
                          onClick: t,
                          className: "p-1.5 -mr-1.5 rounded-lg text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors",
                          "aria-label": E("common.close"),
                          children: /* @__PURE__ */ i(Ce, { "aria-hidden": "true", className: "w-[18px] h-[18px]" })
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
va.displayName = "Modal";
const jr = ({
  message: e,
  confirmText: t = "Confirm",
  cancelText: a = "Cancel",
  confirmVariant: n = "primary",
  onConfirm: r,
  onClose: o,
  loading: l,
  ...s
}) => /* @__PURE__ */ i(
  va,
  {
    ...s,
    onClose: o,
    size: "sm",
    footer: /* @__PURE__ */ v(fe, { children: [
      /* @__PURE__ */ i(Le, { variant: "secondary", onClick: o, disabled: l, children: a }),
      /* @__PURE__ */ i(Le, { variant: n, onClick: r, loading: l, children: t })
    ] }),
    children: /* @__PURE__ */ i("p", { className: "text-[13px] leading-5 text-neutral-700", children: e })
  }
);
jr.displayName = "ConfirmModal";
const Sr = {
  info: "bg-info text-white",
  success: "bg-success text-white",
  warning: "bg-warning text-white",
  error: "bg-error text-white"
}, _r = {
  info: ra,
  success: ia,
  warning: oa,
  error: bt
}, ha = X(
  ({ toast: e, onClose: t, className: a, ...n }, r) => {
    const { t: o } = xe(), [l, s] = ie(!1), p = _r[e.variant];
    de(() => {
      if (requestAnimationFrame(() => s(!0)), e.duration !== 0) {
        const c = setTimeout(() => {
          s(!1), setTimeout(() => t(e.id), 200);
        }, e.duration || 5e3);
        return () => clearTimeout(c);
      }
    }, [e, t]);
    const u = () => {
      s(!1), setTimeout(() => t(e.id), 200);
    };
    return /* @__PURE__ */ v(
      "div",
      {
        ref: r,
        role: "alert",
        className: g(
          "flex items-start gap-2.5 px-4 py-3 rounded-xl shadow-menu min-w-[320px] max-w-md",
          "transition-[opacity,transform] duration-200 motion-reduce:transition-none",
          l ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          Sr[e.variant],
          a
        ),
        ...n,
        children: [
          /* @__PURE__ */ i(p, { "aria-hidden": "true", className: "flex-shrink-0 w-[18px] h-[18px] mt-px" }),
          /* @__PURE__ */ v("div", { className: "flex-1 min-w-0", children: [
            e.title && /* @__PURE__ */ i("p", { className: "text-xs font-semibold leading-4 mb-0.5", children: e.title }),
            /* @__PURE__ */ i("p", { className: "text-[13px] leading-5", children: e.message })
          ] }),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: u,
              className: "flex-shrink-0 p-1 -mr-1 rounded-md hover:bg-white/15 transition-colors",
              "aria-label": o("common.dismiss"),
              children: /* @__PURE__ */ i(Ce, { "aria-hidden": "true", className: "w-4 h-4" })
            }
          )
        ]
      }
    );
  }
);
ha.displayName = "Toast";
const Ar = {
  "top-right": "top-4 right-4",
  "top-left": "top-4 left-4",
  "bottom-right": "bottom-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2"
}, Dr = ({
  position: e = "top-right",
  toasts: t,
  onClose: a
}) => /* @__PURE__ */ i(
  "div",
  {
    className: g(
      "fixed z-50 flex flex-col gap-2",
      Ar[e]
    ),
    children: t.map((n) => /* @__PURE__ */ i(ha, { toast: n, onClose: a }, n.id))
  }
), ga = ht(null), Bo = ({ children: e, position: t = "top-right" }) => {
  const [a, n] = ie([]), r = U((c) => {
    const f = Math.random().toString(36).slice(2, 9);
    return n((h) => [...h, { ...c, id: f }]), f;
  }, []), o = U((c) => {
    n((f) => f.filter((h) => h.id !== c));
  }, []), l = U(
    (c, f) => r({ variant: "success", message: c, title: f }),
    [r]
  ), s = U(
    (c, f) => r({ variant: "error", message: c, title: f }),
    [r]
  ), p = U(
    (c, f) => r({ variant: "warning", message: c, title: f }),
    [r]
  ), u = U(
    (c, f) => r({ variant: "info", message: c, title: f }),
    [r]
  );
  return /* @__PURE__ */ v(ga.Provider, { value: { toasts: a, addToast: r, removeToast: o, success: l, error: s, warning: p, info: u }, children: [
    e,
    /* @__PURE__ */ i(Dr, { position: t, toasts: a, onClose: o })
  ] });
}, Wo = () => {
  const e = vt(ga);
  if (!e)
    throw new Error("useToast must be used within a ToastProvider");
  return e;
}, Tr = X(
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
    loading: u = !1,
    error: c,
    onForgotPassword: f,
    showRememberMe: h = !0,
    showForgotPassword: m = !0,
    footer: E,
    idPrefix: D,
    className: A,
    ...S
  }, k) => {
    const N = xe(), { t: b } = e ? Be({
      language: e,
      messagesByLanguage: N.messagesByLanguage
    }) : N, [d, y] = ie(""), [L, Q] = ie(""), [H, _] = ie(!1), [I, V] = ie(!1), K = (q) => D ? `${D}-${q}` : q, z = (q) => {
      q.preventDefault(), p?.(d, L);
    }, M = a || t, J = M ? /* @__PURE__ */ v(fe, { children: [
      /* @__PURE__ */ i("div", { className: "md:hidden", children: t ?? a }),
      /* @__PURE__ */ i("div", { className: "hidden md:block", children: M })
    ] }) : r ? /* @__PURE__ */ i("span", { className: "font-display text-[22px] font-extrabold tracking-[-.02em] text-[var(--omni-ink)]", children: r }) : null, Z = /* @__PURE__ */ v("form", { onSubmit: z, className: "flex flex-col gap-5", children: [
      /* @__PURE__ */ v("div", { className: "text-left", children: [
        J && /* @__PURE__ */ i(
          "div",
          {
            className: g(
              "mb-7 flex [&_img]:max-h-10 [&_img]:w-auto",
              "justify-start lg:hidden"
            ),
            children: J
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
            /* @__PURE__ */ i(bt, { "aria-hidden": "true", className: "mt-0.5 h-4 w-4 flex-shrink-0" }),
            /* @__PURE__ */ i("span", { children: c })
          ]
        }
      ),
      /* @__PURE__ */ i(
        st,
        {
          id: K("email"),
          label: b("login.emailLabel"),
          type: "email",
          autoComplete: "email",
          value: d,
          onChange: (q) => y(q.target.value),
          placeholder: b("login.emailPlaceholder"),
          leftIcon: /* @__PURE__ */ i(Mn, { "aria-hidden": "true", className: "h-4 w-4" }),
          size: "lg",
          required: !0,
          disabled: u
        }
      ),
      /* @__PURE__ */ i(
        st,
        {
          id: K("password"),
          label: b("login.passwordLabel"),
          type: H ? "text" : "password",
          autoComplete: "current-password",
          value: L,
          onChange: (q) => Q(q.target.value),
          placeholder: b("login.passwordPlaceholder"),
          leftIcon: /* @__PURE__ */ i(On, { "aria-hidden": "true", className: "h-4 w-4" }),
          size: "lg",
          rightIcon: /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: () => _(!H),
              "aria-label": b(H ? "login.hidePassword" : "login.showPassword"),
              "aria-pressed": H,
              className: "grid h-7 w-7 place-items-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800",
              children: H ? /* @__PURE__ */ i(xn, { "aria-hidden": "true", className: "h-4 w-4" }) : /* @__PURE__ */ i(hn, { "aria-hidden": "true", className: "h-4 w-4" })
            }
          ),
          required: !0,
          disabled: u
        }
      ),
      (h || m && f) && /* @__PURE__ */ v("div", { className: "-mt-1 flex items-center justify-between gap-3", children: [
        h ? /* @__PURE__ */ i(
          pa,
          {
            label: b("login.rememberMe"),
            checked: I,
            onChange: (q) => V(q.target.checked)
          }
        ) : /* @__PURE__ */ i("span", {}),
        m && f && /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            onClick: f,
            className: "text-xs font-semibold text-primary-ink underline-offset-2 hover:underline",
            children: b("login.forgotPassword")
          }
        )
      ] }),
      /* @__PURE__ */ i(Le, { type: "submit", variant: "primary", size: "lg", fullWidth: !0, loading: u, className: "mt-1", children: b("login.submit") }),
      E && /* @__PURE__ */ i("div", { className: "text-center text-xs text-neutral-500", children: E })
    ] }), te = n || a || t || (r ? /* @__PURE__ */ i("span", { className: "font-display text-[26px] font-extrabold tracking-[-.02em] text-white", children: r }) : null);
    return /* @__PURE__ */ v("div", { ref: k, "data-omni-login": "split", className: g("flex min-h-screen bg-white font-sans", A), ...S, children: [
      /* @__PURE__ */ v("aside", { className: "relative hidden w-[44%] max-w-[640px] flex-col justify-between overflow-hidden p-10 text-white [background:var(--omni-sb-bg)] lg:flex xl:p-14", children: [
        /* @__PURE__ */ i("div", { className: "flex min-h-10 items-center [&_img]:max-h-14 [&_img]:w-auto", children: te }),
        /* @__PURE__ */ v("div", { className: "max-w-[440px]", children: [
          /* @__PURE__ */ i("span", { "aria-hidden": "true", className: "mb-6 block h-1 w-12 rounded-full bg-[var(--omni-sb-accent)]" }),
          /* @__PURE__ */ i("h2", { className: "font-display text-[34px] font-extrabold leading-[1.15] tracking-[-.02em] text-white", children: o ?? b("login.split.heroTitle") }),
          /* @__PURE__ */ i("p", { className: "mt-4 text-[15px] leading-6 text-[#C9C4E6]", children: l ?? b("login.split.heroDescription") })
        ] }),
        /* @__PURE__ */ v("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ i("span", { className: "text-2xs text-[var(--omni-sb-muted)]", children: b("login.split.copyright", { year: (/* @__PURE__ */ new Date()).getFullYear() }) }),
          s && /* @__PURE__ */ i(ma, { caption: b("header.poweredBy") })
        ] })
      ] }),
      /* @__PURE__ */ i("main", { className: "flex flex-1 items-center justify-center px-6 py-12 sm:px-10", children: /* @__PURE__ */ i("div", { className: "w-full max-w-[380px]", children: Z }) })
    ] });
  }
);
Tr.displayName = "LoginPage";
var Uo = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ba(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ie = { exports: {} }, Re = { exports: {} }, ae = {};
var Ot;
function Or() {
  if (Ot) return ae;
  Ot = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, a = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, n = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, r = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, o = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, l = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, s = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, p = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, u = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, c = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, f = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, m = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, E = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, D = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, A = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, S = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, k = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
  function N(d) {
    if (typeof d == "object" && d !== null) {
      var y = d.$$typeof;
      switch (y) {
        case t:
          switch (d = d.type, d) {
            case p:
            case u:
            case n:
            case o:
            case r:
            case f:
              return d;
            default:
              switch (d = d && d.$$typeof, d) {
                case s:
                case c:
                case E:
                case m:
                case l:
                  return d;
                default:
                  return y;
              }
          }
        case a:
          return y;
      }
    }
  }
  function b(d) {
    return N(d) === u;
  }
  return ae.AsyncMode = p, ae.ConcurrentMode = u, ae.ContextConsumer = s, ae.ContextProvider = l, ae.Element = t, ae.ForwardRef = c, ae.Fragment = n, ae.Lazy = E, ae.Memo = m, ae.Portal = a, ae.Profiler = o, ae.StrictMode = r, ae.Suspense = f, ae.isAsyncMode = function(d) {
    return b(d) || N(d) === p;
  }, ae.isConcurrentMode = b, ae.isContextConsumer = function(d) {
    return N(d) === s;
  }, ae.isContextProvider = function(d) {
    return N(d) === l;
  }, ae.isElement = function(d) {
    return typeof d == "object" && d !== null && d.$$typeof === t;
  }, ae.isForwardRef = function(d) {
    return N(d) === c;
  }, ae.isFragment = function(d) {
    return N(d) === n;
  }, ae.isLazy = function(d) {
    return N(d) === E;
  }, ae.isMemo = function(d) {
    return N(d) === m;
  }, ae.isPortal = function(d) {
    return N(d) === a;
  }, ae.isProfiler = function(d) {
    return N(d) === o;
  }, ae.isStrictMode = function(d) {
    return N(d) === r;
  }, ae.isSuspense = function(d) {
    return N(d) === f;
  }, ae.isValidElementType = function(d) {
    return typeof d == "string" || typeof d == "function" || d === n || d === u || d === o || d === r || d === f || d === h || typeof d == "object" && d !== null && (d.$$typeof === E || d.$$typeof === m || d.$$typeof === l || d.$$typeof === s || d.$$typeof === c || d.$$typeof === A || d.$$typeof === S || d.$$typeof === k || d.$$typeof === D);
  }, ae.typeOf = N, ae;
}
var ne = {};
var Pt;
function Pr() {
  return Pt || (Pt = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, a = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, n = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, r = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, o = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, l = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, s = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, p = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, u = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, c = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, f = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, m = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, E = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, D = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, A = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, S = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, k = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
    function N(T) {
      return typeof T == "string" || typeof T == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      T === n || T === u || T === o || T === r || T === f || T === h || typeof T == "object" && T !== null && (T.$$typeof === E || T.$$typeof === m || T.$$typeof === l || T.$$typeof === s || T.$$typeof === c || T.$$typeof === A || T.$$typeof === S || T.$$typeof === k || T.$$typeof === D);
    }
    function b(T) {
      if (typeof T == "object" && T !== null) {
        var ue = T.$$typeof;
        switch (ue) {
          case t:
            var ye = T.type;
            switch (ye) {
              case p:
              case u:
              case n:
              case o:
              case r:
              case f:
                return ye;
              default:
                var je = ye && ye.$$typeof;
                switch (je) {
                  case s:
                  case c:
                  case E:
                  case m:
                  case l:
                    return je;
                  default:
                    return ue;
                }
            }
          case a:
            return ue;
        }
      }
    }
    var d = p, y = u, L = s, Q = l, H = t, _ = c, I = n, V = E, K = m, z = a, M = o, J = r, Z = f, te = !1;
    function q(T) {
      return te || (te = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), x(T) || b(T) === p;
    }
    function x(T) {
      return b(T) === u;
    }
    function C(T) {
      return b(T) === s;
    }
    function R(T) {
      return b(T) === l;
    }
    function F(T) {
      return typeof T == "object" && T !== null && T.$$typeof === t;
    }
    function B(T) {
      return b(T) === c;
    }
    function Y(T) {
      return b(T) === n;
    }
    function j(T) {
      return b(T) === E;
    }
    function O(T) {
      return b(T) === m;
    }
    function w(T) {
      return b(T) === a;
    }
    function $(T) {
      return b(T) === o;
    }
    function G(T) {
      return b(T) === r;
    }
    function le(T) {
      return b(T) === f;
    }
    ne.AsyncMode = d, ne.ConcurrentMode = y, ne.ContextConsumer = L, ne.ContextProvider = Q, ne.Element = H, ne.ForwardRef = _, ne.Fragment = I, ne.Lazy = V, ne.Memo = K, ne.Portal = z, ne.Profiler = M, ne.StrictMode = J, ne.Suspense = Z, ne.isAsyncMode = q, ne.isConcurrentMode = x, ne.isContextConsumer = C, ne.isContextProvider = R, ne.isElement = F, ne.isForwardRef = B, ne.isFragment = Y, ne.isLazy = j, ne.isMemo = O, ne.isPortal = w, ne.isProfiler = $, ne.isStrictMode = G, ne.isSuspense = le, ne.isValidElementType = N, ne.typeOf = b;
  })()), ne;
}
var It;
function ya() {
  return It || (It = 1, process.env.NODE_ENV === "production" ? Re.exports = Or() : Re.exports = Pr()), Re.exports;
}
var Xe, Rt;
function Ir() {
  if (Rt) return Xe;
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
      var u = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(c) {
        u[c] = c;
      }), Object.keys(Object.assign({}, u)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return Xe = r() ? Object.assign : function(o, l) {
    for (var s, p = n(o), u, c = 1; c < arguments.length; c++) {
      s = Object(arguments[c]);
      for (var f in s)
        t.call(s, f) && (p[f] = s[f]);
      if (e) {
        u = e(s);
        for (var h = 0; h < u.length; h++)
          a.call(s, u[h]) && (p[u[h]] = s[u[h]]);
      }
    }
    return p;
  }, Xe;
}
var et, Mt;
function yt() {
  if (Mt) return et;
  Mt = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return et = e, et;
}
var tt, Lt;
function wa() {
  return Lt || (Lt = 1, tt = Function.call.bind(Object.prototype.hasOwnProperty)), tt;
}
var at, zt;
function Rr() {
  if (zt) return at;
  zt = 1;
  var e = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = /* @__PURE__ */ yt(), a = {}, n = /* @__PURE__ */ wa();
    e = function(o) {
      var l = "Warning: " + o;
      typeof console < "u" && console.error(l);
      try {
        throw new Error(l);
      } catch {
      }
    };
  }
  function r(o, l, s, p, u) {
    if (process.env.NODE_ENV !== "production") {
      for (var c in o)
        if (n(o, c)) {
          var f;
          try {
            if (typeof o[c] != "function") {
              var h = Error(
                (p || "React class") + ": " + s + " type `" + c + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof o[c] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw h.name = "Invariant Violation", h;
            }
            f = o[c](l, c, p, s, null, t);
          } catch (E) {
            f = E;
          }
          if (f && !(f instanceof Error) && e(
            (p || "React class") + ": type specification of " + s + " `" + c + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof f + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), f instanceof Error && !(f.message in a)) {
            a[f.message] = !0;
            var m = u ? u() : "";
            e(
              "Failed " + s + " type: " + f.message + (m ?? "")
            );
          }
        }
    }
  }
  return r.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (a = {});
  }, at = r, at;
}
var nt, $t;
function Mr() {
  if ($t) return nt;
  $t = 1;
  var e = ya(), t = Ir(), a = /* @__PURE__ */ yt(), n = /* @__PURE__ */ wa(), r = /* @__PURE__ */ Rr(), o = function() {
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
  return nt = function(s, p) {
    var u = typeof Symbol == "function" && Symbol.iterator, c = "@@iterator";
    function f(x) {
      var C = x && (u && x[u] || x[c]);
      if (typeof C == "function")
        return C;
    }
    var h = "<<anonymous>>", m = {
      array: S("array"),
      bigint: S("bigint"),
      bool: S("boolean"),
      func: S("function"),
      number: S("number"),
      object: S("object"),
      string: S("string"),
      symbol: S("symbol"),
      any: k(),
      arrayOf: N,
      element: b(),
      elementType: d(),
      instanceOf: y,
      node: _(),
      objectOf: Q,
      oneOf: L,
      oneOfType: H,
      shape: V,
      exact: K
    };
    function E(x, C) {
      return x === C ? x !== 0 || 1 / x === 1 / C : x !== x && C !== C;
    }
    function D(x, C) {
      this.message = x, this.data = C && typeof C == "object" ? C : {}, this.stack = "";
    }
    D.prototype = Error.prototype;
    function A(x) {
      if (process.env.NODE_ENV !== "production")
        var C = {}, R = 0;
      function F(Y, j, O, w, $, G, le) {
        if (w = w || h, G = G || O, le !== a) {
          if (p) {
            var T = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw T.name = "Invariant Violation", T;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var ue = w + ":" + O;
            !C[ue] && // Avoid spamming the console because they are often not actionable except for lib authors
            R < 3 && (o(
              "You are manually calling a React.PropTypes validation function for the `" + G + "` prop on `" + w + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), C[ue] = !0, R++);
          }
        }
        return j[O] == null ? Y ? j[O] === null ? new D("The " + $ + " `" + G + "` is marked as required " + ("in `" + w + "`, but its value is `null`.")) : new D("The " + $ + " `" + G + "` is marked as required in " + ("`" + w + "`, but its value is `undefined`.")) : null : x(j, O, w, $, G);
      }
      var B = F.bind(null, !1);
      return B.isRequired = F.bind(null, !0), B;
    }
    function S(x) {
      function C(R, F, B, Y, j, O) {
        var w = R[F], $ = J(w);
        if ($ !== x) {
          var G = Z(w);
          return new D(
            "Invalid " + Y + " `" + j + "` of type " + ("`" + G + "` supplied to `" + B + "`, expected ") + ("`" + x + "`."),
            { expectedType: x }
          );
        }
        return null;
      }
      return A(C);
    }
    function k() {
      return A(l);
    }
    function N(x) {
      function C(R, F, B, Y, j) {
        if (typeof x != "function")
          return new D("Property `" + j + "` of component `" + B + "` has invalid PropType notation inside arrayOf.");
        var O = R[F];
        if (!Array.isArray(O)) {
          var w = J(O);
          return new D("Invalid " + Y + " `" + j + "` of type " + ("`" + w + "` supplied to `" + B + "`, expected an array."));
        }
        for (var $ = 0; $ < O.length; $++) {
          var G = x(O, $, B, Y, j + "[" + $ + "]", a);
          if (G instanceof Error)
            return G;
        }
        return null;
      }
      return A(C);
    }
    function b() {
      function x(C, R, F, B, Y) {
        var j = C[R];
        if (!s(j)) {
          var O = J(j);
          return new D("Invalid " + B + " `" + Y + "` of type " + ("`" + O + "` supplied to `" + F + "`, expected a single ReactElement."));
        }
        return null;
      }
      return A(x);
    }
    function d() {
      function x(C, R, F, B, Y) {
        var j = C[R];
        if (!e.isValidElementType(j)) {
          var O = J(j);
          return new D("Invalid " + B + " `" + Y + "` of type " + ("`" + O + "` supplied to `" + F + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return A(x);
    }
    function y(x) {
      function C(R, F, B, Y, j) {
        if (!(R[F] instanceof x)) {
          var O = x.name || h, w = q(R[F]);
          return new D("Invalid " + Y + " `" + j + "` of type " + ("`" + w + "` supplied to `" + B + "`, expected ") + ("instance of `" + O + "`."));
        }
        return null;
      }
      return A(C);
    }
    function L(x) {
      if (!Array.isArray(x))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? o(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : o("Invalid argument supplied to oneOf, expected an array.")), l;
      function C(R, F, B, Y, j) {
        for (var O = R[F], w = 0; w < x.length; w++)
          if (E(O, x[w]))
            return null;
        var $ = JSON.stringify(x, function(le, T) {
          var ue = Z(T);
          return ue === "symbol" ? String(T) : T;
        });
        return new D("Invalid " + Y + " `" + j + "` of value `" + String(O) + "` " + ("supplied to `" + B + "`, expected one of " + $ + "."));
      }
      return A(C);
    }
    function Q(x) {
      function C(R, F, B, Y, j) {
        if (typeof x != "function")
          return new D("Property `" + j + "` of component `" + B + "` has invalid PropType notation inside objectOf.");
        var O = R[F], w = J(O);
        if (w !== "object")
          return new D("Invalid " + Y + " `" + j + "` of type " + ("`" + w + "` supplied to `" + B + "`, expected an object."));
        for (var $ in O)
          if (n(O, $)) {
            var G = x(O, $, B, Y, j + "." + $, a);
            if (G instanceof Error)
              return G;
          }
        return null;
      }
      return A(C);
    }
    function H(x) {
      if (!Array.isArray(x))
        return process.env.NODE_ENV !== "production" && o("Invalid argument supplied to oneOfType, expected an instance of array."), l;
      for (var C = 0; C < x.length; C++) {
        var R = x[C];
        if (typeof R != "function")
          return o(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + te(R) + " at index " + C + "."
          ), l;
      }
      function F(B, Y, j, O, w) {
        for (var $ = [], G = 0; G < x.length; G++) {
          var le = x[G], T = le(B, Y, j, O, w, a);
          if (T == null)
            return null;
          T.data && n(T.data, "expectedType") && $.push(T.data.expectedType);
        }
        var ue = $.length > 0 ? ", expected one of type [" + $.join(", ") + "]" : "";
        return new D("Invalid " + O + " `" + w + "` supplied to " + ("`" + j + "`" + ue + "."));
      }
      return A(F);
    }
    function _() {
      function x(C, R, F, B, Y) {
        return z(C[R]) ? null : new D("Invalid " + B + " `" + Y + "` supplied to " + ("`" + F + "`, expected a ReactNode."));
      }
      return A(x);
    }
    function I(x, C, R, F, B) {
      return new D(
        (x || "React class") + ": " + C + " type `" + R + "." + F + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + B + "`."
      );
    }
    function V(x) {
      function C(R, F, B, Y, j) {
        var O = R[F], w = J(O);
        if (w !== "object")
          return new D("Invalid " + Y + " `" + j + "` of type `" + w + "` " + ("supplied to `" + B + "`, expected `object`."));
        for (var $ in x) {
          var G = x[$];
          if (typeof G != "function")
            return I(B, Y, j, $, Z(G));
          var le = G(O, $, B, Y, j + "." + $, a);
          if (le)
            return le;
        }
        return null;
      }
      return A(C);
    }
    function K(x) {
      function C(R, F, B, Y, j) {
        var O = R[F], w = J(O);
        if (w !== "object")
          return new D("Invalid " + Y + " `" + j + "` of type `" + w + "` " + ("supplied to `" + B + "`, expected `object`."));
        var $ = t({}, R[F], x);
        for (var G in $) {
          var le = x[G];
          if (n(x, G) && typeof le != "function")
            return I(B, Y, j, G, Z(le));
          if (!le)
            return new D(
              "Invalid " + Y + " `" + j + "` key `" + G + "` supplied to `" + B + "`.\nBad object: " + JSON.stringify(R[F], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(x), null, "  ")
            );
          var T = le(O, G, B, Y, j + "." + G, a);
          if (T)
            return T;
        }
        return null;
      }
      return A(C);
    }
    function z(x) {
      switch (typeof x) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !x;
        case "object":
          if (Array.isArray(x))
            return x.every(z);
          if (x === null || s(x))
            return !0;
          var C = f(x);
          if (C) {
            var R = C.call(x), F;
            if (C !== x.entries) {
              for (; !(F = R.next()).done; )
                if (!z(F.value))
                  return !1;
            } else
              for (; !(F = R.next()).done; ) {
                var B = F.value;
                if (B && !z(B[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function M(x, C) {
      return x === "symbol" ? !0 : C ? C["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && C instanceof Symbol : !1;
    }
    function J(x) {
      var C = typeof x;
      return Array.isArray(x) ? "array" : x instanceof RegExp ? "object" : M(C, x) ? "symbol" : C;
    }
    function Z(x) {
      if (typeof x > "u" || x === null)
        return "" + x;
      var C = J(x);
      if (C === "object") {
        if (x instanceof Date)
          return "date";
        if (x instanceof RegExp)
          return "regexp";
      }
      return C;
    }
    function te(x) {
      var C = Z(x);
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
    function q(x) {
      return !x.constructor || !x.constructor.name ? h : x.constructor.name;
    }
    return m.checkPropTypes = r, m.resetWarningCache = r.resetWarningCache, m.PropTypes = m, m;
  }, nt;
}
var it, Ft;
function Lr() {
  if (Ft) return it;
  Ft = 1;
  var e = /* @__PURE__ */ yt();
  function t() {
  }
  function a() {
  }
  return a.resetWarningCache = t, it = function() {
    function n(l, s, p, u, c, f) {
      if (f !== e) {
        var h = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw h.name = "Invariant Violation", h;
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
  }, it;
}
var qt;
function zr() {
  if (qt) return Ie.exports;
  if (qt = 1, process.env.NODE_ENV !== "production") {
    var e = ya(), t = !0;
    Ie.exports = /* @__PURE__ */ Mr()(e.isElement, t);
  } else
    Ie.exports = /* @__PURE__ */ Lr()();
  return Ie.exports;
}
var $r = /* @__PURE__ */ zr();
const re = /* @__PURE__ */ ba($r);
function ke(e, t, a, n) {
  function r(o) {
    return o instanceof a ? o : new a(function(l) {
      l(o);
    });
  }
  return new (a || (a = Promise))(function(o, l) {
    function s(c) {
      try {
        u(n.next(c));
      } catch (f) {
        l(f);
      }
    }
    function p(c) {
      try {
        u(n.throw(c));
      } catch (f) {
        l(f);
      }
    }
    function u(c) {
      c.done ? o(c.value) : r(c.value).then(s, p);
    }
    u((n = n.apply(e, t || [])).next());
  });
}
const Fr = /* @__PURE__ */ new Map([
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
function Ee(e, t, a) {
  const n = qr(e), { webkitRelativePath: r } = e, o = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof n.path != "string" && Bt(n, "path", o), Bt(n, "relativePath", o), n;
}
function qr(e) {
  const { name: t } = e;
  if (t && t.lastIndexOf(".") !== -1 && !e.type) {
    const n = t.split(".").pop().toLowerCase(), r = Fr.get(n);
    r && Object.defineProperty(e, "type", {
      value: r,
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  return e;
}
function Bt(e, t, a) {
  Object.defineProperty(e, t, {
    value: a,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Br = [
  // Thumbnail cache files for macOS and Windows
  ".DS_Store",
  // macOs
  "Thumbs.db"
  // Windows
];
function Wr(e) {
  return ke(this, void 0, void 0, function* () {
    return ze(e) && Ur(e.dataTransfer) ? Yr(e.dataTransfer, e.type) : Hr(e) ? Kr(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Vr(e) : [];
  });
}
function Ur(e) {
  return ze(e);
}
function Hr(e) {
  return ze(e) && ze(e.target);
}
function ze(e) {
  return typeof e == "object" && e !== null;
}
function Kr(e) {
  return dt(e.target.files).map((t) => Ee(t));
}
function Vr(e) {
  return ke(this, void 0, void 0, function* () {
    return (yield Promise.all(e.map((a) => a.getFile()))).map((a) => Ee(a));
  });
}
function Yr(e, t) {
  return ke(this, void 0, void 0, function* () {
    if (e.items) {
      const a = dt(e.items).filter((r) => r.kind === "file");
      if (t !== "drop")
        return a;
      const n = yield Promise.all(a.map(Gr));
      return Wt(ka(n));
    }
    return Wt(dt(e.files).map((a) => Ee(a)));
  });
}
function Wt(e) {
  return e.filter((t) => Br.indexOf(t.name) === -1);
}
function dt(e) {
  if (e === null)
    return [];
  const t = [];
  for (let a = 0; a < e.length; a++) {
    const n = e[a];
    t.push(n);
  }
  return t;
}
function Gr(e) {
  if (typeof e.webkitGetAsEntry != "function")
    return Ut(e);
  const t = e.webkitGetAsEntry();
  return t && t.isDirectory ? Na(t) : Ut(e, t);
}
function ka(e) {
  return e.reduce((t, a) => [
    ...t,
    ...Array.isArray(a) ? ka(a) : [a]
  ], []);
}
function Ut(e, t) {
  return ke(this, void 0, void 0, function* () {
    var a;
    if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") {
      const o = yield e.getAsFileSystemHandle();
      if (o === null)
        throw new Error(`${e} is not a File`);
      if (o !== void 0) {
        const l = yield o.getFile();
        return l.handle = o, Ee(l);
      }
    }
    const n = e.getAsFile();
    if (!n)
      throw new Error(`${e} is not a File`);
    return Ee(n, (a = t?.fullPath) !== null && a !== void 0 ? a : void 0);
  });
}
function Qr(e) {
  return ke(this, void 0, void 0, function* () {
    return e.isDirectory ? Na(e) : Zr(e);
  });
}
function Na(e) {
  const t = e.createReader();
  return new Promise((a, n) => {
    const r = [];
    function o() {
      t.readEntries((l) => ke(this, void 0, void 0, function* () {
        if (l.length) {
          const s = Promise.all(l.map(Qr));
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
function Zr(e) {
  return ke(this, void 0, void 0, function* () {
    return new Promise((t, a) => {
      e.file((n) => {
        const r = Ee(n, e.fullPath);
        t(r);
      }, (n) => {
        a(n);
      });
    });
  });
}
var Me = {}, Ht;
function Jr() {
  return Ht || (Ht = 1, Me.__esModule = !0, Me.default = function(e, t) {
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
  }), Me;
}
var Xr = Jr();
const rt = /* @__PURE__ */ ba(Xr);
function Kt(e) {
  return ao(e) || to(e) || Ca(e) || eo();
}
function eo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function to(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ao(e) {
  if (Array.isArray(e)) return ut(e);
}
function Vt(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function Yt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vt(Object(a), !0).forEach(function(n) {
      Ea(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Vt(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function Ea(e, t, a) {
  return t in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Ae(e, t) {
  return ro(e) || io(e, t) || Ca(e, t) || no();
}
function no() {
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
function io(e, t) {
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
function ro(e) {
  if (Array.isArray(e)) return e;
}
var oo = typeof rt == "function" ? rt : rt.default, lo = "file-invalid-type", so = "file-too-large", co = "file-too-small", po = "too-many-files", uo = function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", a = t.split(","), n = a.length > 1 ? "one of ".concat(a.join(", ")) : a[0];
  return {
    code: lo,
    message: "File type must be ".concat(n)
  };
}, Gt = function(t) {
  return {
    code: so,
    message: "File is larger than ".concat(t, " ").concat(t === 1 ? "byte" : "bytes")
  };
}, Qt = function(t) {
  return {
    code: co,
    message: "File is smaller than ".concat(t, " ").concat(t === 1 ? "byte" : "bytes")
  };
}, mo = {
  code: po,
  message: "Too many files"
};
function fo(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function ja(e, t) {
  var a = e.type === "application/x-moz-file" || oo(e, t) || fo(e);
  return [a, a ? null : uo(t)];
}
function Sa(e, t, a) {
  if (we(e.size))
    if (we(t) && we(a)) {
      if (e.size > a) return [!1, Gt(a)];
      if (e.size < t) return [!1, Qt(t)];
    } else {
      if (we(t) && e.size < t) return [!1, Qt(t)];
      if (we(a) && e.size > a) return [!1, Gt(a)];
    }
  return [!0, null];
}
function we(e) {
  return e != null;
}
function xo(e) {
  var t = e.files, a = e.accept, n = e.minSize, r = e.maxSize, o = e.multiple, l = e.maxFiles, s = e.validator;
  return !o && t.length > 1 || o && l >= 1 && t.length > l ? !1 : t.every(function(p) {
    var u = ja(p, a), c = Ae(u, 1), f = c[0], h = Sa(p, n, r), m = Ae(h, 1), E = m[0], D = s ? s(p) : null;
    return f && E && !D;
  });
}
function $e(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function Se(e) {
  return e.dataTransfer ? Array.prototype.some.call(e.dataTransfer.types, function(t) {
    return t === "Files" || t === "application/x-moz-file";
  }) : !!e.target && !!e.target.files;
}
function Zt(e) {
  e.preventDefault();
}
function vo(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function ho(e) {
  return e.indexOf("Edge/") !== -1;
}
function go() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window.navigator.userAgent;
  return vo(e) || ho(e);
}
function he() {
  for (var e = arguments.length, t = new Array(e), a = 0; a < e; a++)
    t[a] = arguments[a];
  return function(n) {
    for (var r = arguments.length, o = new Array(r > 1 ? r - 1 : 0), l = 1; l < r; l++)
      o[l - 1] = arguments[l];
    return t.some(function(s) {
      return !$e(n) && s && s.apply(void 0, [n].concat(o)), $e(n);
    });
  };
}
function bo() {
  return "showOpenFilePicker" in window;
}
function yo(e) {
  if (we(e)) {
    var t = Object.entries(e).filter(function(a) {
      var n = Ae(a, 2), r = n[0], o = n[1], l = !0;
      return _a(r) || (console.warn('Skipped "'.concat(r, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), l = !1), (!Array.isArray(o) || !o.every(Aa)) && (console.warn('Skipped "'.concat(r, '" because an invalid file extension was provided.')), l = !1), l;
    }).reduce(function(a, n) {
      var r = Ae(n, 2), o = r[0], l = r[1];
      return Yt(Yt({}, a), {}, Ea({}, o, l));
    }, {});
    return [{
      // description is required due to https://crbug.com/1264708
      description: "Files",
      accept: t
    }];
  }
  return e;
}
function wo(e) {
  if (we(e))
    return Object.entries(e).reduce(function(t, a) {
      var n = Ae(a, 2), r = n[0], o = n[1];
      return [].concat(Kt(t), [r], Kt(o));
    }, []).filter(function(t) {
      return _a(t) || Aa(t);
    }).join(",");
}
function ko(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function No(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function _a(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function Aa(e) {
  return /^.*\.[\w]+$/.test(e);
}
var Eo = ["children"], Co = ["open"], jo = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"], So = ["refKey", "onChange", "onClick"];
function Jt(e) {
  return Do(e) || Ao(e) || Da(e) || _o();
}
function _o() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ao(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Do(e) {
  if (Array.isArray(e)) return mt(e);
}
function ot(e, t) {
  return Po(e) || Oo(e, t) || Da(e, t) || To();
}
function To() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Da(e, t) {
  if (e) {
    if (typeof e == "string") return mt(e, t);
    var a = Object.prototype.toString.call(e).slice(8, -1);
    if (a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set") return Array.from(e);
    if (a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)) return mt(e, t);
  }
}
function mt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, n = new Array(t); a < t; a++)
    n[a] = e[a];
  return n;
}
function Oo(e, t) {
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
function Po(e) {
  if (Array.isArray(e)) return e;
}
function Xt(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function oe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xt(Object(a), !0).forEach(function(n) {
      ft(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Xt(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function ft(e, t, a) {
  return t in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Fe(e, t) {
  if (e == null) return {};
  var a = Io(e, t), n, r;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++)
      n = o[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (a[n] = e[n]);
  }
  return a;
}
function Io(e, t) {
  if (e == null) return {};
  var a = {}, n = Object.keys(e), r, o;
  for (o = 0; o < n.length; o++)
    r = n[o], !(t.indexOf(r) >= 0) && (a[r] = e[r]);
  return a;
}
var wt = /* @__PURE__ */ X(function(e, t) {
  var a = e.children, n = Fe(e, Eo), r = Oa(n), o = r.open, l = Fe(r, Co);
  return Fa(t, function() {
    return {
      open: o
    };
  }, [o]), /* @__PURE__ */ La.createElement(qa, null, a(oe(oe({}, l), {}, {
    open: o
  })));
});
wt.displayName = "Dropzone";
var Ta = {
  disabled: !1,
  getFilesFromEvent: Wr,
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
wt.defaultProps = Ta;
wt.propTypes = {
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
  children: re.func,
  /**
   * Set accepted file types.
   * Checkout https://developer.mozilla.org/en-US/docs/Web/API/window/showOpenFilePicker types option for more information.
   * Keep in mind that mime type determination is not reliable across platforms. CSV files,
   * for example, are reported as text/plain under macOS but as application/vnd.ms-excel under
   * Windows. In some cases there might not be a mime type set at all (https://github.com/react-dropzone/react-dropzone/issues/276).
   */
  accept: re.objectOf(re.arrayOf(re.string)),
  /**
   * Allow drag 'n' drop (or selection from the file dialog) of multiple files
   */
  multiple: re.bool,
  /**
   * If false, allow dropped items to take over the current browser window
   */
  preventDropOnDocument: re.bool,
  /**
   * If true, disables click to open the native file selection dialog
   */
  noClick: re.bool,
  /**
   * If true, disables SPACE/ENTER to open the native file selection dialog.
   * Note that it also stops tracking the focus state.
   */
  noKeyboard: re.bool,
  /**
   * If true, disables drag 'n' drop
   */
  noDrag: re.bool,
  /**
   * If true, stops drag event propagation to parents
   */
  noDragEventsBubbling: re.bool,
  /**
   * Minimum file size (in bytes)
   */
  minSize: re.number,
  /**
   * Maximum file size (in bytes)
   */
  maxSize: re.number,
  /**
   * Maximum accepted number of files
   * The default value is 0 which means there is no limitation to how many files are accepted.
   */
  maxFiles: re.number,
  /**
   * Enable/disable the dropzone
   */
  disabled: re.bool,
  /**
   * Use this to provide a custom file aggregator
   *
   * @param {(DragEvent|Event|Array<FileSystemFileHandle>)} event A drag event or input change event (if files were selected via the file dialog)
   */
  getFilesFromEvent: re.func,
  /**
   * Cb for when closing the file dialog with no selection
   */
  onFileDialogCancel: re.func,
  /**
   * Cb for when opening the file dialog
   */
  onFileDialogOpen: re.func,
  /**
   * Set to true to use the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API
   * to open the file picker instead of using an `<input type="file">` click event.
   */
  useFsAccessApi: re.bool,
  /**
   * Set to true to focus the root element on render
   */
  autoFocus: re.bool,
  /**
   * Cb for when the `dragenter` event occurs.
   *
   * @param {DragEvent} event
   */
  onDragEnter: re.func,
  /**
   * Cb for when the `dragleave` event occurs
   *
   * @param {DragEvent} event
   */
  onDragLeave: re.func,
  /**
   * Cb for when the `dragover` event occurs
   *
   * @param {DragEvent} event
   */
  onDragOver: re.func,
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
  onDrop: re.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that if no files are accepted, this callback is not invoked.
   *
   * @param {File[]} files
   * @param {(DragEvent|Event)} event
   */
  onDropAccepted: re.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that if no files are rejected, this callback is not invoked.
   *
   * @param {FileRejection[]} fileRejections
   * @param {(DragEvent|Event)} event
   */
  onDropRejected: re.func,
  /**
   * Cb for when there's some error from any of the promises.
   *
   * @param {Error} error
   */
  onError: re.func,
  /**
   * Custom validation function. It must return null if there's no errors.
   * @param {File} file
   * @returns {FileError|FileError[]|null}
   */
  validator: re.func
};
var xt = {
  isFocused: !1,
  isFileDialogActive: !1,
  isDragActive: !1,
  isDragAccept: !1,
  isDragReject: !1,
  isDragGlobal: !1,
  acceptedFiles: [],
  fileRejections: []
};
function Oa() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = oe(oe({}, Ta), e), a = t.accept, n = t.disabled, r = t.getFilesFromEvent, o = t.maxSize, l = t.minSize, s = t.multiple, p = t.maxFiles, u = t.onDragEnter, c = t.onDragLeave, f = t.onDragOver, h = t.onDrop, m = t.onDropAccepted, E = t.onDropRejected, D = t.onFileDialogCancel, A = t.onFileDialogOpen, S = t.useFsAccessApi, k = t.autoFocus, N = t.preventDropOnDocument, b = t.noClick, d = t.noKeyboard, y = t.noDrag, L = t.noDragEventsBubbling, Q = t.onError, H = t.validator, _ = ge(function() {
    return wo(a);
  }, [a]), I = ge(function() {
    return yo(a);
  }, [a]), V = ge(function() {
    return typeof A == "function" ? A : ea;
  }, [A]), K = ge(function() {
    return typeof D == "function" ? D : ea;
  }, [D]), z = ce(null), M = ce(null), J = $a(Ro, xt), Z = ot(J, 2), te = Z[0], q = Z[1], x = te.isFocused, C = te.isFileDialogActive, R = ce(typeof window < "u" && window.isSecureContext && S && bo()), F = function() {
    !R.current && C && setTimeout(function() {
      if (M.current) {
        var W = M.current.files;
        W.length || (q({
          type: "closeDialog"
        }), K());
      }
    }, 300);
  };
  de(function() {
    return window.addEventListener("focus", F, !1), function() {
      window.removeEventListener("focus", F, !1);
    };
  }, [M, C, K, R]);
  var B = ce([]), Y = ce([]), j = function(W) {
    z.current && z.current.contains(W.target) || (W.preventDefault(), B.current = []);
  };
  de(function() {
    return N && (document.addEventListener("dragover", Zt, !1), document.addEventListener("drop", j, !1)), function() {
      N && (document.removeEventListener("dragover", Zt), document.removeEventListener("drop", j));
    };
  }, [z, N]), de(function() {
    var P = function(ve) {
      Y.current = [].concat(Jt(Y.current), [ve.target]), Se(ve) && q({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, W = function(ve) {
      Y.current = Y.current.filter(function(be) {
        return be !== ve.target && be !== null;
      }), !(Y.current.length > 0) && q({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, se = function() {
      Y.current = [], q({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, pe = function() {
      Y.current = [], q({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", P, !1), document.addEventListener("dragleave", W, !1), document.addEventListener("dragend", se, !1), document.addEventListener("drop", pe, !1), function() {
      document.removeEventListener("dragenter", P), document.removeEventListener("dragleave", W), document.removeEventListener("dragend", se), document.removeEventListener("drop", pe);
    };
  }, [z]), de(function() {
    return !n && k && z.current && z.current.focus(), function() {
    };
  }, [z, k, n]);
  var O = U(function(P) {
    Q ? Q(P) : console.error(P);
  }, [Q]), w = U(function(P) {
    P.preventDefault(), P.persist(), Te(P), B.current = [].concat(Jt(B.current), [P.target]), Se(P) && Promise.resolve(r(P)).then(function(W) {
      if (!($e(P) && !L)) {
        var se = W.length, pe = se > 0 && xo({
          files: W,
          accept: _,
          minSize: l,
          maxSize: o,
          multiple: s,
          maxFiles: p,
          validator: H
        }), me = se > 0 && !pe;
        q({
          isDragAccept: pe,
          isDragReject: me,
          isDragActive: !0,
          type: "setDraggedFiles"
        }), u && u(P);
      }
    }).catch(function(W) {
      return O(W);
    });
  }, [r, u, O, L, _, l, o, s, p, H]), $ = U(function(P) {
    P.preventDefault(), P.persist(), Te(P);
    var W = Se(P);
    if (W && P.dataTransfer)
      try {
        P.dataTransfer.dropEffect = "copy";
      } catch {
      }
    return W && f && f(P), !1;
  }, [f, L]), G = U(function(P) {
    P.preventDefault(), P.persist(), Te(P);
    var W = B.current.filter(function(pe) {
      return z.current && z.current.contains(pe);
    }), se = W.indexOf(P.target);
    se !== -1 && W.splice(se, 1), B.current = W, !(W.length > 0) && (q({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1
    }), Se(P) && c && c(P));
  }, [z, c, L]), le = U(function(P, W) {
    var se = [], pe = [];
    P.forEach(function(me) {
      var ve = ja(me, _), be = ot(ve, 2), Ue = be[0], He = be[1], Ke = Sa(me, l, o), Oe = ot(Ke, 2), Ve = Oe[0], Ye = Oe[1], Ge = H ? H(me) : null;
      if (Ue && Ve && !Ge)
        se.push(me);
      else {
        var Qe = [He, Ye];
        Ge && (Qe = Qe.concat(Ge)), pe.push({
          file: me,
          errors: Qe.filter(function(Ma) {
            return Ma;
          })
        });
      }
    }), (!s && se.length > 1 || s && p >= 1 && se.length > p) && (se.forEach(function(me) {
      pe.push({
        file: me,
        errors: [mo]
      });
    }), se.splice(0)), q({
      acceptedFiles: se,
      fileRejections: pe,
      isDragReject: pe.length > 0,
      type: "setFiles"
    }), h && h(se, pe, W), pe.length > 0 && E && E(pe, W), se.length > 0 && m && m(se, W);
  }, [q, s, _, l, o, p, h, m, E, H]), T = U(function(P) {
    P.preventDefault(), P.persist(), Te(P), B.current = [], Se(P) && Promise.resolve(r(P)).then(function(W) {
      $e(P) && !L || le(W, P);
    }).catch(function(W) {
      return O(W);
    }), q({
      type: "reset"
    });
  }, [r, le, O, L]), ue = U(function() {
    if (R.current) {
      q({
        type: "openDialog"
      }), V();
      var P = {
        multiple: s,
        types: I
      };
      window.showOpenFilePicker(P).then(function(W) {
        return r(W);
      }).then(function(W) {
        le(W, null), q({
          type: "closeDialog"
        });
      }).catch(function(W) {
        ko(W) ? (K(W), q({
          type: "closeDialog"
        })) : No(W) ? (R.current = !1, M.current ? (M.current.value = null, M.current.click()) : O(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : O(W);
      });
      return;
    }
    M.current && (q({
      type: "openDialog"
    }), V(), M.current.value = null, M.current.click());
  }, [q, V, K, S, le, O, I, s]), ye = U(function(P) {
    !z.current || !z.current.isEqualNode(P.target) || (P.key === " " || P.key === "Enter" || P.keyCode === 32 || P.keyCode === 13) && (P.preventDefault(), ue());
  }, [z, ue]), je = U(function() {
    q({
      type: "focus"
    });
  }, []), kt = U(function() {
    q({
      type: "blur"
    });
  }, []), Nt = U(function() {
    b || (go() ? setTimeout(ue, 0) : ue());
  }, [b, ue]), Ne = function(W) {
    return n ? null : W;
  }, We = function(W) {
    return d ? null : Ne(W);
  }, De = function(W) {
    return y ? null : Ne(W);
  }, Te = function(W) {
    L && W.stopPropagation();
  }, Pa = ge(function() {
    return function() {
      var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, W = P.refKey, se = W === void 0 ? "ref" : W, pe = P.role, me = P.onKeyDown, ve = P.onFocus, be = P.onBlur, Ue = P.onClick, He = P.onDragEnter, Ke = P.onDragOver, Oe = P.onDragLeave, Ve = P.onDrop, Ye = Fe(P, jo);
      return oe(oe(ft({
        onKeyDown: We(he(me, ye)),
        onFocus: We(he(ve, je)),
        onBlur: We(he(be, kt)),
        onClick: Ne(he(Ue, Nt)),
        onDragEnter: De(he(He, w)),
        onDragOver: De(he(Ke, $)),
        onDragLeave: De(he(Oe, G)),
        onDrop: De(he(Ve, T)),
        role: typeof pe == "string" && pe !== "" ? pe : "presentation"
      }, se, z), !n && !d ? {
        tabIndex: 0
      } : {}), Ye);
    };
  }, [z, ye, je, kt, Nt, w, $, G, T, d, y, n]), Ia = U(function(P) {
    P.stopPropagation();
  }, []), Ra = ge(function() {
    return function() {
      var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, W = P.refKey, se = W === void 0 ? "ref" : W, pe = P.onChange, me = P.onClick, ve = Fe(P, So), be = ft({
        accept: _,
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
        onChange: Ne(he(pe, T)),
        onClick: Ne(he(me, Ia)),
        tabIndex: -1
      }, se, M);
      return oe(oe({}, be), ve);
    };
  }, [M, a, s, T, n]);
  return oe(oe({}, te), {}, {
    isFocused: x && !n,
    getRootProps: Pa,
    getInputProps: Ra,
    rootRef: z,
    inputRef: M,
    open: Ne(ue)
  });
}
function Ro(e, t) {
  switch (t.type) {
    case "focus":
      return oe(oe({}, e), {}, {
        isFocused: !0
      });
    case "blur":
      return oe(oe({}, e), {}, {
        isFocused: !1
      });
    case "openDialog":
      return oe(oe({}, xt), {}, {
        isFileDialogActive: !0
      });
    case "closeDialog":
      return oe(oe({}, e), {}, {
        isFileDialogActive: !1
      });
    case "setDraggedFiles":
      return oe(oe({}, e), {}, {
        isDragActive: t.isDragActive,
        isDragAccept: t.isDragAccept,
        isDragReject: t.isDragReject
      });
    case "setFiles":
      return oe(oe({}, e), {}, {
        acceptedFiles: t.acceptedFiles,
        fileRejections: t.fileRejections,
        isDragReject: t.isDragReject
      });
    case "setDragGlobal":
      return oe(oe({}, e), {}, {
        isDragGlobal: t.isDragGlobal
      });
    case "reset":
      return oe({}, xt);
    default:
      return e;
  }
}
function ea() {
}
const Mo = (e) => e.startsWith("image/") ? Sn : e.startsWith("video/") ? Gn : e.startsWith("audio/") ? Bn : e.includes("pdf") || e.includes("document") ? bn : wn, ta = (e) => {
  if (e === 0) return "0 Bytes";
  const t = 1024, a = ["Bytes", "KB", "MB", "GB"], n = Math.floor(Math.log(e) / Math.log(t));
  return parseFloat((e / Math.pow(t, n)).toFixed(2)) + " " + a[n];
};
function Ho({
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
  const [u, c] = ie([]), [f, h] = ie([]), m = U(
    (N, b) => {
      if (N.length > 0) {
        const d = o ? [...u, ...N] : N;
        if (c(d), e(d), p) {
          const y = N.filter((L) => L.type.startsWith("image/")).map((L) => ({
            file: L,
            url: URL.createObjectURL(L)
          }));
          h((L) => o ? [...L, ...y] : y);
        }
      }
      b.length > 0 && t && t(b);
    },
    [u, o, e, t, p]
  ), E = (N) => {
    const b = u.filter((y) => y !== N);
    c(b), e(b);
    const d = f.find((y) => y.file === N);
    d && (URL.revokeObjectURL(d.url), h((y) => y.filter((L) => L.file !== N)));
  }, { getRootProps: D, getInputProps: A, isDragActive: S, isDragReject: k } = Oa({
    onDrop: m,
    accept: a,
    maxFiles: n,
    maxSize: r,
    multiple: o,
    disabled: l
  });
  return /* @__PURE__ */ v("div", { className: g("space-y-4", s), children: [
    /* @__PURE__ */ v(
      "div",
      {
        ...D(),
        className: g(
          "flex flex-col items-center justify-center px-6 py-8 border border-dashed rounded-[14px] cursor-pointer text-center",
          "transition-colors duration-150 ease-out",
          "bg-[#FAF9FD]",
          "border-[#B9B3D6] hover:border-primary hover:bg-primary-soft",
          S && !k && "border-primary bg-primary-soft",
          k && "border-error bg-error-soft",
          l && "opacity-50 cursor-not-allowed"
        ),
        children: [
          /* @__PURE__ */ i("input", { ...A() }),
          /* @__PURE__ */ i(
            "div",
            {
              className: g(
                "w-12 h-12 mb-3 rounded-xl flex items-center justify-center",
                "bg-primary-soft",
                "transition-colors duration-150",
                S && "bg-white"
              ),
              children: /* @__PURE__ */ i(
                Vn,
                {
                  className: g(
                    "w-6 h-6 text-primary-ink",
                    S && "motion-safe:animate-bounce"
                  )
                }
              )
            }
          ),
          /* @__PURE__ */ i("p", { className: "font-display text-[15px] font-extrabold text-neutral-800 mb-0.5", children: S ? k ? "Archivo no permitido" : "Suelta los archivos aquí" : "Arrastra archivos aquí" }),
          /* @__PURE__ */ i("p", { className: "text-[13px] text-neutral-600 mb-2", children: "o haz clic para seleccionar" }),
          /* @__PURE__ */ v("p", { className: "text-2xs text-neutral-500", children: [
            "PNG, JPG hasta ",
            ta(r)
          ] })
        ]
      }
    ),
    u.length > 0 && /* @__PURE__ */ v("div", { className: "space-y-2", children: [
      /* @__PURE__ */ v("p", { className: "text-xs font-semibold text-neutral-600", children: [
        "Archivos seleccionados (",
        u.length,
        ")"
      ] }),
      /* @__PURE__ */ i("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: u.map((N, b) => {
        const d = Mo(N.type), y = f.find((L) => L.file === N);
        return /* @__PURE__ */ v(
          "div",
          {
            className: g(
              "group flex items-center gap-3 p-3 bg-white border border-neutral-200 rounded-xl shadow-card",
              "transition-all duration-200",
              "hover:shadow-card-hover hover:border-primary-line"
            ),
            children: [
              y ? /* @__PURE__ */ i("div", { className: "w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-100", children: /* @__PURE__ */ i(
                "img",
                {
                  src: y.url,
                  alt: N.name,
                  className: "w-full h-full object-cover"
                }
              ) }) : /* @__PURE__ */ i(
                "div",
                {
                  className: g(
                    "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0",
                    "bg-primary-soft"
                  ),
                  children: /* @__PURE__ */ i(d, { "aria-hidden": "true", className: "w-5 h-5 text-primary-ink" })
                }
              ),
              /* @__PURE__ */ v("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ i("p", { className: "text-[13px] font-semibold text-neutral-800 truncate", children: N.name }),
                /* @__PURE__ */ i("p", { className: "text-xs text-neutral-500", children: ta(N.size) })
              ] }),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  onClick: (L) => {
                    L.stopPropagation(), E(N);
                  },
                  className: g(
                    "p-1.5 rounded-lg opacity-0 group-hover:opacity-100 focus-visible:opacity-100",
                    "text-neutral-500 hover:text-error-dark hover:bg-error-soft",
                    "transition-all duration-200"
                  ),
                  children: /* @__PURE__ */ i(Ce, { "aria-hidden": "true", className: "w-4 h-4" })
                }
              )
            ]
          },
          `${N.name}-${b}`
        );
      }) })
    ] })
  ] });
}
export {
  nr as A,
  Vi as B,
  $i as C,
  ca as D,
  Be as E,
  Ho as F,
  Zi as G,
  Er as H,
  Fo as I,
  xe as J,
  Wo as K,
  mr as L,
  va as M,
  kr as P,
  Li as R,
  sa as S,
  yr as T,
  Qi as a,
  fa as b,
  Uo as c,
  fr as d,
  Le as e,
  qi as f,
  ba as g,
  Wi as h,
  Fi as i,
  pa as j,
  Ii as k,
  jr as l,
  ki as m,
  st as n,
  Tr as o,
  hi as p,
  xr as q,
  ua as r,
  pr as s,
  qo as t,
  br as u,
  Ni as v,
  ha as w,
  Dr as x,
  Bo as y,
  g as z
};
//# sourceMappingURL=index-Byx8N0rs.js.map
