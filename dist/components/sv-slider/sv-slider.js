import { svTokens as e } from "../../theme/tokens.js";
import { svTypography as t } from "../../theme/typography.js";
import { useDefaultProps as n } from "@mui/material/DefaultPropsProvider";
import r from "clsx";
import { mergeSx as i } from "merge-sx";
import { forwardRef as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import { mergeSlotProps as s } from "@mui/material/utils";
import c, { sliderClasses as l } from "@mui/material/Slider";
// src/components/sv-slider/sv-slider.tsx
function u(t) {
	return {
		width: "var(--SvSlider-thumb-size)",
		height: "var(--SvSlider-thumb-size)",
		"&::before": { boxShadow: "none" },
		"&:hover": {
			boxShadow: "0 0 0 7px color-mix(in srgb, currentColor 24%, transparent)",
			"@media (hover: none)": { boxShadow: "none" }
		},
		[`&.${l.focusVisible}`]: {
			boxShadow: "none",
			outline: `2px solid ${e(t).focus}`,
			outlineOffset: 3,
			"@media (forced-colors: active)": { outlineColor: "Highlight" }
		},
		[`&.${l.active}`]: { boxShadow: "0 0 0 14px color-mix(in srgb, currentColor 16%, transparent)" },
		[`&.${l.disabled}`]: { boxShadow: "none" }
	};
}
var d = {
	backgroundColor: "var(--SvSlider-rail)",
	opacity: 1,
	[`.${l.disabled} &`]: {
		backgroundColor: "currentColor",
		opacity: .38
	}
}, f = {
	backgroundColor: "var(--SvSlider-track)",
	boxSizing: "border-box",
	"@media (forced-colors: none)": { border: "none" }
}, p = a(function(a, p) {
	let m = n({
		props: {},
		name: "MuiSlider"
	}), h = n({
		props: {},
		name: "SvSlider"
	}), g = n({
		props: a,
		name: "SvSlider"
	}), { className: _, sx: v, slotProps: y, orientation: b, size: x, color: S = "primary", track: C = "normal", ...w } = n({
		props: g,
		name: "MuiSlider"
	}), T = (t) => ({
		"--SvSlider-accent": e(t).accent,
		"--SvSlider-stroke": `var(--SvSlider-default-stroke, ${e(t).stroke})`,
		"--SvSlider-thumb-size": "18px",
		"--SvSlider-rail": C === "inverted" ? "currentColor" : "var(--SvSlider-stroke)",
		"--SvSlider-track": C === "inverted" ? "var(--SvSlider-stroke)" : "currentColor",
		...S === "primary" && { color: "var(--SvSlider-accent)" },
		minWidth: 0,
		borderRadius: 0,
		height: "3px",
		[`&.${l.disabled}`]: { "--SvSlider-track": "currentColor" },
		"@media (prefers-reduced-motion: reduce)": { [`&, & .${l.thumb}, & .${l.track}, & .${l.valueLabel}, & *::before, & *::after`]: { transition: "none" } }
	}), E = (e) => s(a.slotProps?.[e], s(h.slotProps?.[e], m.slotProps?.[e] ?? {})), D = i(T, m.sx, h.sx, a.sx);
	return /* @__PURE__ */ o(c, {
		...w,
		ref: p,
		orientation: "horizontal",
		size: "medium",
		color: S,
		track: C,
		className: r("SvSlider-root", _),
		sx: D,
		slotProps: {
			root: s(E("root"), { sx: D }),
			thumb: s(E("thumb"), { sx: u }),
			rail: s(E("rail"), { sx: d }),
			track: s(E("track"), { sx: f }),
			input: E("input"),
			mark: E("mark"),
			markLabel: s(E("markLabel"), { sx: (e) => t(e, "svBody1") }),
			valueLabel: s(E("valueLabel"), { sx: (e) => t(e, "svBody1Medium") })
		}
	});
});
export { p as SvSlider };

//# sourceMappingURL=sv-slider.js.map