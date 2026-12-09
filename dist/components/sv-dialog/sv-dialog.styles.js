import { svTypography as e } from "../../theme/typography.js";
// src/components/sv-dialog/sv-dialog.styles.ts
function t(t, n, r = !1) {
	return (i) => ({
		...!n && {
			width: `${t}px`,
			maxWidth: "calc(100% - 32px)",
			maxHeight: "calc(100% - 32px)",
			m: "16px",
			borderRadius: "8px"
		},
		display: "flex",
		flexDirection: "column",
		overflow: "hidden",
		backgroundColor: "background.paper",
		color: "text.primary",
		backgroundImage: "none",
		...e(i, "svBody1"),
		...!n && r && { [i.breakpoints.down("sm")]: {
			position: "absolute",
			top: "40px",
			bottom: 0,
			insetInline: 0,
			m: 0,
			width: "100%",
			maxWidth: "100%",
			height: "calc(100% - 40px)",
			maxHeight: "calc(100% - 40px)",
			borderRadius: "8px 8px 0 0"
		} }
	});
}
var n = {
	header: {
		display: "grid",
		gridTemplateColumns: "36px minmax(0, 1fr) 36px",
		alignItems: "center",
		gap: "8px",
		minHeight: "48px",
		flexShrink: 0,
		p: "6px",
		boxShadow: (e) => `inset 0 -0.5px ${(e.vars ?? e).palette.divider}`
	},
	content: {
		display: "flex",
		flexDirection: "column",
		gap: "12px",
		p: "16px",
		overflowY: "auto",
		minHeight: 0,
		flex: "1 1 auto"
	},
	footer: {
		display: "flex",
		flexDirection: "column",
		gap: "8px",
		p: "16px",
		flexShrink: 0,
		borderTop: "0.5px solid",
		borderColor: "divider"
	},
	note: (t) => ({
		display: "flex",
		alignItems: "flex-start",
		gap: "4px",
		p: "8px",
		borderRadius: "8px",
		backgroundColor: "action.hover",
		color: "text.secondary",
		...e(t, "svBody2"),
		"& > .MuiSvgIcon-root": {
			fontSize: "16px",
			flexShrink: 0
		}
	})
};
function r(e, t = !1) {
	return (n) => ({
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		gap: "8px",
		flex: "1 1 auto",
		minWidth: 0,
		"& > .SvButton-root": {
			flex: e === 360 ? "1 1 0" : "0 0 auto",
			width: "auto",
			minWidth: 0,
			overflowWrap: "anywhere",
			whiteSpace: "normal"
		},
		"& > .SvIconButton-root": { flex: "0 0 auto" },
		...t && { [n.breakpoints.down("sm")]: { "& > .SvButton-root": { flex: "1 1 0" } } }
	});
}
export { r as dialogActionsStyles, t as dialogPaperStyles, n as dialogSectionStyles };

//# sourceMappingURL=sv-dialog.styles.js.map