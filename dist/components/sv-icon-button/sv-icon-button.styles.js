import { svTokens as e } from "../../theme/tokens.js";
import { aiButtonReducedMotion as t, aiButtonStyles as n } from "../shared/ai-button-shared.js";
import { buttonColors as r, buttonFocus as i, buttonReducedMotion as a, buttonSize as o } from "../shared/button-shared.js";
import { buttonBaseClasses as s } from "@mui/material/ButtonBase";
import { iconButtonClasses as c } from "@mui/material/IconButton";
// src/components/sv-icon-button/sv-icon-button.styles.ts
function l(l, u) {
	let { appearance: d, color: f = "default", size: p, loading: m } = u, h = (l.vars ?? l).palette, g = e(l), _ = r(l, f), v = d === "webinar", y = v && f === "default", b = `${o(p)}px`, x = v ? "20px" : "16px", S = _.main;
	y ? S = "#fff" : f === "default" ? S = h.text.secondary : v && (S = _.contrast);
	let C = "transparent", w = `var(--SvButton-surfaceHover, ${g.surfaceHover})`;
	return y ? (C = "rgba(0,0,0,0.5)", w = "rgba(0,0,0,0.6)") : v && (C = f === "inherit" ? h.action.hover : _.main, w = f === "inherit" ? h.action.selected : _.hover), {
		width: b,
		height: b,
		padding: "6px",
		boxSizing: "border-box",
		borderRadius: "999px",
		border: y ? "1px solid currentColor" : 0,
		overflow: "hidden",
		flexShrink: 0,
		color: S,
		background: C,
		"&:hover": {
			background: w,
			color: S
		},
		[`&.${s.focusVisible}`]: i(l),
		[`&.${c.disabled}`]: {
			background: C,
			color: y && !m ? "var(--SvButton-muted, #828282)" : S,
			opacity: m || y ? 1 : .5
		},
		[`&.${c.loading}`]: { color: S },
		[`& .${c.loadingIndicator}`]: { color: "inherit" },
		"& .SvIconButton-icon": {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			visibility: m ? "hidden" : "inherit",
			"& > svg": {
				fontSize: x,
				width: x,
				height: x
			}
		},
		...d === "ai" ? n(l, {
			circular: !0,
			loading: !!m
		}) : {},
		"@media (prefers-reduced-motion: reduce)": {
			...a,
			...d === "ai" ? t : {}
		}
	};
}
export { l as iconButtonStyles };

//# sourceMappingURL=sv-icon-button.styles.js.map