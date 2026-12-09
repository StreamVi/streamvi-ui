import { svPalette as e } from "../../theme/palette.js";
import { svTokens as t } from "../../theme/tokens.js";
import { svTypography as n } from "../../theme/typography.js";
import { listItemIconClasses as r } from "@mui/material/ListItemIcon";
import { listItemTextClasses as i } from "@mui/material/ListItemText";
import { menuItemClasses as a } from "@mui/material/MenuItem";
import { avatarClasses as o } from "@mui/material/Avatar";
import { dividerClasses as s } from "@mui/material/Divider";
import { svgIconClasses as c } from "@mui/material/SvgIcon";
// src/components/sv-menu/sv-menu.styles.ts
function l(n) {
	let r = e(n);
	return {
		"--SvMenu-surface": r.figma?.alphaBackblur ?? r.background.paper,
		"--SvMenu-hover": r.figma?.alphaBackblurHover ?? r.action.hover,
		"--SvMenu-stroke": r.divider,
		"--SvMenu-secondary": r.text.secondary,
		"--SvMenu-icon": r.figma?.iconPrimary ?? r.action.active,
		"--SvMenu-danger": r.error.main,
		"--SvMenu-focus": t(n).focus
	};
}
var u = {
	width: "max-content",
	borderRadius: "8px",
	border: "1px solid var(--SvMenu-stroke)",
	color: "text.primary",
	backgroundColor: "var(--SvMenu-surface)",
	backgroundImage: "none",
	backdropFilter: "blur(24px)",
	boxShadow: "0 8px 24px #2f2b431a"
}, d = {
	padding: 0,
	[`& .${s.root}`]: {
		margin: 0,
		borderColor: "var(--SvMenu-stroke)",
		borderBottomWidth: "0.5px"
	}
}, f = (e) => ({
	minHeight: "44px",
	padding: "10px 16px",
	gap: "8px",
	...n(e, "svBody1"),
	overflow: "hidden",
	[`&.${a.selected}`]: { backgroundColor: "transparent" },
	[`&:hover, &.${a.selected}:hover`]: {
		backgroundColor: "var(--SvMenu-hover)",
		"@media (hover: none)": { backgroundColor: "transparent" }
	},
	[`&.${a.focusVisible}`]: {
		backgroundColor: "var(--SvMenu-hover)",
		outline: "2px solid var(--SvMenu-focus)",
		outlineOffset: "-2px"
	},
	[`&.${a.dense}`]: {
		minHeight: "32px",
		paddingBlock: "4px"
	},
	[`&:not(.${a.gutters})`]: { paddingInline: 0 },
	[`&:has(.${i.multiline})`]: { paddingBlock: "8px" },
	"&.SvMenu-choice": {
		minHeight: "44px",
		paddingBlock: "8px"
	},
	"&.SvMenu-avatarItem": {
		minHeight: "44px",
		paddingBlock: "4px"
	},
	"& .SvMenu-leadingIcon, & .SvMenu-leadingIcon img": {
		width: "16px",
		height: "16px"
	},
	"& .SvMenu-leadingIcon": { color: "var(--SvMenu-icon)" },
	[`& .${r.root}`]: {
		minWidth: 0,
		flexShrink: 0,
		color: "var(--SvMenu-secondary)"
	},
	[`& .${c.root}`]: {
		width: "16px",
		height: "16px",
		fontSize: "16px"
	},
	[`& .${o.root}`]: {
		width: "28px",
		height: "28px",
		...n(e, "svBody1")
	},
	[`& .${i.root}`]: {
		minWidth: 0,
		margin: 0
	},
	[`& .${i.primary}`]: {
		font: "inherit",
		letterSpacing: "inherit",
		overflow: "hidden",
		textOverflow: "ellipsis"
	},
	[`& .${i.multiline} .${i.primary}`]: { height: "20px" },
	[`& .${i.secondary}`]: {
		...n(e, "svBody2"),
		color: "var(--SvMenu-secondary)",
		display: "flex",
		alignItems: "center",
		gap: "4px"
	}
}), p = (e) => ({
	flexShrink: 0,
	padding: "8px 16px",
	minHeight: "40px",
	...n(e, "svBody1Medium"),
	color: "inherit",
	backgroundColor: "transparent",
	borderBottom: "0.5px solid var(--SvMenu-stroke)"
}), m = {
	margin: 0,
	padding: 0,
	listStyle: "none"
}, h = {
	position: "relative",
	width: "28px",
	height: "28px",
	flexShrink: 0,
	display: "inline-flex"
};
function g(t) {
	let r = e(t);
	return {
		position: "absolute",
		top: "16px",
		left: "50%",
		transform: "translateX(-50%)",
		height: "16px",
		paddingInline: "2px",
		borderRadius: "4px",
		backgroundColor: r.primary.main,
		color: r.figma?.white ?? r.common.white,
		...n(t, "svBody2Medium"),
		whiteSpace: "nowrap"
	};
}
export { h as menuAvatarStyles, m as menuGroupStyles, p as menuHeaderStyles, f as menuItemStyles, d as menuListStyles, g as menuLiveStyles, u as menuPaperStyles, l as menuRootStyles };

//# sourceMappingURL=sv-menu.styles.js.map