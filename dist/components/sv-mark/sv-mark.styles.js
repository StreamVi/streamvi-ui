import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
import { chipClasses as n } from "@mui/material/Chip";
// src/components/sv-mark/sv-mark.styles.ts
function r(r, i) {
	let a = e(r), o = i ? a.primary.main : a.text.primary;
	return {
		position: "relative",
		height: "24px",
		minWidth: "38px",
		justifyContent: "flex-end",
		borderRadius: "8px",
		padding: "0 6px",
		gap: "4px",
		border: "0 solid",
		borderColor: a.divider,
		"&::after": {
			content: "\"\"",
			position: "absolute",
			inset: 0,
			border: "1px solid",
			borderColor: "inherit",
			borderRadius: "inherit",
			pointerEvents: "none"
		},
		color: o,
		backgroundColor: "transparent",
		...t(r, "svBody2Medium"),
		[`&.${n.clickable}:hover, &.${n.focusVisible}`]: {
			color: o,
			backgroundColor: "transparent"
		},
		[`&.${n.disabled}`]: {
			color: o,
			backgroundColor: "transparent"
		},
		[`& .${n.icon}.SvMark-media`]: {
			width: "16px",
			height: "16px",
			margin: 0,
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			flexShrink: 0
		},
		"& .SvMark-icon": { color: i ? a.primary.main : a.figma?.iconPrimary ?? a.action.active },
		"& .SvMark-icon > .MuiSvgIcon-root": {
			color: "inherit",
			width: "16px",
			height: "16px",
			fontSize: "16px"
		},
		"& .SvMark-platform": { color: a.figma?.iconPrimary ?? a.action.active },
		"& .SvMark-platform > img, & .SvMark-platform > svg": {
			width: "16px",
			height: "16px",
			objectFit: "contain"
		},
		[`& .${n.label}`]: {
			padding: 0,
			minWidth: 0,
			font: "inherit",
			letterSpacing: "inherit"
		}
	};
}
export { r as markStyles };

//# sourceMappingURL=sv-mark.styles.js.map