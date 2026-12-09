import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
import n from "clsx";
import { mergeSx as r } from "merge-sx";
import { forwardRef as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { mergeSlotProps as o } from "@mui/material/utils";
import { c as s } from "react/compiler-runtime";
import c from "@mui/material/Tooltip";
// src/components/sv-tooltip/sv-tooltip.tsx
var l = i(function(e, t) {
	let i = s(19), l, u, p, m;
	i[0] === e ? (l = i[1], u = i[2], p = i[3], m = i[4]) : ({className: l, sx: m, slotProps: p, ...u} = e, i[0] = e, i[1] = l, i[2] = u, i[3] = p, i[4] = m);
	let h = p?.tooltip, g;
	i[5] !== l || i[6] !== m || i[7] !== h ? (g = o(h, {
		className: n("SvTooltip-root", l),
		sx: r(d, m)
	}), i[5] = l, i[6] = m, i[7] = h, i[8] = g) : g = i[8];
	let _ = p?.arrow, v;
	i[9] === _ ? v = i[10] : (v = o(_, { sx: {
		color: f,
		"&::before": {
			border: "1px solid",
			borderColor: "divider"
		}
	} }), i[9] = _, i[10] = v);
	let y;
	i[11] !== p || i[12] !== g || i[13] !== v ? (y = {
		...p,
		tooltip: g,
		arrow: v
	}, i[11] = p, i[12] = g, i[13] = v, i[14] = y) : y = i[14];
	let b;
	return i[15] !== u || i[16] !== t || i[17] !== y ? (b = /* @__PURE__ */ a(c, {
		...u,
		ref: t,
		slotProps: y
	}), i[15] = u, i[16] = t, i[17] = y, i[18] = b) : b = i[18], b;
});
function u(t) {
	return e(t).figma?.alphaBackblur ?? (t.vars ?? t).palette.background.paper;
}
function d(e) {
	return {
		backgroundColor: u,
		color: "text.primary",
		border: "1px solid",
		borderColor: "divider",
		borderRadius: "8px",
		p: "4px 6px",
		maxWidth: 280,
		...t(e, "svBody2"),
		boxShadow: 2
	};
}
function f(t) {
	return e(t).figma?.alphaBackblur ?? (t.vars ?? t).palette.background.paper;
}
export { l as SvTooltip };

//# sourceMappingURL=sv-tooltip.js.map