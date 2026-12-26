import { g as Ae } from "./index-Byx8N0rs.js";
import He from "react";
function Ue(o, P) {
  for (var K = 0; K < P.length; K++) {
    const E = P[K];
    if (typeof E != "string" && !Array.isArray(E)) {
      for (const S in E)
        if (S !== "default" && !(S in o)) {
          const d = Object.getOwnPropertyDescriptor(E, S);
          d && Object.defineProperty(o, S, d.get ? d : {
            enumerable: !0,
            get: () => E[S]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(o, Symbol.toStringTag, { value: "Module" }));
}
var g = {}, ue;
function qe() {
  if (ue) return g;
  ue = 1;
  var o = g && g.__assign || function() {
    return o = Object.assign || function(i) {
      for (var t, u = 1, l = arguments.length; u < l; u++) {
        t = arguments[u];
        for (var f in t) Object.prototype.hasOwnProperty.call(t, f) && (i[f] = t[f]);
      }
      return i;
    }, o.apply(this, arguments);
  }, P = g && g.__createBinding || (Object.create ? (function(i, t, u, l) {
    l === void 0 && (l = u);
    var f = Object.getOwnPropertyDescriptor(t, u);
    (!f || ("get" in f ? !t.__esModule : f.writable || f.configurable)) && (f = { enumerable: !0, get: function() {
      return t[u];
    } }), Object.defineProperty(i, l, f);
  }) : (function(i, t, u, l) {
    l === void 0 && (l = u), i[l] = t[u];
  })), K = g && g.__setModuleDefault || (Object.create ? (function(i, t) {
    Object.defineProperty(i, "default", { enumerable: !0, value: t });
  }) : function(i, t) {
    i.default = t;
  }), E = g && g.__importStar || function(i) {
    if (i && i.__esModule) return i;
    var t = {};
    if (i != null) for (var u in i) u !== "default" && Object.prototype.hasOwnProperty.call(i, u) && P(t, i, u);
    return K(t, i), t;
  }, S = g && g.__rest || function(i, t) {
    var u = {};
    for (var l in i) Object.prototype.hasOwnProperty.call(i, l) && t.indexOf(l) < 0 && (u[l] = i[l]);
    if (i != null && typeof Object.getOwnPropertySymbols == "function")
      for (var f = 0, l = Object.getOwnPropertySymbols(i); f < l.length; f++)
        t.indexOf(l[f]) < 0 && Object.prototype.propertyIsEnumerable.call(i, l[f]) && (u[l[f]] = i[l[f]]);
    return u;
  };
  Object.defineProperty(g, "__esModule", { value: !0 });
  var d = E(He), fe = 89, M = 90, de = 77, H = 57, U = 219, q = 222, $ = 192, Q = 100, ve = 3e3, ge = typeof window < "u" && "navigator" in window && /Win/i.test(navigator.platform), N = typeof window < "u" && "navigator" in window && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), R = "npm__react-simple-code-editor__textarea", he = (
    /* CSS */
    `
/**
 * Reset the text fill color so that placeholder is visible
 */
.`.concat(R, `:empty {
  -webkit-text-fill-color: inherit !important;
}

/**
 * Hack to apply on some CSS on IE10 and IE11
 */
@media all and (-ms-high-contrast: none), (-ms-high-contrast: active) {
  /**
    * IE doesn't support '-webkit-text-fill-color'
    * So we use 'color: transparent' to make the text transparent on IE
    * Unlike other browsers, it doesn't affect caret color in IE
    */
  .`).concat(R, ` {
    color: transparent !important;
  }

  .`).concat(R, `::selection {
    background-color: #accef7 !important;
    color: transparent !important;
  }
}
`)
  ), ye = d.forwardRef(function(t, u) {
    var l = t.autoFocus, f = t.disabled, pe = t.form, be = t.highlight, V = t.ignoreTabKey, me = V === void 0 ? !1 : V, G = t.insertSpaces, _e = G === void 0 ? !0 : G, Ee = t.maxLength, Se = t.minLength, Ce = t.name, ke = t.onBlur, Oe = t.onClick, Ke = t.onFocus, Z = t.onKeyDown, we = t.onKeyUp, z = t.onValueChange, J = t.padding, y = J === void 0 ? 0 : J, xe = t.placeholder, De = t.preClassName, je = t.readOnly, Te = t.required, Ie = t.style, X = t.tabSize, Pe = X === void 0 ? 2 : X, ee = t.textareaClassName, Me = t.textareaId, te = t.value, Re = S(t, ["autoFocus", "disabled", "form", "highlight", "ignoreTabKey", "insertSpaces", "maxLength", "minLength", "name", "onBlur", "onClick", "onFocus", "onKeyDown", "onKeyUp", "onValueChange", "padding", "placeholder", "preClassName", "readOnly", "required", "style", "tabSize", "textareaClassName", "textareaId", "value"]), s = d.useRef({
      stack: [],
      offset: -1
    }), F = d.useRef(null), ne = d.useState(!0), ze = ne[0], Fe = ne[1], re = {
      paddingTop: typeof y == "object" ? y.top : y,
      paddingRight: typeof y == "object" ? y.right : y,
      paddingBottom: typeof y == "object" ? y.bottom : y,
      paddingLeft: typeof y == "object" ? y.left : y
    }, W = be(te), C = function(e, a) {
      return e.substring(0, a).split(`
`);
    }, L = d.useCallback(function(e, a) {
      var n, r, c;
      a === void 0 && (a = !1);
      var v = s.current, b = v.stack, x = v.offset;
      if (b.length && x > -1) {
        s.current.stack = b.slice(0, x + 1);
        var D = s.current.stack.length;
        if (D > Q) {
          var O = D - Q;
          s.current.stack = b.slice(O, D), s.current.offset = Math.max(s.current.offset - O, 0);
        }
      }
      var p = Date.now();
      if (a) {
        var _ = s.current.stack[s.current.offset];
        if (_ && p - _.timestamp < ve) {
          var j = /[^a-z0-9]([a-z0-9]+)$/i, h = (n = C(_.value, _.selectionStart).pop()) === null || n === void 0 ? void 0 : n.match(j), T = (r = C(e.value, e.selectionStart).pop()) === null || r === void 0 ? void 0 : r.match(j);
          if (h?.[1] && (!((c = T?.[1]) === null || c === void 0) && c.startsWith(h[1]))) {
            s.current.stack[s.current.offset] = o(o({}, e), { timestamp: p });
            return;
          }
        }
      }
      s.current.stack.push(o(o({}, e), { timestamp: p })), s.current.offset++;
    }, []), ae = d.useCallback(function() {
      var e = F.current;
      if (e) {
        var a = e.value, n = e.selectionStart, r = e.selectionEnd;
        L({
          value: a,
          selectionStart: n,
          selectionEnd: r
        });
      }
    }, [L]), Y = function(e) {
      var a = F.current;
      a && (a.value = e.value, a.selectionStart = e.selectionStart, a.selectionEnd = e.selectionEnd, z?.(e.value));
    }, k = function(e) {
      var a = F.current, n = s.current.stack[s.current.offset];
      n && a && (s.current.stack[s.current.offset] = o(o({}, n), { selectionStart: a.selectionStart, selectionEnd: a.selectionEnd })), L(e), Y(e);
    }, Le = function() {
      var e = s.current, a = e.stack, n = e.offset, r = a[n - 1];
      r && (Y(r), s.current.offset = Math.max(n - 1, 0));
    }, Be = function() {
      var e = s.current, a = e.stack, n = e.offset, r = a[n + 1];
      r && (Y(r), s.current.offset = Math.min(n + 1, a.length - 1));
    }, Ne = function(e) {
      if (!(Z && (Z(e), e.defaultPrevented))) {
        e.key === "Escape" && e.currentTarget.blur();
        var a = e.currentTarget, n = a.value, r = a.selectionStart, c = a.selectionEnd, v = (_e ? " " : "	").repeat(Pe);
        if (e.key === "Tab" && !me && ze)
          if (e.preventDefault(), e.shiftKey) {
            var b = C(n, r), x = b.length - 1, D = C(n, c).length - 1, O = n.split(`
`).map(function(I, oe) {
              return oe >= x && oe <= D && I.startsWith(v) ? I.substring(v.length) : I;
            }).join(`
`);
            if (n !== O) {
              var p = b[x];
              k({
                value: O,
                // Move the start cursor if first line in selection was modified
                // It was modified only if it started with a tab
                selectionStart: p?.startsWith(v) ? r - v.length : r,
                // Move the end cursor by total number of characters removed
                selectionEnd: c - (n.length - O.length)
              });
            }
          } else if (r !== c) {
            var b = C(n, r), _ = b.length - 1, j = C(n, c).length - 1, p = b[_];
            k({
              value: n.split(`
`).map(function(le, se) {
                return se >= _ && se <= j ? v + le : le;
              }).join(`
`),
              // Move the start cursor by number of characters added in first line of selection
              // Don't move it if it there was no text before cursor
              selectionStart: p && /\S/.test(p) ? r + v.length : r,
              // Move the end cursor by total number of characters added
              selectionEnd: c + v.length * (j - _ + 1)
            });
          } else {
            var h = r + v.length;
            k({
              // Insert tab character at caret
              value: n.substring(0, r) + v + n.substring(c),
              // Update caret position
              selectionStart: h,
              selectionEnd: h
            });
          }
        else if (e.key === "Backspace") {
          var T = r !== c, Ye = n.substring(0, r);
          if (Ye.endsWith(v) && !T) {
            e.preventDefault();
            var h = r - v.length;
            k({
              // Remove tab character at caret
              value: n.substring(0, r - v.length) + n.substring(c),
              // Update caret position
              selectionStart: h,
              selectionEnd: h
            });
          }
        } else if (e.key === "Enter") {
          if (r === c) {
            var A = C(n, r).pop(), B = A?.match(/^\s+/);
            if (B?.[0]) {
              e.preventDefault();
              var ie = `
` + B[0], h = r + ie.length;
              k({
                // Insert indentation character at caret
                value: n.substring(0, r) + ie + n.substring(c),
                // Update caret position
                selectionStart: h,
                selectionEnd: h
              });
            }
          }
        } else if (e.keyCode === H || e.keyCode === U || e.keyCode === q || e.keyCode === $) {
          var m = void 0;
          e.keyCode === H && e.shiftKey ? m = ["(", ")"] : e.keyCode === U ? e.shiftKey ? m = ["{", "}"] : m = ["[", "]"] : e.keyCode === q ? e.shiftKey ? m = ['"', '"'] : m = ["'", "'"] : e.keyCode === $ && !e.shiftKey && (m = ["`", "`"]), r !== c && m && (e.preventDefault(), k({
            value: n.substring(0, r) + m[0] + n.substring(r, c) + m[1] + n.substring(c),
            // Update caret position
            selectionStart: r,
            selectionEnd: c + 2
          }));
        } else (N ? (
          // Trigger undo with ⌘+Z on Mac
          e.metaKey && e.keyCode === M
        ) : (
          // Trigger undo with Ctrl+Z on other platforms
          e.ctrlKey && e.keyCode === M
        )) && !e.shiftKey && !e.altKey ? (e.preventDefault(), Le()) : (N ? (
          // Trigger redo with ⌘+Shift+Z on Mac
          e.metaKey && e.keyCode === M && e.shiftKey
        ) : ge ? (
          // Trigger redo with Ctrl+Y on Windows
          e.ctrlKey && e.keyCode === fe
        ) : (
          // Trigger redo with Ctrl+Shift+Z on other platforms
          e.ctrlKey && e.keyCode === M && e.shiftKey
        )) && !e.altKey ? (e.preventDefault(), Be()) : e.keyCode === de && e.ctrlKey && (!N || e.shiftKey) && (e.preventDefault(), Fe(function(I) {
          return !I;
        }));
      }
    }, We = function(e) {
      var a = e.currentTarget, n = a.value, r = a.selectionStart, c = a.selectionEnd;
      L({
        value: n,
        selectionStart: r,
        selectionEnd: c
      }, !0), z(n);
    };
    return d.useEffect(function() {
      ae();
    }, [ae]), d.useImperativeHandle(u, function() {
      return {
        get session() {
          return {
            history: s.current
          };
        },
        set session(e) {
          s.current = e.history;
        }
      };
    }, []), d.createElement(
      "div",
      o({}, Re, { style: o(o({}, w.container), Ie) }),
      d.createElement("pre", o({ className: De, "aria-hidden": "true", style: o(o(o({}, w.editor), w.highlight), re) }, typeof W == "string" ? { dangerouslySetInnerHTML: { __html: W + "<br />" } } : { children: W })),
      d.createElement("textarea", { ref: function(e) {
        return F.current = e;
      }, style: o(o(o({}, w.editor), w.textarea), re), className: R + (ee ? " ".concat(ee) : ""), id: Me, value: te, onChange: We, onKeyDown: Ne, onClick: Oe, onKeyUp: we, onFocus: Ke, onBlur: ke, disabled: f, form: pe, maxLength: Ee, minLength: Se, name: Ce, placeholder: xe, readOnly: je, required: Te, autoFocus: l, autoCapitalize: "off", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "data-gramm": !1 }),
      d.createElement("style", { dangerouslySetInnerHTML: { __html: he } })
    );
  }), w = {
    container: {
      position: "relative",
      textAlign: "left",
      boxSizing: "border-box",
      padding: 0,
      overflow: "hidden"
    },
    textarea: {
      position: "absolute",
      top: 0,
      left: 0,
      height: "100%",
      width: "100%",
      resize: "none",
      color: "inherit",
      overflow: "hidden",
      MozOsxFontSmoothing: "grayscale",
      WebkitFontSmoothing: "antialiased",
      WebkitTextFillColor: "transparent"
    },
    highlight: {
      position: "relative",
      pointerEvents: "none"
    },
    editor: {
      margin: 0,
      border: 0,
      background: "none",
      boxSizing: "inherit",
      display: "inherit",
      fontFamily: "inherit",
      fontSize: "inherit",
      fontStyle: "inherit",
      fontVariantLigatures: "inherit",
      fontWeight: "inherit",
      letterSpacing: "inherit",
      lineHeight: "inherit",
      tabSize: "inherit",
      textIndent: "inherit",
      textRendering: "inherit",
      textTransform: "inherit",
      whiteSpace: "pre-wrap",
      wordBreak: "keep-all",
      overflowWrap: "break-word"
    }
  };
  return g.default = ye, g;
}
var ce = qe();
const $e = /* @__PURE__ */ Ae(ce), Ge = /* @__PURE__ */ Ue({
  __proto__: null,
  default: $e
}, [ce]);
export {
  Ge as i
};
//# sourceMappingURL=index-BkoV_16g.js.map
