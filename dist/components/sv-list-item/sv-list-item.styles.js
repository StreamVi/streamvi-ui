import { svPalette as e } from "../../theme/palette.js";
import { svTokens as t } from "../../theme/tokens.js";
// src/components/sv-list-item/sv-list-item.styles.ts
function n(n, r, i) {
	let a = e(n), o = r === "error" ? a.figma?.alphaRed ?? `color-mix(in srgb, ${a.error.main} 17%, transparent)` : r === "warning" ? `color-mix(in srgb, ${a.warning.main} 17%, ${a.background.default})` : "transparent";
	return {
		"--SvListItem-icon": a.figma?.iconPrimary ?? a.action.active,
		position: "relative",
		display: "flex",
		flexDirection: "column",
		width: "100%",
		minWidth: 0,
		minHeight: 72,
		padding: 0,
		margin: 0,
		listStyle: "none",
		fontFamily: n.typography.fontFamily,
		color: a.text.primary,
		backgroundColor: o,
		"&:has(> .SvListItem-main:hover):not(.SvListItem-disabled)": {
			backgroundColor: r === "default" ? a.figma?.alphaAccentHover ?? a.action.hover : o,
			"@media (hover: none)": { backgroundColor: o }
		},
		"& > .SvListItem-main.Mui-focusVisible, & > .SvListItem-main:has(.Mui-focusVisible)": {
			outline: `2px solid ${t(n).focus}`,
			outlineOffset: "-2px"
		},
		...i && { "&::after": {
			content: "\"\"",
			position: "absolute",
			insetInline: 0,
			bottom: 0,
			height: "0.5px",
			backgroundColor: a.divider,
			pointerEvents: "none"
		} }
	};
}
function r(e, t) {
	return {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-start",
		gap: "12px",
		width: "100%",
		minWidth: 0,
		minHeight: e ? 68 : 72,
		boxSizing: "border-box",
		padding: e ? "16px 16px 12px" : "16px",
		borderRadius: 0,
		fontFamily: "inherit",
		textAlign: "start",
		color: "inherit",
		opacity: t ? .5 : 1,
		overflowWrap: "anywhere"
	};
}
export { r as listItemMainStyles, n as listItemStyles };

//# sourceMappingURL=sv-list-item.styles.js.map