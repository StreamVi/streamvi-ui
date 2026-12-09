import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
import { buttonBaseClasses as n } from "@mui/material/ButtonBase";
// src/components/sv-segmented-control/sv-segmented-control.styles.ts
function r(t) {
	return {
		display: "inline-grid",
		gridAutoFlow: "column",
		gridAutoColumns: "1fr",
		gap: "8px",
		p: "6px",
		borderRadius: "8px",
		backgroundColor: (t) => e(t).figma?.alphaBack ?? (t.vars ?? t).palette.action.hover,
		width: t ? "100%" : "fit-content",
		maxWidth: "100%",
		overflowX: "auto",
		alignItems: "center"
	};
}
function i(r) {
	return (i) => {
		let a = e(i);
		return {
			height: "24px",
			minHeight: "24px",
			minWidth: 0,
			p: "0 8px",
			borderRadius: "4px",
			fontFamily: i.typography.fontFamily,
			textTransform: "none",
			...t(i, "svBody1Medium"),
			whiteSpace: "nowrap",
			backgroundColor: r ? a.primary.main : "transparent",
			color: r ? a.figma?.white ?? a.common.white : a.text.primary,
			[`&.${n.focusVisible}`]: {
				outline: "2px solid",
				outlineColor: a.primary.main,
				outlineOffset: "2px"
			},
			"&.Mui-disabled": { opacity: .5 }
		};
	};
}
export { i as segmentStyles, r as segmentedControlStyles };

//# sourceMappingURL=sv-segmented-control.styles.js.map