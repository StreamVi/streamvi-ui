import { fieldInputStyles as e } from "../sv-field/sv-field.styles.js";
import { selectClasses as t } from "@mui/material/Select";
// src/components/sv-select/sv-select.styles.ts
function n() {
	return (n) => ({
		...e(n),
		[`& .${t.select}`]: {
			minHeight: "24px",
			height: "24px",
			padding: "2px 36px 2px 0",
			lineHeight: "inherit",
			"&:focus": { backgroundColor: "transparent" }
		},
		[`& .${t.icon}`]: {
			width: "28px",
			height: "28px",
			right: "6px",
			top: "calc(50% - 14px)",
			color: (n.vars ?? n).palette.text.secondary
		}
	});
}
export { n as selectStyles };

//# sourceMappingURL=sv-select.styles.js.map