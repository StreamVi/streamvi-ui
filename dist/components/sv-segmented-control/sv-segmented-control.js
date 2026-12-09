import { segmentStyles as e, segmentedControlStyles as t } from "./sv-segmented-control.styles.js";
import n from "@mui/material/Box";
import { useDefaultProps as r } from "@mui/material/DefaultPropsProvider";
import i from "clsx";
import { mergeSx as a } from "merge-sx";
import { createElement as o, forwardRef as s } from "react";
import { jsx as c } from "react/jsx-runtime";
import l from "@mui/material/ButtonBase";
import { useControlled as u } from "@mui/material/utils";
import { useTheme as d } from "@mui/material/styles";
// src/components/sv-segmented-control/sv-segmented-control.tsx
var f = s(function(s, f) {
	let { options: p, value: m, defaultValue: h, onChange: g, disabled: _ = !1, fullWidth: v = !1, className: y, sx: b, onKeyDown: x, ...S } = r({
		props: s,
		name: "SvSegmentedControl"
	}), [C, w] = u({
		controlled: m,
		default: h ?? p.find((e) => !e.disabled)?.value,
		name: "SvSegmentedControl"
	}), T = d(), E = p.filter((e) => !_ && !e.disabled), D = E.some((e) => e.value === C) ? C : E[0]?.value, O = (e, t) => {
		C !== t && (w(t), g?.(e, t));
	};
	return /* @__PURE__ */ c(n, {
		...S,
		ref: f,
		role: "radiogroup",
		"aria-orientation": "horizontal",
		"aria-disabled": _ || void 0,
		className: i("SvSegmentedControl-root", y),
		sx: a(t(v), b),
		onKeyDown: (e) => {
			if (x?.(e), e.defaultPrevented || ![
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(e.key)) return;
			let t = [...e.currentTarget.querySelectorAll("[data-sv-segment]:not(:disabled)")], n = t.indexOf(e.target);
			if (n < 0 || !t.length) return;
			e.preventDefault();
			let r = (e.key === "ArrowRight" ? 1 : -1) * (T.direction === "rtl" ? -1 : 1), i = e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : (n + r + t.length) % t.length;
			t[i]?.focus();
			let a = E[i];
			a && O(e, a.value);
		},
		children: p.map((t) => {
			let n = t.slotProps?.button;
			return /* @__PURE__ */ o(l, {
				...n,
				key: `${typeof t.value}:${t.value}`,
				type: n?.type ?? "button",
				"data-sv-segment": !0,
				role: "radio",
				"aria-checked": C === t.value,
				disabled: _ || t.disabled,
				tabIndex: t.value === D ? 0 : -1,
				component: "button",
				disableRipple: !0,
				className: i("SvSegmentedControl-segment", n?.className),
				sx: a(e(C === t.value), n?.sx),
				onClick: (e) => {
					n?.onClick?.(e), e.defaultPrevented || O(e, t.value);
				}
			}, t.label);
		})
	});
});
export { f as SvSegmentedControl };

//# sourceMappingURL=sv-segmented-control.js.map