import e from "../shared/icons/add.js";
import t from "../shared/icons/remove.js";
import { SvField as n, resolveFieldSlot as r } from "../sv-field/sv-field.js";
import { SvIconButton as i } from "../sv-icon-button/sv-icon-button.js";
import { clampNumber as a, parseNumber as o, stepNumber as ee } from "./number.js";
import { useDefaultProps as s } from "@mui/material/DefaultPropsProvider";
import c from "clsx";
import { mergeSx as l } from "merge-sx";
import { forwardRef as u, useEffect as d, useState as f } from "react";
import { jsx as p } from "react/jsx-runtime";
import { useForkRef as m } from "@mui/material/utils";
import h from "@mui/material/InputAdornment";
// src/components/sv-number-field/sv-number-field.tsx
var g = u(function(u, g) {
	let _ = s({
		props: {},
		name: "SvNumberField"
	}), v = s({
		props: u,
		name: "SvNumberField"
	}), y = s({
		props: v,
		name: "SvField"
	}), { value: b, defaultValue: x = null, onChange: S, min: C, max: w, step: T = 1, disabled: E = !1, readOnly: D = !1, onBlur: te, onKeyDown: ne, inputRef: re, className: ie, slots: O = {}, slotProps: k = {}, ...A } = s({
		props: y,
		name: "MuiTextField"
	}), [j, M] = f(() => a(x, C, w)), N = b === void 0 ? j : b, [P, F] = f(null);
	P && !Object.is(P.base, N) && F(null);
	let I = P && Object.is(P.base, N) ? P.text : String(N ?? ""), L = {
		...A,
		value: N,
		disabled: E,
		readOnly: D,
		min: C,
		max: w,
		step: T,
		error: A.error ?? !1,
		required: A.required ?? !1,
		fullWidth: A.fullWidth ?? !1,
		multiline: !1,
		variant: "outlined"
	}, R = r(k.root, L), z = r(k.input, L), ae = r(k.htmlInput, L), B = {
		...z?.inputProps,
		...ae,
		...z?.slotProps?.input
	};
	delete B.value, delete B.defaultValue;
	let V = !!(E || R?.disabled || z?.disabled || B.disabled), H = !!(D || z?.readOnly || B.readOnly), U = V || H, W = {
		...L,
		disabled: V,
		readOnly: H
	}, G = r(k.increment, W), K = r(k.decrement, W), q = o(I), J = q === void 0 ? N : q, Y = (e) => {
		let t = e === 1 ? G : K;
		return !!(U || J !== null && (e === 1 ? w !== void 0 && J >= w : C !== void 0 && J <= C) || t?.disabled || t?.loading);
	}, X = (e, t = o(I)) => {
		if (U || e.defaultPrevented || (F(null), t === void 0)) return;
		let n = a(t, C, w);
		Object.is(n, N) || (b === void 0 && M(n), S?.(e, n));
	}, Z = (e, t) => {
		Y(t) || X(e, ee(J, t, T, C, w));
	}, [Q, oe] = f(null), se = m(re, z?.inputRef, oe);
	d(() => {
		let e = Q?.form;
		if (!e) return;
		let t = (e) => {
			queueMicrotask(() => {
				e.defaultPrevented || (F(null), b === void 0 && M(a(x, C, w)));
			});
		};
		return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
	}, [
		Q,
		b,
		x,
		C,
		w
	]);
	let ce = (e) => {
		(R?.onKeyDown ?? ne)?.(e), e.defaultPrevented || U || e.nativeEvent.isComposing || e.target !== Q || (e.key === "Enter" ? (X(e), e.preventDefault()) : e.key === "ArrowUp" || e.key === "ArrowDown" ? (Z(e, e.key === "ArrowUp" ? 1 : -1), e.preventDefault()) : e.key === "Escape" && F(null));
	}, $ = (n) => {
		let r = n === 1 ? G : K, a = (n === 1 ? O.increment : O.decrement) ?? i;
		return /* @__PURE__ */ p(a, {
			size: "small",
			"aria-label": n === 1 ? "Increase value" : "Decrease value",
			...r,
			type: "button",
			disabled: Y(n),
			className: c(n === 1 ? "SvNumberField-increment" : "SvNumberField-decrement", r?.className),
			sx: l((e) => ({ color: `var(--SvField-secondary, ${(e.vars ?? e).palette.text.secondary})` }), r?.sx),
			onMouseDown: (e) => {
				r?.onMouseDown?.(e), e.preventDefault();
			},
			onClick: (e) => {
				Y(n) || (r?.onClick?.(e), e.defaultPrevented || Z(e, n));
			},
			children: r?.children ?? p(n === 1 ? e : t, {})
		});
	}, { increment: le, decrement: ue, ...de } = O, { increment: fe, decrement: pe, ...me } = k;
	return /* @__PURE__ */ p(n, {
		...A,
		sx: l(_.sx, A.sx),
		ref: g,
		className: c("SvNumberField-root", ie),
		disabled: V,
		value: I,
		type: "text",
		slots: de,
		slotProps: {
			...me,
			root: {
				...R,
				onKeyDown: ce
			},
			input: {
				...z,
				inputProps: void 0,
				slotProps: {
					...z?.slotProps,
					input: void 0
				},
				inputRef: se,
				value: I,
				defaultValue: void 0,
				type: "text",
				multiline: !1,
				disabled: V,
				readOnly: H,
				sx: l({ gap: "10px" }, z?.sx),
				startAdornment: /* @__PURE__ */ p(h, {
					position: "start",
					children: $(-1)
				}),
				endAdornment: /* @__PURE__ */ p(h, {
					position: "end",
					children: $(1)
				}),
				onChange: (e) => {
					z?.onChange?.(e), !U && !e.defaultPrevented && F({
						base: N,
						text: e.target.value
					});
				},
				onBlur: (e) => {
					(z?.onBlur ?? te)?.(e);
				}
			},
			htmlInput: {
				...B,
				onBlur: (e) => {
					B.onBlur?.(e), X(e);
				},
				type: "text",
				disabled: V,
				readOnly: H,
				role: "spinbutton",
				inputMode: "decimal",
				"aria-valuemin": C,
				"aria-valuemax": w,
				"aria-valuenow": q ?? void 0,
				style: {
					textAlign: "center",
					...B.style
				}
			}
		}
	});
});
export { g as SvNumberField };

//# sourceMappingURL=sv-number-field.js.map