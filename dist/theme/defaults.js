import { getSvPalette as e, svColors as t } from "./palette.js";
import n from "@mui/utils/deepmerge";
// src/theme/defaults.ts
function r(n) {
	let r = t[n];
	return {
		palette: e(n),
		sv: {
			accent: r.accent,
			accentHover: r.accentHover,
			surface: r.alphaBack,
			surfaceHover: r.alphaBackHover,
			stroke: r.stroke,
			green: r.green,
			greenHover: r.greenHover,
			focus: r.accent
		}
	};
}
function i(e, t) {
	let r = n(e, t);
	for (let e of [
		"primary",
		"secondary",
		"error",
		"warning",
		"success",
		"purple",
		"green",
		"orange",
		"field"
	]) {
		let n = t.palette?.[e], i = r.palette?.[e];
		n && "main" in n && i && "main" in i && (n.light === void 0 && delete i.light, n.dark === void 0 && delete i.dark);
	}
	return r.palette?.figma && (t.palette?.background?.paper !== void 0 && t.palette.figma?.alphaBackblur === void 0 && (r.palette.figma = {
		...r.palette.figma,
		alphaBackblur: t.palette.background.paper
	}), t.palette?.action?.hover !== void 0 && t.palette.figma?.alphaBackblurHover === void 0 && (r.palette.figma = {
		...r.palette.figma,
		alphaBackblurHover: t.palette.action.hover
	})), r;
}
function a(e, t) {
	let n = i(e, t);
	if (!t.cssVariables && !t.colorSchemes) return n;
	let a = {
		[t.defaultColorScheme ?? t.palette?.mode ?? "light"]: !0,
		...t.colorSchemes
	};
	for (let e of ["light", "dark"]) {
		let n = a[e];
		n && (a[e] = i(r(e), {
			...n === !0 ? {} : n,
			...t.sv ? { sv: t.sv } : {}
		}));
	}
	return n.colorSchemes = a, t.palette || delete n.palette, n;
}
export { a as mergeSvThemeOptions, r as svColorDefaults };

//# sourceMappingURL=defaults.js.map