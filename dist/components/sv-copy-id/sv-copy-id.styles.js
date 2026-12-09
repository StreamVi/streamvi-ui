import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
import { buttonClasses as n } from "@mui/material/Button";
// src/components/sv-copy-id/sv-copy-id.styles.ts
function r(r) {
	let i = e(r), a = i.figma?.alphaBackblur ?? i.background.paper;
	return {
		height: "16px",
		minHeight: "16px",
		maxWidth: "100%",
		padding: "0 4px",
		border: "0 solid",
		borderColor: i.divider,
		borderRadius: "4px",
		"&::after": {
			content: "\"\"",
			position: "absolute",
			inset: 0,
			border: "1px solid",
			borderColor: "inherit",
			borderRadius: "inherit",
			pointerEvents: "none"
		},
		background: a,
		color: i.text.primary,
		...t(r, "svBody2Medium"),
		"&:hover": {
			background: i.figma?.alphaBackblurHover ?? i.action.hover,
			color: i.text.primary
		},
		[`&.${n.disabled}`]: {
			background: a,
			color: i.text.primary,
			opacity: .5
		},
		"& .SvButton-label": {
			display: "block",
			minWidth: 0,
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		},
		[`& .${n.startIcon}`]: {
			marginInlineStart: 0,
			marginInlineEnd: "2px",
			color: i.figma?.iconPrimary ?? i.action.active,
			flexShrink: 0
		},
		[`& .${n.startIcon} > *:nth-of-type(1)`]: {
			fontSize: "12px",
			width: "12px",
			height: "12px"
		}
	};
}
export { r as copyIdStyles };

//# sourceMappingURL=sv-copy-id.styles.js.map