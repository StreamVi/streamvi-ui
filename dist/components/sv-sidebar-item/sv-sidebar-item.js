import { svTypography as e } from "../../theme/typography.js";
import { sidebarFocus as t, sidebarStyles as n } from "../shared/sidebar-styles.js";
import r from "@mui/material/Box";
import { useDefaultProps as i } from "@mui/material/DefaultPropsProvider";
import a from "clsx";
import { mergeSx as o } from "merge-sx";
import { forwardRef as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import u from "@mui/material/ButtonBase";
// src/components/sv-sidebar-item/sv-sidebar-item.tsx
var d = s(function(s, d) {
	let f = i({
		props: {},
		name: "SvSidebarItem"
	}), { icon: p, selected: m = !1, children: h, className: g, sx: _, ...v } = i({
		props: s,
		name: "SvSidebarItem"
	});
	return /* @__PURE__ */ l(u, {
		...v,
		ref: d,
		disableRipple: !0,
		"aria-current": m ? "page" : v["aria-current"],
		className: a("SvSidebarItem-root", m && "SvSidebarItem-selected", g),
		sx: o(n, (n) => ({
			width: "100%",
			minWidth: 0,
			height: "44px",
			padding: "10px 16px",
			gap: "12px",
			borderRadius: "8px",
			justifyContent: "flex-start",
			flexShrink: 0,
			...e(n, "svBody1Medium"),
			color: "text.primary",
			bgcolor: m ? "var(--SvSidebar-back)" : "transparent",
			"&:hover": { bgcolor: "var(--SvSidebar-hover)" },
			"&:hover .SvSidebarItem-icon": { color: "primary.main" },
			"&.Mui-disabled": { opacity: .38 },
			"& .SvSidebarItem-icon": {
				display: "flex",
				width: 24,
				height: 24,
				flexShrink: 0,
				color: m ? "primary.main" : "var(--SvSidebar-icon)",
				"& > svg": { fontSize: 24 }
			},
			...t
		}), f.sx, s.sx),
		children: [p != null && /* @__PURE__ */ c(r, {
			component: "span",
			className: "SvSidebarItem-icon",
			"aria-hidden": "true",
			children: p
		}), /* @__PURE__ */ c(r, {
			component: "span",
			sx: {
				minWidth: 0,
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap"
			},
			children: h
		})]
	});
});
export { d as SvSidebarItem };

//# sourceMappingURL=sv-sidebar-item.js.map