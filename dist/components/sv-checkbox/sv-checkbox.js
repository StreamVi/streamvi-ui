import { svTokens as e } from "../../theme/tokens.js";
import { svTypography as t } from "../../theme/typography.js";
import n from "../shared/icons/check.js";
import r from "../shared/icons/remove.js";
import i from "@mui/material/Box";
import { useDefaultProps as a } from "@mui/material/DefaultPropsProvider";
import o from "clsx";
import { mergeSx as s } from "merge-sx";
import { forwardRef as c } from "react";
import { jsx as l } from "react/jsx-runtime";
import { buttonBaseClasses as u } from "@mui/material/ButtonBase";
import d, { checkboxClasses as f } from "@mui/material/Checkbox";
import { mergeSlotProps as p } from "@mui/material/utils";
// src/components/sv-checkbox/sv-checkbox.tsx
var m = {
	width: "var(--SvCheckbox-size)",
	height: "var(--SvCheckbox-size)",
	borderRadius: "4px",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	flexShrink: 0,
	boxSizing: "border-box"
}, h = {
	border: "2px solid var(--SvCheckbox-stroke)",
	[`.${f.root}.${f.disabled} &`]: { opacity: .4 }
}, g = {
	backgroundColor: "var(--SvCheckbox-fill)",
	color: "var(--SvCheckbox-foreground)",
	[`.${f.root}.${f.disabled} &`]: { opacity: .5 }
}, _ = c(function(c, f) {
	let _ = a({
		props: {},
		name: "MuiCheckbox"
	}), v = a({
		props: {},
		name: "SvCheckbox"
	}), y = a({
		props: c,
		name: "SvCheckbox"
	}), { selectionNumber: b, className: x, sx: S, slotProps: C, icon: w, checkedIcon: T, indeterminateIcon: E, size: D = "small", color: O = "primary", disableRipple: k = !0, ...A } = a({
		props: y,
		name: "MuiCheckbox"
	}), j = s((t) => {
		let n = (t.vars ?? t).palette, r = n[O], i = r && typeof r == "object" && "main" in r ? r.main : n.text.secondary;
		return {
			padding: 0,
			minWidth: 16,
			minHeight: 16,
			"--SvCheckbox-size": "16px",
			"--SvCheckbox-accent": e(t).accent,
			"--SvCheckbox-stroke": e(t).stroke,
			"--SvCheckbox-foreground": "#fff",
			"--SvCheckbox-fill": O === "primary" ? "var(--SvCheckbox-accent)" : O === "default" ? n.text.secondary : i,
			[`&.${u.focusVisible}`]: {
				outline: `2px solid ${e(t).focus}`,
				outlineOffset: 2
			}
		};
	}, _.sx, v.sx, c.sx), M = /* @__PURE__ */ l(i, {
		component: "span",
		"aria-hidden": "true",
		sx: s(m, h)
	}), N = /* @__PURE__ */ l(i, {
		component: "span",
		"aria-hidden": "true",
		sx: s(m, g),
		children: b == null ? /* @__PURE__ */ l(n, { sx: { fontSize: "var(--SvCheckbox-size)" } }) : /* @__PURE__ */ l(i, {
			component: "span",
			className: "SvCheckbox-number",
			sx: (e) => ({
				display: "block",
				maxWidth: "100%",
				overflow: "hidden",
				whiteSpace: "nowrap",
				...t(e, "svBody2"),
				textAlign: "center"
			}),
			children: b
		})
	}), P = /* @__PURE__ */ l(i, {
		component: "span",
		"aria-hidden": "true",
		sx: s(m, g),
		children: /* @__PURE__ */ l(r, { sx: { fontSize: "var(--SvCheckbox-size)" } })
	});
	return /* @__PURE__ */ l(d, {
		...A,
		size: D,
		color: O,
		disableRipple: k,
		icon: w ?? M,
		checkedIcon: T ?? N,
		indeterminateIcon: E ?? P,
		ref: f,
		className: o("SvCheckbox-root", x),
		sx: j,
		slotProps: {
			...C,
			root: p(C?.root, { sx: j })
		}
	});
});
export { _ as SvCheckbox };

//# sourceMappingURL=sv-checkbox.js.map