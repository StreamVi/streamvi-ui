import { svTokens as e } from "../../theme/tokens.js";
import { useDefaultProps as t } from "@mui/material/DefaultPropsProvider";
import n from "clsx";
import { mergeSx as r } from "merge-sx";
import { forwardRef as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { buttonBaseClasses as o } from "@mui/material/ButtonBase";
import { mergeSlotProps as s } from "@mui/material/utils";
import c, { switchClasses as l } from "@mui/material/Switch";
// src/components/sv-switch/sv-switch.tsx
var u = `&:has(> .${l.switchBase}.${l.checked})`, d = `&:has(> .${l.switchBase}.${l.disabled})`;
function f(t) {
	return {
		padding: "var(--SvSwitch-base-padding)",
		color: "var(--SvSwitch-thumb-color)",
		transform: "translateX(var(--SvSwitch-offset))",
		"&:hover": {
			backgroundColor: `color-mix(in srgb, currentColor calc(${(t.vars ?? t).palette.action.hoverOpacity} * 100%), transparent)`,
			"@media (hover: none)": { backgroundColor: "transparent" }
		},
		[`&.${o.focusVisible}`]: {
			outline: `2px solid ${e(t).focus}`,
			outlineOffset: 2,
			"@media (forced-colors: active)": { outlineColor: "Highlight" }
		}
	};
}
var p = {
	width: "var(--SvSwitch-thumb-size)",
	height: "var(--SvSwitch-thumb-size)",
	boxShadow: "none",
	backgroundColor: "currentColor"
}, m = {
	borderRadius: "14px",
	backgroundColor: "var(--SvSwitch-track-color)",
	opacity: "var(--SvSwitch-track-opacity)"
}, h = i(function(i, o) {
	let h = t({
		props: {},
		name: "MuiSwitch"
	}), g = t({
		props: {},
		name: "SvSwitch"
	}), _ = t({
		props: i,
		name: "SvSwitch"
	}), { className: v, sx: y, slotProps: b, size: x, icon: S, checkedIcon: C, color: w = "primary", ...T } = t({
		props: _,
		name: "MuiSwitch"
	}), E = (t) => {
		let n = (t.vars ?? t).palette, r = n[w], i = w === "primary" ? `var(--SvSwitch-green, ${e(t).green})` : r && typeof r == "object" && "main" in r ? r.main : n.text.secondary;
		return {
			width: 36,
			height: 20,
			padding: "5px",
			"--SvSwitch-base-padding": "2px 0",
			[`& .${l.input}`]: {
				left: "calc(-1 * var(--SvSwitch-offset))",
				width: "36px",
				height: "20px",
				top: 0
			},
			overflow: "visible",
			"--SvSwitch-neutral": n.text.secondary,
			"--SvSwitch-selected": i,
			"--SvSwitch-thumb-size": "16px",
			"--SvSwitch-thumb-color": "var(--SvSwitch-neutral)",
			"--SvSwitch-track-color": "var(--SvSwitch-neutral)",
			"--SvSwitch-track-opacity": .32,
			"--SvSwitch-offset": "0px",
			[u]: {
				"--SvSwitch-offset": "16px",
				"--SvSwitch-thumb-color": "var(--SvSwitch-selected)",
				"--SvSwitch-track-color": "var(--SvSwitch-selected)",
				"--SvSwitch-track-opacity": .6
			},
			[d]: {
				opacity: .5,
				"--SvSwitch-thumb-color": "var(--SvSwitch-neutral)",
				"--SvSwitch-track-color": "var(--SvSwitch-neutral)",
				"--SvSwitch-track-opacity": .32
			},
			"@media (prefers-reduced-motion: reduce)": { "&& *, && *::before, && *::after": {
				transition: "none",
				animation: "none"
			} },
			"@media (forced-colors: active)": {
				forcedColorAdjust: "none",
				"--SvSwitch-neutral": "CanvasText",
				"--SvSwitch-selected": "Highlight",
				"--SvSwitch-track-opacity": 1,
				[u]: { "--SvSwitch-track-opacity": 1 },
				[d]: {
					opacity: 1,
					"--SvSwitch-neutral": "GrayText",
					"--SvSwitch-track-opacity": 1
				}
			}
		};
	}, D = (e) => s(i.slotProps?.[e], s(g.slotProps?.[e], h.slotProps?.[e] ?? {})), O = (e, t) => {
		let n = s(D(e), { sx: t });
		return ((e) => {
			let t = typeof n == "function" ? n(e) : n;
			return {
				...t,
				sx: (e) => ({ "&&&&": e.unstable_sx(t.sx ?? {}) })
			};
		});
	}, k = r(E, h.sx, g.sx, i.sx);
	return /* @__PURE__ */ a(c, {
		...T,
		size: "small",
		color: w,
		ref: o,
		className: n("SvSwitch-root", v),
		sx: k,
		slotProps: {
			root: s(D("root"), { sx: k }),
			switchBase: O("switchBase", f),
			thumb: O("thumb", p),
			track: O("track", m),
			input: D("input")
		}
	});
});
export { h as SvSwitch };

//# sourceMappingURL=sv-switch.js.map