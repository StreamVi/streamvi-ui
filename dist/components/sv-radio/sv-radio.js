import { svTokens as e } from "../../theme/tokens.js";
import t from "../shared/icons/check.js";
import n from "@mui/material/Box";
import { useDefaultProps as r } from "@mui/material/DefaultPropsProvider";
import i from "clsx";
import { mergeSx as a } from "merge-sx";
import { forwardRef as o } from "react";
import { jsx as s } from "react/jsx-runtime";
import { buttonBaseClasses as c } from "@mui/material/ButtonBase";
import { mergeSlotProps as l } from "@mui/material/utils";
import u, { radioClasses as d } from "@mui/material/Radio";
// src/components/sv-radio/sv-radio.tsx
var f = {
	width: "var(--SvRadio-size)",
	height: "var(--SvRadio-size)",
	borderRadius: "50%",
	boxSizing: "border-box",
	flexShrink: 0,
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	[`.${d.root}.${d.disabled} &`]: { opacity: .4 },
	"@media (forced-colors: active)": {
		forcedColorAdjust: "none",
		[`.${d.root}.${d.disabled} &`]: { opacity: 1 }
	}
}, p = o(function(o, p) {
	let m = r({
		props: {},
		name: "MuiRadio"
	}), h = r({
		props: {},
		name: "SvRadio"
	}), g = r({
		props: o,
		name: "SvRadio"
	}), { className: _, sx: v, slotProps: y, icon: b, checkedIcon: x, size: S = "small", color: C = "primary", disableRipple: w = !0, ...T } = r({
		props: g,
		name: "MuiRadio"
	}), E = a((t) => {
		let n = (t.vars ?? t).palette, r = n[C], i = r && typeof r == "object" && "main" in r ? r.main : n.text.secondary;
		return {
			padding: 0,
			minWidth: 16,
			minHeight: 16,
			"--SvRadio-size": "16px",
			"--SvRadio-accent": e(t).accent,
			"--SvRadio-stroke": e(t).stroke,
			"--SvRadio-foreground": "#fff",
			"--SvRadio-fill": C === "primary" ? "var(--SvRadio-accent)" : i,
			color: "var(--SvRadio-stroke)",
			[`&.${d.disabled}`]: { color: "var(--SvRadio-stroke)" },
			[`&.${d.checked}`]: { color: "var(--SvRadio-fill)" },
			[`&.${c.focusVisible}`]: {
				outline: `2px solid ${e(t).focus}`,
				outlineOffset: 2,
				"@media (forced-colors: active)": { outlineColor: "Highlight" }
			}
		};
	}, m.sx, h.sx, o.sx);
	return /* @__PURE__ */ s(u, {
		...T,
		ref: p,
		size: S,
		color: C,
		disableRipple: w,
		className: i("SvRadio-root", _),
		sx: E,
		icon: b ?? /* @__PURE__ */ s(n, {
			component: "span",
			"aria-hidden": "true",
			className: "SvRadio-icon",
			sx: a(f, {
				border: "2px solid currentColor",
				"@media (forced-colors: active)": {
					borderColor: "CanvasText",
					[`.${d.root}.${d.disabled} &`]: { borderColor: "GrayText" }
				}
			})
		}),
		checkedIcon: x ?? /* @__PURE__ */ s(n, {
			component: "span",
			"aria-hidden": "true",
			className: "SvRadio-icon",
			sx: a(f, {
				backgroundColor: "currentColor",
				"@media (forced-colors: active)": {
					backgroundColor: "Highlight",
					[`.${d.root}.${d.disabled} &`]: { backgroundColor: "GrayText" }
				}
			}),
			children: /* @__PURE__ */ s(t, { sx: {
				fontSize: "var(--SvRadio-size)",
				color: "var(--SvRadio-foreground)",
				"@media (forced-colors: active)": {
					color: "HighlightText",
					[`.${d.root}.${d.disabled} &`]: { color: "Canvas" }
				}
			} })
		}),
		slotProps: {
			...y,
			root: l(y?.root, { sx: E })
		}
	});
});
export { p as SvRadio };

//# sourceMappingURL=sv-radio.js.map