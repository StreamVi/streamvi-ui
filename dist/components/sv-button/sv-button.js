import { AiButtonIcon as e } from "../shared/ai-button-icon.js";
import { buttonStyles as t } from "./sv-button.styles.js";
import n from "@mui/material/Box";
import r from "@mui/material/Button";
import { ButtonGroupContext as i } from "@mui/material/ButtonGroup";
import { useDefaultProps as a } from "@mui/material/DefaultPropsProvider";
import o from "clsx";
import { mergeSx as s } from "merge-sx";
import { forwardRef as c, useContext as l, useId as u } from "react";
import { jsx as d } from "react/jsx-runtime";
// src/components/sv-button/sv-button.tsx
var f = c(function(c, f) {
	let p = l(i), m = a({
		props: {},
		name: "MuiButton"
	}), h = a({
		props: {},
		name: "SvButton"
	}), g = { ...c };
	for (let e of [
		"color",
		"disabled",
		"disableElevation",
		"disableFocusRipple",
		"disableRipple",
		"fullWidth",
		"size",
		"variant"
	]) g[e] === void 0 && p[e] !== void 0 && Object.assign(g, { [e]: p[e] });
	let _ = a({
		props: g,
		name: "SvButton"
	}), v = a({
		props: _,
		name: "MuiButton"
	}), { appearance: y = "default", variant: b, color: x = y === "success" ? "success" : "primary", size: S, disableElevation: C = !0, loading: w = null, loadingIndicator: T, loadingPosition: E, children: D, className: O, id: k, ...A } = v, j = y === "ai" ? "contained" : b === "text" ? "text" : "contained", M = y === "ai" || S === "small" ? "small" : "medium", N = u(), P = k ?? N, F = v.color !== void 0, I = T !== void 0 || E !== void 0 ? "mui" : "stripes", L = {
		...v,
		appearance: y,
		variant: j,
		color: x,
		size: M,
		hasColor: F,
		loadingMode: I,
		loading: w,
		loadingPosition: E ?? "center"
	}, R = T;
	return I === "stripes" && (R = /* @__PURE__ */ d(n, {
		component: "span",
		role: "progressbar",
		"aria-labelledby": P
	})), /* @__PURE__ */ d(r, {
		...A,
		id: P,
		ref: f,
		startIcon: A.startIcon === void 0 && y === "ai" ? /* @__PURE__ */ d(e, {}) : A.startIcon,
		className: o("SvButton-root", `SvButton-appearance-${y}`, O),
		variant: j,
		color: x,
		size: M,
		disableElevation: C,
		loading: w,
		loadingIndicator: R,
		loadingPosition: E,
		"aria-busy": w ? !0 : A["aria-busy"],
		sx: s((e) => t(e, L), m.sx, h.sx, c.sx),
		children: /* @__PURE__ */ d("span", {
			className: "SvButton-label",
			children: D
		})
	});
});
export { f as SvButton };

//# sourceMappingURL=sv-button.js.map