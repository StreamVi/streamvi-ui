import e from "@mui/utils/deepmerge";
// src/theme/typography.ts
var t = {
	svHeader1: {
		fontSize: "20px",
		lineHeight: "32px",
		fontWeight: 500,
		letterSpacing: "-0.017em"
	},
	svHeader2: {
		fontSize: "18px",
		lineHeight: "24px",
		fontWeight: 500,
		letterSpacing: "-0.014em"
	},
	svHeader3: {
		fontSize: "15px",
		lineHeight: "24px",
		fontWeight: 400,
		letterSpacing: "-0.009em"
	},
	svHeader3Medium: {
		fontSize: "15px",
		lineHeight: "24px",
		fontWeight: 500,
		letterSpacing: "-0.009em"
	},
	svBody1: {
		fontSize: "13px",
		lineHeight: "24px",
		fontWeight: 400,
		letterSpacing: "-0.0025em"
	},
	svBody1Medium: {
		fontSize: "13px",
		lineHeight: "24px",
		fontWeight: 500,
		letterSpacing: "-0.0025em"
	},
	svBody2: {
		fontSize: "12px",
		lineHeight: "16px",
		fontWeight: 400,
		letterSpacing: "0em"
	},
	svBody2Medium: {
		fontSize: "12px",
		lineHeight: "16px",
		fontWeight: 500,
		letterSpacing: "0em"
	},
	svButtonText: {
		fontSize: "13px",
		lineHeight: "16px",
		fontWeight: 500,
		letterSpacing: "0em"
	}
};
function n(e, n) {
	return {
		...t[n],
		fontFamily: e.typography.fontFamily,
		...e.typography[n]
	};
}
function r(n, r) {
	let i = typeof n == "function" ? n(r) : n, a = i?.fontFamily ?? "Inter, sans-serif", o = Object.fromEntries(Object.entries(t).map(([e, t]) => [e, {
		...t,
		fontFamily: a,
		...i?.allVariants
	}]));
	return e({
		fontFamily: a,
		button: {
			textTransform: "none",
			fontWeight: 500
		},
		...o
	}, i ?? {});
}
export { r as createSvTypographyOptions, n as svTypography, t as svTypographyVariants };

//# sourceMappingURL=typography.js.map