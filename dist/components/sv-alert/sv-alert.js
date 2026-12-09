import { svPalette as e } from "../../theme/palette.js";
import t from "../shared/icons/close.js";
import n from "../shared/icons/error.js";
import r from "../shared/icons/info.js";
import i from "../shared/icons/warning.js";
import { SvButton as a } from "../sv-button/sv-button.js";
import { alertStyles as o } from "./sv-alert.styles.js";
import { useDefaultProps as s } from "@mui/material/DefaultPropsProvider";
import c from "clsx";
import { mergeSx as l } from "merge-sx";
import { Children as u, Fragment as d, cloneElement as f, forwardRef as p, isValidElement as m } from "react";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
import _ from "@mui/material/ButtonBase";
import v from "@mui/material/SvgIcon";
import { c as y } from "react/compiler-runtime";
import b from "@mui/material/Alert";
// src/components/sv-alert/sv-alert.tsx
function x(e) {
	let t = y(12), { severity: a } = e, o;
	bb0: {
		if (a === "warning") {
			o = i;
			break bb0;
		}
		if (a === "error") {
			o = n;
			break bb0;
		}
		o = r;
	}
	let s = o, c;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = { "& .SvAlert-statusGlyph": { fill: S } }, t[0] = c) : c = t[0];
	let l;
	t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
		width: "24px",
		height: "24px"
	}, t[1] = l) : l = t[1];
	let u;
	t[2] === s ? u = t[3] : (u = /* @__PURE__ */ h(s, { sx: l }), t[2] = s, t[3] = u);
	let d = a === "warning" ? "inset(10px 11px 6px)" : "inset(7px 11px 6px)", f;
	t[4] === d ? f = t[5] : (f = {
		width: "24px",
		height: "24px",
		clipPath: d
	}, t[4] = d, t[5] = f);
	let p;
	t[6] !== s || t[7] !== f ? (p = /* @__PURE__ */ h(s, {
		className: "SvAlert-statusGlyph",
		sx: f
	}), t[6] = s, t[7] = f, t[8] = p) : p = t[8];
	let m;
	return t[9] !== u || t[10] !== p ? (m = /* @__PURE__ */ g(v, {
		sx: c,
		children: [u, p]
	}), t[9] = u, t[10] = p, t[11] = m) : m = t[11], m;
}
function S(t) {
	return e(t).figma?.white ?? (t.vars ?? t).palette.common.white;
}
var C = p(function(e, t) {
	let n = y(13), r, i, a;
	if (n[0] !== e) {
		let { color: t, size: o, edge: s, loading: c, loadingIndicator: l, ownerState: u, sx: d, className: f, ...p } = e;
		a = d, r = f, i = p, n[0] = e, n[1] = r, n[2] = i, n[3] = a;
	} else r = n[1], i = n[2], a = n[3];
	let o;
	n[4] === r ? o = n[5] : (o = c("SvAlert-close", r), n[4] = r, n[5] = o);
	let s;
	n[6] === a ? s = n[7] : (s = l(E, a), n[6] = a, n[7] = s);
	let u;
	return n[8] !== i || n[9] !== t || n[10] !== o || n[11] !== s ? (u = /* @__PURE__ */ h(_, {
		...i,
		ref: t,
		type: "button",
		disableRipple: !0,
		className: o,
		sx: s
	}), n[8] = i, n[9] = t, n[10] = o, n[11] = s, n[12] = u) : u = n[12], u;
});
function w(e) {
	return u.map(e, (e) => {
		if (!m(e)) return e;
		if (e.type === d) {
			let t = e;
			return f(t, { children: w(t.props.children) });
		}
		return e.type === a ? f(e, {
			variant: "text",
			color: "inherit"
		}) : e;
	});
}
var T = p(function(e, n) {
	let r = s({
		props: e,
		name: "SvAlert"
	}), { severity: i = "info", className: a, sx: u, iconMapping: d, slots: f, action: p, ...m } = s({
		props: r,
		name: "MuiAlert"
	});
	return /* @__PURE__ */ h(b, {
		...m,
		ref: n,
		severity: i,
		variant: "standard",
		color: i,
		iconMapping: {
			warning: /* @__PURE__ */ h(x, { severity: "warning" }),
			error: /* @__PURE__ */ h(x, { severity: "error" }),
			info: /* @__PURE__ */ h(x, { severity: "info" }),
			...d
		},
		slots: {
			closeButton: C,
			closeIcon: t,
			...f
		},
		action: w(p),
		className: c("SvAlert-root", `SvAlert-${i}`, a),
		sx: l(o(i), u)
	});
});
function E(t) {
	return {
		width: "16px",
		height: "16px",
		minWidth: 0,
		p: 0,
		borderRadius: "50%",
		color: e(t).figma?.iconPrimary ?? (t.vars ?? t).palette.action.active,
		"& .MuiSvgIcon-root": { fontSize: "16px" },
		"&:hover": { backgroundColor: e(t).figma?.alphaBackHover ?? (t.vars ?? t).palette.action.hover },
		"&.Mui-focusVisible": {
			outline: "2px solid",
			outlineColor: "primary.main",
			outlineOffset: "2px"
		}
	};
}
export { T as SvAlert };

//# sourceMappingURL=sv-alert.js.map