import { AiButtonIcon as e } from "../shared/ai-button-icon.js";
import { iconButtonStyles as t } from "./sv-icon-button.styles.js";
import { useDefaultProps as n } from "@mui/material/DefaultPropsProvider";
import r from "clsx";
import { mergeSx as i } from "merge-sx";
import { forwardRef as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import s from "@mui/material/IconButton";
// src/components/sv-icon-button/sv-icon-button.tsx
var c = a(function(a, c) {
	let l = n({
		props: {},
		name: "MuiIconButton"
	}), u = n({
		props: {},
		name: "SvIconButton"
	}), d = n({
		props: a,
		name: "SvIconButton"
	}), { appearance: f = "default", color: p = "default", size: m = "medium", loading: h = null, children: g, className: _, ...v } = n({
		props: d,
		name: "MuiIconButton"
	}), y = f !== "ai" && m === "small" ? "small" : "medium";
	return /* @__PURE__ */ o(s, {
		...v,
		ref: c,
		color: p,
		size: y,
		loading: h,
		"aria-busy": h ? !0 : v["aria-busy"],
		className: r("SvIconButton-root", `SvIconButton-appearance-${f}`, _),
		sx: i((e) => t(e, {
			appearance: f,
			color: p,
			size: y,
			loading: h
		}), l.sx, u.sx, a.sx),
		children: /* @__PURE__ */ o("span", {
			className: "SvIconButton-icon",
			children: g === void 0 && f === "ai" ? /* @__PURE__ */ o(e, { circular: !0 }) : g
		})
	});
});
export { c as SvIconButton };

//# sourceMappingURL=sv-icon-button.js.map