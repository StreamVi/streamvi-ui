import { mergeSvThemeOptions as e, svColorDefaults as t } from "./defaults.js";
import { svPalette as n } from "./palette.js";
import { svTokens as r } from "./tokens.js";
import { createSvTypographyOptions as i } from "./typography.js";
import { mergeSx as a } from "merge-sx";
import { createTheme as o } from "@mui/material/styles";
// src/theme/create-theme.ts
function s(e, t, n) {
	let r = Object.fromEntries(Object.entries(n).filter(([e, n]) => n !== t[e]));
	return {
		...t,
		...e.applyStyles("dark", r)
	};
}
function c(c = {}) {
	let l = c.defaultColorScheme ?? c.palette?.mode ?? "light", u = (e, t, n) => c.sv?.[t] === void 0 ? n : r(e)[t] ?? n, d = (e, t) => {
		let n = (e.vars ?? e).palette, r = c.colorSchemes?.[t], i = (() => {
			if (!c.cssVariables && !c.colorSchemes || t === l && c.palette) return c.palette?.success;
			if (r && r !== !0) return r.palette?.success;
		})();
		return {
			main: i ? n.success.main : u(e, "green", n.success.main),
			hover: i ? n.success.dark : u(e, "greenHover", n.success.dark)
		};
	}, f = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvButton-primary": u(e, "accent", t.primary.main),
			"--SvButton-primaryHover": u(e, "accentHover", t.primary.light),
			"--SvButton-primaryContrast": t.primary.contrastText,
			"--SvButton-error": t.error.main,
			"--SvButton-errorHover": t.error.dark,
			"--SvButton-errorContrast": t.error.contrastText,
			...s(e, {
				"--SvButton-success": d(e, "light").main,
				"--SvButton-successHover": d(e, "light").hover
			}, {
				"--SvButton-success": d(e, "dark").main,
				"--SvButton-successHover": d(e, "dark").hover
			}),
			"--SvButton-successContrast": t.success.contrastText,
			"--SvButton-surface": u(e, "surface", t.action.hover),
			"--SvButton-surfaceHover": u(e, "surfaceHover", t.action.selected),
			"--SvButton-muted": t.text.secondary
		};
	}, p = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvCheckbox-accent": u(e, "accent", t.primary.main),
			"--SvCheckbox-stroke": u(e, "stroke", t.divider),
			"--SvCheckbox-foreground": t.common.white
		};
	}, m = (e) => ({
		"--SvSwitch-neutral": (e.vars ?? e).palette.text.secondary,
		...s(e, { "--SvSwitch-green": d(e, "light").main }, { "--SvSwitch-green": d(e, "dark").main })
	}), h = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvSlider-accent": u(e, "accent", t.primary.main),
			"--SvSlider-default-stroke": u(e, "stroke", t.divider)
		};
	}, g = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvRadio-accent": u(e, "accent", t.primary.main),
			"--SvRadio-stroke": u(e, "stroke", t.divider),
			"--SvRadio-foreground": t.common.white
		};
	}, _ = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvField-accent": u(e, "accent", t.primary.main),
			"--SvField-stroke": u(e, "stroke", t.divider),
			"--SvField-secondary": t.text.secondary,
			"--SvField-error": t.error.main
		};
	}, v = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvChip-surface": u(e, "surface", t.action.hover),
			"--SvChip-surface-hover": u(e, "surfaceHover", t.action.selected),
			"--SvChip-icon-color": t.text.secondary
		};
	}, y = (e) => {
		let t = (e.vars ?? e).palette;
		return {
			"--SvTagInput-surface": u(e, "surface", t.action.hover),
			"--SvTagInput-secondary": t.text.secondary,
			"--SvTagInput-error": t.error.main
		};
	}, b = (e) => _(e), x = (e) => {
		let t = n(e);
		return {
			"--SvMenu-surface": t.figma?.alphaBackblur ?? t.background.paper,
			"--SvMenu-hover": t.figma?.alphaBackblurHover ?? t.action.hover,
			"--SvMenu-stroke": u(e, "stroke", t.divider),
			"--SvMenu-secondary": t.text.secondary,
			"--SvMenu-danger": t.error.main,
			"--SvMenu-focus": u(e, "focus", t.primary.main)
		};
	}, S = {
		...t(l),
		shape: { borderRadius: 8 },
		components: {
			SvChip: { defaultProps: { sx: v } },
			SvMenu: { defaultProps: { sx: x } },
			SvTagInput: { defaultProps: { sx: y } },
			SvSelect: { defaultProps: { sx: b } },
			SvField: { defaultProps: { sx: _ } },
			SvIconButton: { defaultProps: { sx: f } },
			SvCheckbox: { defaultProps: { sx: p } },
			SvRadio: { defaultProps: { sx: g } },
			SvSlider: { defaultProps: { sx: h } },
			SvSwitch: { defaultProps: { sx: m } },
			SvButton: { defaultProps: { sx: f } }
		}
	};
	return o(e(S, {
		...c,
		typography: (e) => i(c.typography, e),
		components: {
			...c.components,
			SvChip: { defaultProps: {
				...c.components?.SvChip?.defaultProps,
				sx: a(v, c.components?.SvChip?.defaultProps?.sx)
			} },
			SvMenu: { defaultProps: {
				...c.components?.SvMenu?.defaultProps,
				sx: a(x, c.components?.SvMenu?.defaultProps?.sx)
			} },
			SvTagInput: { defaultProps: {
				...c.components?.SvTagInput?.defaultProps,
				sx: a(y, c.components?.SvTagInput?.defaultProps?.sx)
			} },
			SvSelect: { defaultProps: {
				...c.components?.SvSelect?.defaultProps,
				sx: a(b, c.components?.SvSelect?.defaultProps?.sx)
			} },
			SvField: { defaultProps: {
				...c.components?.SvField?.defaultProps,
				sx: a(_, c.components?.SvField?.defaultProps?.sx)
			} },
			SvIconButton: { defaultProps: {
				...c.components?.SvIconButton?.defaultProps,
				sx: a(f, c.components?.SvIconButton?.defaultProps?.sx)
			} },
			SvButton: { defaultProps: {
				...c.components?.SvButton?.defaultProps,
				sx: a(S.components?.SvButton?.defaultProps?.sx, c.components?.SvButton?.defaultProps?.sx)
			} },
			SvSwitch: { defaultProps: {
				...c.components?.SvSwitch?.defaultProps,
				sx: a(m, c.components?.SvSwitch?.defaultProps?.sx)
			} },
			SvSlider: { defaultProps: {
				...c.components?.SvSlider?.defaultProps,
				sx: a(h, c.components?.SvSlider?.defaultProps?.sx)
			} },
			SvRadio: { defaultProps: {
				...c.components?.SvRadio?.defaultProps,
				sx: a(g, c.components?.SvRadio?.defaultProps?.sx)
			} },
			SvCheckbox: { defaultProps: {
				...c.components?.SvCheckbox?.defaultProps,
				sx: a(p, c.components?.SvCheckbox?.defaultProps?.sx)
			} }
		}
	}));
}
export { c as createSvTheme };

//# sourceMappingURL=create-theme.js.map