import { svPalette as e } from "../../theme/palette.js";
import { svTypography as t } from "../../theme/typography.js";
// src/components/sv-select/menu-paper.tsx
var n = {
	borderRadius: "8px",
	border: "1px solid",
	borderColor: "divider",
	color: "text.primary",
	backgroundImage: "none",
	backgroundColor: (t) => e(t).figma?.alphaBackblur ?? (t.vars ?? t).palette.background.paper,
	backdropFilter: "blur(24px)",
	boxShadow: "0 8px 24px #2f2b431a"
}, r = (e) => ({
	...t(e, "svBody1"),
	padding: "8px 16px"
});
export { r as menuItemSx, n as menuPaperSx };

//# sourceMappingURL=menu-paper.js.map