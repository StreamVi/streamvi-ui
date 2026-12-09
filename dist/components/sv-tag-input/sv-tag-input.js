import e from "../shared/icons/arrow-drop-down.js";
import t from "../shared/icons/close.js";
import { SvChip as n } from "../sv-chip/sv-chip.js";
import { SvField as r } from "../sv-field/sv-field.js";
import { tagChipStyles as i, tagClearStyles as a, tagRootStyles as o } from "./sv-tag-input.styles.js";
import s from "@mui/material/Box";
import { useDefaultProps as c } from "@mui/material/DefaultPropsProvider";
import l from "clsx";
import { mergeSx as u } from "merge-sx";
import { createContext as d, forwardRef as f, useCallback as p, useContext as m, useRef as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
import { mergeSlotProps as y } from "@mui/material/utils";
import b from "@mui/material/IconButton";
import { composeRefs as x } from "@radix-ui/react-compose-refs";
import { c as S } from "react/compiler-runtime";
import C from "@mui/material/Autocomplete";
import w from "@mui/material/Portal";
// src/components/sv-tag-input/sv-tag-input.tsx
var T = f(function(e, t) {
	let r = S(3), i;
	return r[0] !== e || r[1] !== t ? (i = /* @__PURE__ */ _(n, {
		...e,
		ref: t,
		variant: "filled"
	}), r[0] = e, r[1] = t, r[2] = i) : i = r[2], i;
}), E = d(null), D = f(function(e, t) {
	let n = S(23), r, i;
	n[0] === e ? (r = n[1], i = n[2]) : ({ownerState: r, ...i} = e, n[0] = e, n[1] = r, n[2] = i);
	let a = m(E);
	if (!a) return null;
	let o = a.component ?? b, s;
	n[3] !== a.component || n[4] !== r ? (s = a.component && { ownerState: r }, n[3] = a.component, n[4] = r, n[5] = s) : s = n[5];
	let c, l;
	n[6] === i ? (c = n[7], l = n[8]) : (c = (e) => {
		i.onMouseDown?.(e), e.preventDefault();
	}, l = (e) => {
		i.onKeyDown?.(e), e.stopPropagation();
	}, n[6] = i, n[7] = c, n[8] = l);
	let u;
	n[9] !== a.inputRef || n[10] !== i ? (u = (e) => {
		i.onClick?.(e), e.defaultPrevented || a.inputRef.current?.focus({ preventScroll: !0 });
	}, n[9] = a.inputRef, n[10] = i, n[11] = u) : u = n[11];
	let d;
	n[12] !== o || n[13] !== i || n[14] !== t || n[15] !== s || n[16] !== c || n[17] !== l || n[18] !== u ? (d = /* @__PURE__ */ _(o, {
		...i,
		...s,
		ref: t,
		onMouseDown: c,
		onKeyDown: l,
		onClick: u
	}), n[12] = o, n[13] = i, n[14] = t, n[15] = s, n[16] = c, n[17] = l, n[18] = u, n[19] = d) : d = n[19];
	let f;
	return n[20] !== a.container || n[21] !== d ? (f = /* @__PURE__ */ _(w, {
		container: a.container,
		children: d
	}), n[20] = a.container, n[21] = d, n[22] = f) : f = n[22], f;
}), O = f(function(n, d) {
	let f = c({
		props: {},
		name: "MuiAutocomplete"
	}), m = c({
		props: {},
		name: "SvTagInput"
	}), b = c({
		props: n,
		name: "SvTagInput"
	}), { label: S, helperText: w, error: O = !1, placeholder: k, labelAdornment: A, className: j, sx: M, slotProps: N = {}, slots: P, options: F = [], renderInput: I, renderValue: L, clearIcon: R, popupIcon: z = /* @__PURE__ */ _(e, {}), clearText: B = "Clear", size: V = "medium", ...H } = c({
		props: b,
		name: "MuiAutocomplete"
	}), { textField: U, ...W } = N, G = h(null), K = h(null), q = p(() => G.current, []), J = u(!I && o, f.sx, m.sx, n.sx);
	return /* @__PURE__ */ _(E.Provider, {
		value: {
			container: q,
			inputRef: K,
			component: P?.clearIndicator
		},
		children: /* @__PURE__ */ _(C, {
			...H,
			onKeyDown: (e) => {
				H.onKeyDown?.(e), !I && e.target instanceof Element && e.target.closest(".SvField-header") && (e.defaultMuiPrevented = !0);
			},
			ref: d,
			multiple: !0,
			freeSolo: !0,
			options: F,
			size: V,
			clearText: B,
			popupIcon: z,
			clearIcon: I ? R === void 0 ? /* @__PURE__ */ _(t, {}) : R : R === void 0 ? B : R,
			className: l("SvTagInput-root", j),
			sx: J,
			slots: {
				...P,
				chip: P?.chip ?? T,
				...!I && { clearIndicator: D }
			},
			slotProps: {
				...W,
				root: y(W.root, { sx: J }),
				...!I && { clearIndicator: y(W.clearIndicator, {
					tabIndex: 0,
					sx: a
				}) },
				chip: y(W.chip, { sx: i })
			},
			renderValue: L,
			renderInput: I ?? ((e) => {
				let t = typeof U == "function" ? U({
					id: e.id,
					disabled: e.disabled,
					fullWidth: e.fullWidth,
					size: V,
					readOnly: H.readOnly ?? !1,
					error: O
				}) : U;
				return /* @__PURE__ */ _(r, {
					label: S,
					helperText: w,
					error: O,
					placeholder: k,
					labelAdornment: A,
					...t,
					...e,
					headerAction: (e) => /* @__PURE__ */ v(g, { children: [typeof t?.headerAction == "function" ? t.headerAction(e) : t?.headerAction, /* @__PURE__ */ _(s, {
						component: "span",
						ref: G,
						className: "SvTagInput-clearTarget",
						sx: { display: "flex" }
					})] }),
					sx: u(!S && !t?.label && !A && !t?.labelAdornment && !t?.headerAction && { "& .SvField-header:has(.SvTagInput-clearTarget:empty)": { display: "none" } }, t?.sx),
					slotProps: {
						...t?.slotProps,
						inputLabel: y(t?.slotProps?.inputLabel, e.slotProps.inputLabel),
						input: (n) => {
							let r = t?.slotProps?.input, i = typeof r == "function" ? r(n) : r, a = i && "ref" in i ? i.ref : void 0;
							return {
								...y(i, e.slotProps.input),
								ref: x(a, e.slotProps.input.ref)
							};
						},
						htmlInput: (n) => {
							let r = t?.slotProps?.htmlInput, i = typeof r == "function" ? r(n) : r;
							return {
								...y(i, e.slotProps.htmlInput),
								ref: x(i?.ref, e.slotProps.htmlInput.ref, K)
							};
						}
					}
				});
			})
		})
	});
});
export { O as SvTagInput };

//# sourceMappingURL=sv-tag-input.js.map