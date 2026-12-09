import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
import { buttonBaseClasses as n } from "@mui/material/ButtonBase";
import { tabClasses as r } from "@mui/material/Tab";
import { tabsClasses as i } from "@mui/material/Tabs";
// src/components/sv-tabs/sv-tabs.styles.ts
function a(a) {
	return (o) => ({
		width: a ? "100%" : "fit-content",
		maxWidth: "100%",
		minHeight: "56px",
		[`& .${i.list}`]: {
			display: "grid",
			gridAutoFlow: "column",
			gridAutoColumns: "1fr",
			width: a ? "100%" : "max-content"
		},
		[`& .${i.scrollButtons}`]: { color: (t) => e(t).figma?.iconPrimary ?? (t.vars ?? t).palette.action.active },
		[`& .${i.indicator}`]: {
			height: "2px",
			backgroundColor: "primary.main"
		},
		[`& .${r.root}`]: {
			minWidth: 0,
			minHeight: "56px",
			height: "56px",
			p: "16px",
			boxSizing: "border-box",
			...t(o, "svHeader3Medium"),
			textTransform: "none",
			whiteSpace: "nowrap",
			color: "text.secondary",
			opacity: 1,
			[`&.${r.selected}`]: { color: "text.primary" },
			[`&.${r.disabled}`]: {
				color: "text.disabled",
				opacity: .5
			},
			[`&.${n.focusVisible}`]: {
				outline: "2px solid",
				outlineColor: "primary.main",
				outlineOffset: "-3px"
			}
		}
	});
}
export { a as tabsStyles };

//# sourceMappingURL=sv-tabs.styles.js.map