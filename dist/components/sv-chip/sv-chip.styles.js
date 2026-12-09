import { svTokens as e } from "../../theme/tokens.js";
import { svTypography as t } from "../../theme/typography.js";
import { chipClasses as n } from "@mui/material/Chip";
// src/components/sv-chip/sv-chip.styles.ts
function r(r, { color: i }) {
	let a = e(r), o = (r.vars ?? r).palette, s = i === "default", c = `var(--SvChip-surface, ${a.surface})`, l = `var(--SvChip-surface-hover, ${a.surfaceHover})`, u = s ? `var(--SvChip-icon-color, ${o.text.secondary})` : "inherit";
	return {
		height: "28px",
		borderRadius: "8px",
		padding: "2px 8px",
		gap: "6px",
		...t(r, "svBody1Medium"),
		...s && {
			color: o.text.primary,
			backgroundColor: c,
			[`&.${n.clickable}:hover, &.${n.deletable}:hover`]: {
				backgroundColor: l,
				"@media (hover: none)": { backgroundColor: c }
			}
		},
		[`&.${n.clickable}:active`]: { boxShadow: "none" },
		[`& .${n.icon}, & .${n.deleteIcon}, & .${n.avatar}`]: {
			margin: 0,
			width: "16px",
			height: "16px",
			fontSize: "16px",
			flexShrink: 0
		},
		[`& .${n.icon}, & .${n.deleteIcon}`]: { color: u },
		[`& .${n.deleteIcon}:hover`]: { color: "inherit" },
		[`&.${n.focusVisible}`]: {
			...s && { backgroundColor: l },
			outline: `2px solid ${a.focus}`,
			outlineOffset: "2px"
		},
		"@media (prefers-reduced-motion: reduce)": { transition: "none" },
		"@media (forced-colors: active)": {
			border: "1px solid ButtonText",
			[`&.${n.focusVisible}`]: { outlineColor: "Highlight" }
		}
	};
}
export { r as chipStyles };

//# sourceMappingURL=sv-chip.styles.js.map