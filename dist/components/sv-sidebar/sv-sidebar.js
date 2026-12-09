import { svTypography as e } from "../../theme/typography.js";
import { SvSidebarItem as t } from "../sv-sidebar-item/sv-sidebar-item.js";
import n from "@mui/material/Box";
import { useDefaultProps as r } from "@mui/material/DefaultPropsProvider";
import i from "clsx";
import { mergeSx as a } from "merge-sx";
import { forwardRef as o, useId as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/sv-sidebar/sv-sidebar.tsx
var u = o(function(o, u) {
	let d = r({
		props: {},
		name: "SvSidebar"
	}), { variant: f = "primary", groups: p, selectedId: m, onSelect: h, header: g, footer: _, bottomItems: v = [], LinkComponent: y, className: b, sx: x, ...S } = r({
		props: o,
		name: "SvSidebar"
	}), C = s(), w = (e) => /* @__PURE__ */ c(t, {
		href: e.href,
		LinkComponent: y,
		icon: e.icon,
		selected: m === e.id,
		disabled: e.disabled,
		onClick: (t) => {
			e.onClick?.(t), t.defaultPrevented || h?.(e.id);
		},
		children: e.label
	}, e.id);
	return /* @__PURE__ */ l(n, {
		...S,
		component: "nav",
		ref: u,
		className: i("SvSidebar-root", `SvSidebar-${f}`, b),
		sx: a({
			width: 267,
			maxWidth: "100%",
			height: "100%",
			minHeight: 0,
			overflowY: "auto",
			overflowX: "hidden",
			bgcolor: "background.default",
			display: "flex",
			flexDirection: "column",
			gap: f === "primary" ? "24px" : "12px",
			paddingTop: 0,
			paddingBottom: 0,
			flexShrink: 0,
			"& > *": { flexShrink: 0 },
			"& .SvProjectSelect-root, & .SvPlanUsage-root, & .SvSidebarFooter-root": { width: "100%" }
		}, d.sx, o.sx),
		children: [
			g != null && /* @__PURE__ */ c(n, {
				className: "SvSidebar-header",
				sx: {
					display: "flex",
					flexDirection: "column",
					gap: "12px",
					marginBottom: f === "primary" ? "-12px" : 0
				},
				children: g
			}),
			p.map((t, r) => /* @__PURE__ */ l(n, {
				component: "section",
				"aria-labelledby": t.label ? `${C}-${r}` : void 0,
				sx: {
					display: "flex",
					flexDirection: "column",
					gap: "4px"
				},
				children: [t.label && /* @__PURE__ */ c(n, {
					id: `${C}-${r}`,
					className: "SvSidebar-groupCaption",
					sx: (t) => ({
						paddingInline: "16px",
						...e(t, "svBody2Medium"),
						color: "text.secondary"
					}),
					children: t.label
				}), t.items.map(w)]
			}, t.id)),
			v.length > 0 && /* @__PURE__ */ l(n, {
				sx: {
					display: "flex",
					flexDirection: "column",
					gap: "4px",
					marginTop: f === "primary" ? "-20px" : "-8px"
				},
				children: [/* @__PURE__ */ c(n, {
					sx: { padding: "14px 16px" },
					children: /* @__PURE__ */ c(n, { sx: {
						borderTop: "0.5px solid",
						borderColor: "divider"
					} })
				}), v.map(w)]
			}),
			_ != null && /* @__PURE__ */ c(n, {
				className: "SvSidebar-footer",
				sx: { marginTop: "auto" },
				children: _
			})
		]
	});
});
export { u as SvSidebar };

//# sourceMappingURL=sv-sidebar.js.map