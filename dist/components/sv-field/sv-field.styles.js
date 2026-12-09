import { svTokens as e } from "../../theme/tokens.js";
import { svTypography as t } from "../../theme/typography.js";
import { formHelperTextClasses as n } from "@mui/material/FormHelperText";
import { inputLabelClasses as r } from "@mui/material/InputLabel";
import { outlinedInputClasses as i } from "@mui/material/OutlinedInput";
import { inputAdornmentClasses as a } from "@mui/material/InputAdornment";
// src/components/sv-field/sv-field.styles.ts
var o = {
	gap: "4px",
	minWidth: 0,
	maxWidth: "100%",
	fontFamily: "fontFamily"
};
function s(e) {
	return {
		position: "static",
		transform: "none",
		transition: "none",
		maxWidth: "100%",
		...t(e, "svBody2Medium"),
		whiteSpace: "normal",
		overflowWrap: "anywhere",
		color: `var(--SvField-secondary, ${(e.vars ?? e).palette.text.secondary})`,
		[`&.${r.focused}, &.${r.error}, &.${r.disabled}`]: { color: `var(--SvField-secondary, ${(e.vars ?? e).palette.text.secondary})` }
	};
}
function c(e) {
	return {
		margin: 0,
		...t(e, "svBody2"),
		overflowWrap: "anywhere",
		color: `var(--SvField-secondary, ${(e.vars ?? e).palette.text.secondary})`,
		[`&.${n.error}`]: { color: `var(--SvField-error, ${(e.vars ?? e).palette.error.main})` },
		[`&.${n.disabled}`]: { color: `var(--SvField-secondary, ${(e.vars ?? e).palette.text.secondary})` }
	};
}
function l(n) {
	let r = (n.vars ?? n).palette, o = `var(--SvField-secondary, ${r.text.secondary})`, s = `& .${i.notchedOutline}`;
	return {
		borderRadius: "8px",
		minHeight: "36px",
		padding: "4px 6px 4px 8px",
		gap: "8px",
		...t(n, "svBody1"),
		color: "text.primary",
		backgroundColor: "transparent",
		[s]: {
			top: 0,
			borderWidth: "1px",
			borderColor: `var(--SvField-stroke, ${e(n).stroke})`,
			"& legend": { display: "none" }
		},
		[`&:hover:not(.${i.disabled}):not(.${i.error}) .${i.notchedOutline}, &.${i.focused}:not(.${i.disabled}):not(.${i.error}) .${i.notchedOutline}`]: {
			borderWidth: "1px",
			borderColor: r.primary.main
		},
		[`&.${i.error} .${i.notchedOutline}`]: {
			borderWidth: "1px",
			borderColor: `var(--SvField-error, ${r.error.main})`
		},
		[`&.${i.disabled} .${i.notchedOutline}`]: { borderColor: `var(--SvField-stroke, ${e(n).stroke})` },
		[`& .${i.input}`]: {
			minWidth: 0,
			padding: "2px 0",
			height: "24px",
			lineHeight: "inherit",
			"&::placeholder": {
				color: o,
				opacity: 1
			},
			[`&.${i.disabled}`]: {
				WebkitTextFillColor: o,
				color: o,
				opacity: 1
			}
		},
		[`&.${i.multiline}`]: { alignItems: "flex-start" },
		[`&.${i.multiline} .${i.input}`]: { height: "auto" },
		[`& .${a.root}`]: {
			margin: 0,
			gap: "4px",
			maxHeight: "none",
			flexShrink: 0,
			color: o
		}
	};
}
export { c as fieldHelperStyles, l as fieldInputStyles, s as fieldLabelStyles, o as fieldRootStyles };

//# sourceMappingURL=sv-field.styles.js.map