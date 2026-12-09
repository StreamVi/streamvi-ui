import { svTypography as e } from "../../theme/typography.js";
import { SvRadio as t } from "../sv-radio/sv-radio.js";
import { FieldHelp as n, FieldLabel as r, FieldRoot as i } from "./field-layout.js";
import { useDefaultProps as a } from "@mui/material/DefaultPropsProvider";
import o from "clsx";
import { mergeSx as s } from "merge-sx";
import { createElement as c, forwardRef as l, useId as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { mergeSlotProps as p } from "@mui/material/utils";
import { useFormControl as m } from "@mui/material/FormControl";
import h from "@mui/material/FormControlLabel";
import g from "@mui/material/RadioGroup";
import { composeRefs as _ } from "@radix-ui/react-compose-refs";
// src/components/sv-radio-group/sv-radio-group.tsx
function v(e = {}, t = {}) {
	return {
		...p(t, e),
		...e.ref || t.ref ? { ref: _(e.ref, t.ref) } : {},
		slots: {
			...e.slots,
			...t.slots
		},
		slotProps: {
			input: (n) => {
				let r = typeof e.slotProps?.input == "function" ? e.slotProps.input(n) : e.slotProps?.input, i = typeof t.slotProps?.input == "function" ? t.slotProps.input(n) : t.slotProps?.input;
				return {
					...p(i, r ?? {}),
					...r?.ref || i?.ref ? { ref: _(r?.ref, i?.ref) } : {}
				};
			},
			root: (n) => {
				let r = typeof e.slotProps?.root == "function" ? e.slotProps.root(n) : e.slotProps?.root, i = typeof t.slotProps?.root == "function" ? t.slotProps.root(n) : t.slotProps?.root, a = r && "ref" in r ? r.ref : void 0, o = i && "ref" in i ? i.ref : void 0;
				return {
					...p(i, r ?? {}),
					...a || o ? { ref: _(a, o) } : {}
				};
			}
		}
	};
}
var y = l(function(l, _) {
	let y = a({
		props: {},
		name: "MuiRadioGroup"
	}), b = a({
		props: {},
		name: "SvRadioGroup"
	}), x = a({
		props: l,
		name: "SvRadioGroup"
	}), { options: S, children: C, label: w, helperText: T, error: E, disabled: D, required: O, className: k, sx: A, slotProps: j = {}, ...M } = a({
		props: x,
		name: "MuiRadioGroup"
	}), N = [
		l,
		b,
		y
	].find((e) => e.children !== void 0 || e.options !== void 0), P = N?.options, F = m(), I = a({
		props: j.formControl ?? {},
		name: "MuiFormControl"
	}), L = D ?? j.formControl?.disabled ?? F?.disabled ?? I.disabled, R = E ?? j.formControl?.error ?? F?.error ?? I.error, z = O ?? j.formControl?.required ?? F?.required ?? I.required, B = u(), V = j.label?.id ?? `${B}-label`, H = j.helperText?.id ?? `${B}-help`, U = [...new Set([...M["aria-describedby"]?.split(/\s+/) ?? [], ...T == null ? [] : [H]].filter(Boolean))].join(" ") || void 0, W = /* @__PURE__ */ d(g, {
		...M,
		ref: _,
		className: o("SvRadioGroup-root", k),
		sx: s(y.sx, b.sx, l.sx),
		"aria-labelledby": M["aria-labelledby"] ?? (M["aria-label"] === void 0 && w != null ? V : void 0),
		"aria-describedby": U,
		"aria-invalid": M["aria-invalid"] ?? (R || void 0),
		"aria-required": M["aria-required"] ?? (z || void 0),
		children: P === void 0 ? N?.children : P.map((n) => {
			let r = v(j.radio, n.slotProps?.radio);
			return /* @__PURE__ */ c(h, {
				...n.slotProps?.label,
				key: n.value,
				value: n.value,
				label: n.label,
				disabled: n.disabled ?? n.slotProps?.label?.disabled ?? r.disabled,
				slotProps: {
					...n.slotProps?.label?.slotProps,
					typography: p(n.slotProps?.label?.slotProps?.typography, { sx: (t) => e(t, "svBody1") })
				},
				sx: s({
					m: 0,
					gap: "4px"
				}, n.slotProps?.label?.sx),
				control: /* @__PURE__ */ d(t, {
					...r,
					value: n.value,
					disabled: n.disabled ?? r.disabled,
					required: r.required ?? n.slotProps?.label?.required ?? z
				})
			});
		})
	});
	return P === void 0 && w == null && T == null && D === void 0 && E === void 0 && O === void 0 && j.formControl === void 0 ? W : /* @__PURE__ */ f(i, {
		...j.formControl,
		disabled: L,
		error: R,
		required: z,
		className: o("SvRadioGroup-formControl", j.formControl?.className),
		children: [
			w != null && /* @__PURE__ */ d(r, {
				...j.label,
				id: V,
				className: o("SvRadioGroup-label", j.label?.className),
				children: w
			}),
			W,
			T != null && /* @__PURE__ */ d(n, {
				...j.helperText,
				id: H,
				className: o("SvRadioGroup-helperText", j.helperText?.className),
				children: T
			})
		]
	});
});
export { y as SvRadioGroup };

//# sourceMappingURL=sv-radio-group.js.map