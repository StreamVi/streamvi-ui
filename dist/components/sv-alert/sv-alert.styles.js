import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
import { buttonClasses as n } from "@mui/material/Button";
import { alertClasses as r } from "@mui/material/Alert";
// src/components/sv-alert/sv-alert.styles.ts
function i(i) {
	return (a) => {
		let o = e(a), s = i === "warning" ? o.warning.main : i === "error" ? o.error.main : o.primary.main;
		return {
			p: "12px",
			borderRadius: "8px",
			border: 0,
			boxSizing: "border-box",
			backgroundColor: i === "warning" ? o.figma?.alphaOrange ?? "rgba(255, 159, 45, 0.06)" : i === "error" ? o.figma?.alphaRed ?? "rgba(214, 73, 51, 0.17)" : o.action.hover,
			backgroundImage: "none",
			color: o.text.primary,
			boxShadow: i === "info" ? "none" : `inset 0 0 0 1px ${s}`,
			alignItems: "flex-start",
			...t(a, "svBody1"),
			minWidth: 0,
			[`& .${r.icon}`]: {
				p: "4px 0 0",
				mr: "6px",
				color: s,
				opacity: 1,
				fontSize: "16px",
				"& .MuiSvgIcon-root": { fontSize: "16px" }
			},
			[`& .${r.message}`]: {
				p: 0,
				flex: "1 1 auto",
				minWidth: 0,
				overflowWrap: "anywhere"
			},
			[`& .${r.action}`]: {
				p: 0,
				m: 0,
				ml: "4px",
				alignSelf: "center",
				color: s,
				flexShrink: 0,
				[`& .${n.root}.${n.text}`]: {
					p: 0,
					height: "24px",
					...t(a, "svBody1Medium"),
					minWidth: 0,
					color: s
				}
			}
		};
	};
}
export { i as alertStyles };

//# sourceMappingURL=sv-alert.styles.js.map