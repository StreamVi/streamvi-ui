import e from "../shared/icons/check.js";
import t from "../shared/icons/close.js";
import { chipStyles as n } from "./sv-chip.styles.js";
import { useDefaultProps as r } from "@mui/material/DefaultPropsProvider";
import i from "clsx";
import { mergeSx as a } from "merge-sx";
import { forwardRef as o } from "react";
import { jsx as s } from "react/jsx-runtime";
import { mergeSlotProps as c } from "@mui/material/utils";
import l from "@mui/material/Chip";
// src/components/sv-chip/sv-chip.tsx
var u = o(function(o, u) {
	let d = r({
		props: {},
		name: "MuiChip"
	}), f = r({
		props: {},
		name: "SvChip"
	}), p = r({
		props: o,
		name: "SvChip"
	}), { selected: m, icon: h, avatar: g, deleteIcon: _ = /* @__PURE__ */ s(t, {}), className: v, sx: y, slotProps: b, color: x = "default", size: S = "medium", variant: C, ...w } = r({
		props: p,
		name: "MuiChip"
	}), T = w.clickable !== !1 && !!w.onClick || w.clickable, E = a((e) => n(e, {
		color: x,
		size: S,
		variant: "filled"
	}), d.sx, f.sx, o.sx), D = (e) => c(o.slotProps?.[e], c(f.slotProps?.[e], d.slotProps?.[e] ?? {}));
	return /* @__PURE__ */ s(l, {
		"aria-pressed": T && m !== void 0 ? m : void 0,
		...w,
		ref: u,
		className: i("SvChip-root", m && "SvChip-selected", v),
		color: x,
		size: S,
		variant: "filled",
		avatar: g,
		icon: h ?? (m && !g ? /* @__PURE__ */ s(e, {}) : void 0),
		deleteIcon: _,
		sx: E,
		slotProps: {
			root: c(D("root"), { sx: E }),
			label: c(D("label"), { sx: {
				padding: 0,
				minWidth: 0,
				"&:empty": { display: "none" }
			} })
		}
	});
});
export { u as SvChip };

//# sourceMappingURL=sv-chip.js.map