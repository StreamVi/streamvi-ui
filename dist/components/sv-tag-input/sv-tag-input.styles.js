import { svTokens as e } from "../../theme/tokens.js";
import { svTypography as t } from "../../theme/typography.js";
import { buttonBaseClasses as n } from "@mui/material/ButtonBase";
import { chipClasses as r } from "@mui/material/Chip";
import { outlinedInputClasses as i } from "@mui/material/OutlinedInput";
import { autocompleteClasses as a } from "@mui/material/Autocomplete";
// src/components/sv-tag-input/sv-tag-input.styles.ts
var o = (e) => ({
	minWidth: 0,
	maxWidth: "100%",
	[`& .${a.tag}`]: {
		margin: 0,
		marginInlineEnd: "4px",
		maxWidth: "100%",
		[`&:not(:has(~ .${a.tag}))`]: { marginInlineEnd: 0 }
	},
	[`& .${a.inputRoot}`]: {
		gap: "4px 0",
		flexWrap: "wrap",
		padding: "4px 6px 4px 4px",
		[`& .${a.input}`]: {
			padding: 0,
			paddingInlineStart: "4px",
			height: "24px",
			minWidth: "min(160px, 100%)",
			flexBasis: "160px",
			maxWidth: "100%",
			...t(e, "svBody1")
		}
	},
	[`&.${a.hasClearIcon} .${i.root}`]: { paddingRight: "6px" },
	[`&.${a.hasPopupIcon} .${i.root}`]: { paddingRight: "34px" },
	[`& .${a.endAdornment}`]: { right: "6px" }
});
function s(t) {
	return {
		backgroundColor: `var(--SvTagInput-surface, ${e(t).surface})`,
		[`& .${r.deleteIcon}`]: { color: `var(--SvTagInput-secondary, ${(t.vars ?? t).palette.text.secondary})` }
	};
}
function c(r) {
	return {
		padding: 0,
		margin: 0,
		borderRadius: "2px",
		...t(r, "svBody2Medium"),
		visibility: "visible",
		color: `var(--SvTagInput-error, ${(r.vars ?? r).palette.error.main})`,
		"&:hover": {
			backgroundColor: "transparent",
			textDecoration: "underline"
		},
		[`&.${n.focusVisible}`]: {
			outline: `2px solid ${e(r).focus}`,
			outlineOffset: "2px"
		}
	};
}
export { s as tagChipStyles, c as tagClearStyles, o as tagRootStyles };

//# sourceMappingURL=sv-tag-input.styles.js.map