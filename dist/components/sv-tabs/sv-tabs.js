import e from "../shared/icons/keyboard-arrow-left.js";
import t from "../shared/icons/keyboard-arrow-right.js";
import { tabsStyles as n } from "./sv-tabs.styles.js";
import { useDefaultProps as r } from "@mui/material/DefaultPropsProvider";
import i from "clsx";
import { mergeSx as a } from "merge-sx";
import { createElement as o, forwardRef as s, useId as c } from "react";
import { jsx as l } from "react/jsx-runtime";
import { useControlled as u } from "@mui/material/utils";
import d from "@mui/material/Tab";
import f from "@mui/material/Tabs";
// src/components/sv-tabs/sv-tabs.tsx
var p = s(function(s, p) {
	let m = r({
		props: s,
		name: "SvTabs"
	}), { options: h, value: g, defaultValue: _, onChange: v, disabled: y = !1, variant: b = "scrollable", className: x, sx: S, slots: C, ...w } = r({
		props: m,
		name: "MuiTabs"
	}), [T, E] = u({
		controlled: g,
		default: _ ?? h.find((e) => !e.disabled)?.value ?? !1,
		name: "SvTabs"
	}), D = c();
	return /* @__PURE__ */ l(f, {
		...w,
		slots: {
			startScrollButtonIcon: e,
			endScrollButtonIcon: t,
			...C
		},
		ref: p,
		orientation: "horizontal",
		variant: b,
		textColor: "inherit",
		value: T,
		onChange: (e, t) => {
			E(t), v?.(e, t);
		},
		className: i("SvTabs-root", x),
		sx: a(n(b === "fullWidth"), S),
		children: h.map((e, t) => /* @__PURE__ */ o(d, {
			...e.slotProps?.tab,
			key: `${typeof e.value}:${e.value}`,
			value: e.value,
			label: e.label,
			id: e.id ?? `${D}-tab-${t}`,
			"aria-controls": e.panelId,
			disabled: y || e.disabled,
			className: i("SvTabs-tab", e.slotProps?.tab?.className),
			sx: e.slotProps?.tab?.sx
		}))
	});
});
export { p as SvTabs };

//# sourceMappingURL=sv-tabs.js.map