import e from "../shared/icons/keyboard-arrow-down.js";
import { SvField as t } from "../sv-field/sv-field.js";
import { SvIconButton as n } from "../sv-icon-button/sv-icon-button.js";
import { menuItemSx as r, menuPaperSx as i } from "./menu-paper.js";
import { SelectOptionContent as a } from "./select-option-content.js";
import { selectStyles as o } from "./sv-select.styles.js";
import { useDefaultProps as s } from "@mui/material/DefaultPropsProvider";
import c from "clsx";
import { mergeSx as l } from "merge-sx";
import { Children as ee, cloneElement as u, createElement as d, isValidElement as f, useId as te } from "react";
import { jsx as p } from "react/jsx-runtime";
import { useFormControl as ne } from "@mui/material/FormControl";
import re from "@mui/material/MenuItem";
import { c as ie } from "react/compiler-runtime";
import m from "@mui/material/Select";
// src/components/sv-select/sv-select.tsx
function ae(t) {
	let r = ie(4), { className: i } = t, a, o;
	r[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
		pointerEvents: "none",
		position: "absolute"
	}, o = /* @__PURE__ */ p(e, {}), r[0] = a, r[1] = o) : (a = r[0], o = r[1]);
	let s;
	return r[2] === i ? s = r[3] : (s = /* @__PURE__ */ p(n, {
		component: "span",
		className: i,
		size: "small",
		tabIndex: -1,
		role: "presentation",
		"aria-hidden": "true",
		disableRipple: !0,
		sx: a,
		children: o
	}), r[2] = i, r[3] = s), s;
}
function oe({ selectElement: e, className: t, id: n, inputProps: r }) {
	return e ? u(e, {
		id: e.props.id ?? n,
		className: c(t, e.props.className),
		"aria-describedby": c(e.props["aria-describedby"], r?.["aria-describedby"]) || void 0
	}) : null;
}
function h(n) {
	let a = ie(33), d;
	a[0] === Symbol.for("react.memo_cache_sentinel") ? (d = {
		props: {},
		name: "MuiSelect"
	}, a[0] = d) : d = a[0];
	let h = s(d), g;
	a[1] === Symbol.for("react.memo_cache_sentinel") ? (g = {
		props: {},
		name: "SvSelect"
	}, a[1] = g) : g = a[1];
	let _ = s(g), v;
	a[2] === n ? v = a[3] : (v = {
		props: n,
		name: "SvSelect"
	}, a[2] = n, a[3] = v);
	let y = s(v), b;
	a[4] === y ? b = a[5] : (b = {
		props: y,
		name: "MuiSelect"
	}, a[4] = y, a[5] = b);
	let { className: x, sx: le, MenuProps: S, IconComponent: ue, label: C, helperText: w, labelAdornment: T, headerAction: E, children: de, options: fe, multiple: pe, ...D } = s(b), O = [
		n,
		_,
		h
	].find(ce), k = O?.options, A = k === void 0 && D.native, j = k === void 0 ? O?.children : k.map(se), M;
	a[6] === Symbol.for("react.memo_cache_sentinel") ? (M = {
		props: {},
		name: "MuiMenuItem"
	}, a[6] = M) : M = a[6];
	let me = s(M), N = ne(), P = D.variant ?? N?.variant ?? "outlined", he = te(), F = D.id ?? he, I = D.labelId ?? (C == null ? void 0 : `${F}-label`), L = f(D.input) ? D.input.props : void 0, R = D.size ?? L?.size ?? N?.size ?? "medium", z = S?.slotProps?.paper, B;
	a[7] === x ? B = a[8] : (B = c("SvSelect-root", x), a[7] = x, a[8] = B);
	let V;
	a[9] === Symbol.for("react.memo_cache_sentinel") ? (V = {
		vertical: -4,
		horizontal: "center"
	}, a[9] = V) : V = a[9];
	let H;
	a[10] !== S || a[11] !== z ? (H = S?.slots?.paper ? S : {
		...S,
		slotProps: {
			...S?.slotProps,
			paper: (e) => {
				let t = typeof z == "function" ? z(e) : z;
				return {
					...t,
					sx: l(i, t?.sx)
				};
			}
		}
	}, a[10] = S, a[11] = z, a[12] = H) : H = a[12];
	let U;
	a[13] === H ? U = a[14] : (U = {
		transformOrigin: V,
		...H
	}, a[13] = H, a[14] = U);
	let ge = /* @__PURE__ */ p(m, {
		...D,
		multiple: !1,
		inputProps: {
			...D.inputProps,
			multiple: !1
		},
		input: f(D.input) ? u(D.input, { inputProps: {
			...L?.inputProps,
			multiple: !1
		} }) : D.input,
		id: F,
		labelId: I,
		variant: P,
		size: R,
		native: A,
		IconComponent: ue ?? (A ? e : ae),
		className: B,
		sx: l(!D.input && !A && P === "outlined" && o(), h.sx, _.sx, !D.slotProps && L?.slotProps?.root?.sx, L?.sx, D.slotProps?.root?.sx, n.sx),
		MenuProps: U,
		children: A ? j : ee.map(j, (e) => f(e) && e.type === re ? u(e, { sx: l(r, me.sx, e.props.sx) }) : e)
	}), W = D.labelId ? void 0 : C, G = D.disabled ?? N?.disabled ?? !1, K = D.error ?? N?.error ?? !1, q = D.required ?? N?.required ?? !1, J = D.fullWidth ?? N?.fullWidth ?? !1, Y;
	a[15] === Symbol.for("react.memo_cache_sentinel") ? (Y = { input: oe }, a[15] = Y) : Y = a[15];
	let X;
	a[16] === I ? X = a[17] : (X = { id: I }, a[16] = I, a[17] = X);
	let Z = { selectElement: ge }, Q;
	a[18] !== X || a[19] !== Z ? (Q = {
		inputLabel: X,
		input: Z
	}, a[18] = X, a[19] = Z, a[20] = Q) : Q = a[20];
	let $;
	return a[21] !== E || a[22] !== w || a[23] !== F || a[24] !== T || a[25] !== R || a[26] !== G || a[27] !== K || a[28] !== q || a[29] !== J || a[30] !== Q || a[31] !== W ? ($ = /* @__PURE__ */ p(t, {
		id: F,
		label: W,
		helperText: w,
		labelAdornment: T,
		headerAction: E,
		disabled: G,
		error: K,
		required: q,
		fullWidth: J,
		size: R,
		slots: Y,
		slotProps: Q
	}), a[21] = E, a[22] = w, a[23] = F, a[24] = T, a[25] = R, a[26] = G, a[27] = K, a[28] = q, a[29] = J, a[30] = Q, a[31] = W, a[32] = $) : $ = a[32], $;
}
function se(e, t) {
	return /* @__PURE__ */ d(re, {
		...e.slotProps?.item,
		key: e.key ?? (typeof e.value == "string" || typeof e.value == "number" ? e.value : t),
		value: e.value,
		disabled: e.disabled
	}, e.avatar ? /* @__PURE__ */ p(a, {
		label: e.label,
		avatar: e.avatar
	}) : e.label);
}
function ce(e) {
	return e.children !== void 0 || e.options !== void 0;
}
h.muiName = m.muiName;
export { h as SvSelect };

//# sourceMappingURL=sv-select.js.map