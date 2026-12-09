import { svPalette as e } from "../../theme/palette.js";
// src/components/shared/sidebar-styles.ts
function t(t) {
	let n = e(t);
	return {
		"--SvSidebar-back": n.figma?.alphaBack ?? n.action.hover,
		"--SvSidebar-hover": n.figma?.alphaBackHover ?? n.action.selected,
		"--SvSidebar-blurHover": n.figma?.alphaBackblurHover ?? n.action.hover,
		"--SvSidebar-icon": n.figma?.iconPrimary ?? n.action.active,
		"--SvSidebar-muted": n.figma?.iconSecondary ?? n.text.secondary,
		"--SvSidebar-focus": n.primary.main
	};
}
var n = { "&.Mui-focusVisible, &:focus-visible": {
	outline: "2px solid var(--SvSidebar-focus)",
	outlineOffset: "-2px"
} };
export { n as sidebarFocus, t as sidebarStyles };

//# sourceMappingURL=sidebar-styles.js.map