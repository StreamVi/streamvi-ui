// src/theme/palette.ts
var e = {
	accent: "#A288E3",
	accentHover: "#B5A0E9",
	accentGradientEnd: "#6235D4",
	red: "#D64933",
	redHover: "#DE6D5C",
	orange: "#FF9F2D",
	orangeHover: "#FFB257",
	green: "#13B240",
	greenHover: "#1FBF4C",
	alphaGreen: "rgba(19, 178, 64, 0.6)",
	alphaRed: "rgba(214, 73, 51, 0.17)",
	alphaOrange: "rgba(255, 159, 45, 0.06)",
	white: "#FFFFFF",
	black: "#000000"
}, t = {
	dark: {
		...e,
		background: "#141414",
		surface: "#222222",
		backgroundHover: "#1F1F1F",
		textPrimary: "#FFFFFF",
		textSecondary: "#828282",
		iconPrimary: "#828282",
		iconSecondary: "#525252",
		stroke: "#333333",
		alphaBack: "rgba(247, 247, 247, 0.06)",
		alphaBackHover: "rgba(247, 247, 247, 0.1)",
		alphaBackblur: "rgba(34, 34, 34, 0.48)",
		alphaBackblurHover: "rgba(43, 43, 43, 0.64)",
		alphaAccentHover: "rgba(162, 136, 227, 0.1)"
	},
	light: {
		...e,
		background: "#F7F7F7",
		surface: "#FFFFFF",
		backgroundHover: "#ECECEC",
		textPrimary: "#1C1C1C",
		textSecondary: "#8E8E8E",
		iconPrimary: "#8E8E8E",
		iconSecondary: "#C2C2C2",
		stroke: "#CCCCCC",
		alphaBack: "rgba(20, 20, 20, 0.06)",
		alphaBackHover: "rgba(20, 20, 20, 0.1)",
		alphaBackblur: "rgba(247, 247, 247, 0.48)",
		alphaBackblurHover: "rgba(219, 219, 219, 0.64)",
		alphaAccentHover: "rgba(161, 135, 227, 0.3)"
	}
};
function n(e) {
	return (e.vars ?? e).palette;
}
function r(t, n) {
	return {
		main: t,
		light: n,
		dark: n,
		contrastText: e.white
	};
}
function i(e) {
	let n = t[e];
	return {
		mode: e,
		figma: { ...n },
		primary: r(n.accent, n.accentHover),
		purple: r(n.accent, n.accentHover),
		secondary: r(n.red, n.redHover),
		error: r(n.red, n.redHover),
		green: r(n.green, n.greenHover),
		success: r(n.green, n.greenHover),
		orange: r(n.orange, n.orangeHover),
		warning: r(n.orange, n.orangeHover),
		text: {
			primary: n.textPrimary,
			secondary: n.textSecondary,
			disabled: n.iconSecondary
		},
		background: {
			default: n.background,
			paper: n.surface
		},
		divider: n.stroke,
		action: {
			active: n.iconPrimary,
			hover: n.alphaBack,
			selected: n.alphaBackHover,
			focus: n.alphaAccentHover,
			disabled: n.iconSecondary,
			disabledBackground: n.alphaBackHover
		},
		grey: {
			50: n.surface,
			100: n.backgroundHover,
			200: n.stroke,
			300: n.alphaBackblur,
			400: n.iconSecondary,
			500: n.stroke,
			600: n.iconPrimary,
			700: e === "dark" ? n.backgroundHover : n.alphaBack,
			800: n.textSecondary,
			900: n.textPrimary,
			A100: n.alphaBack,
			A200: n.stroke,
			A400: n.iconPrimary,
			A700: n.textSecondary
		},
		field: r(n.alphaBack, n.alphaBackHover),
		broadcastEmptyBackground: `linear-gradient(${n.background}, ${n.alphaAccentHover})`
	};
}
export { i as getSvPalette, t as svColors, n as svPalette };

//# sourceMappingURL=palette.js.map