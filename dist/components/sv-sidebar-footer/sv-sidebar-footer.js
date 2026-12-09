import { svTypography as e } from "../../theme/typography.js";
import { sidebarFocus as t, sidebarStyles as n } from "../shared/sidebar-styles.js";
import { SvSocialLink as r } from "../sv-social-link/sv-social-link.js";
import i from "@mui/material/Box";
import { useDefaultProps as a } from "@mui/material/DefaultPropsProvider";
import o from "clsx";
import { mergeSx as s } from "merge-sx";
import { createElement as c, forwardRef as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import f from "@mui/material/ButtonBase";
// src/components/sv-sidebar-footer/sv-sidebar-footer.tsx
var p = l(function(l, p) {
	let { LinkComponent: m = "a" } = a({
		props: {},
		name: "MuiButtonBase"
	}), h = a({
		props: {},
		name: "SvSidebarFooter"
	}), { items: g, socials: _ = [], legalNote: v, version: y, versionLabel: b = "Current version", className: x, sx: S, ...C } = a({
		props: l,
		name: "SvSidebarFooter"
	});
	return /* @__PURE__ */ d(i, {
		...C,
		ref: p,
		className: o("SvSidebarFooter-root", x),
		sx: s(n, (t) => ({
			boxSizing: "border-box",
			width: 240,
			maxWidth: "100%",
			paddingInline: "16px",
			display: "flex",
			flexDirection: "column",
			gap: "16px",
			...e(t, "svBody2Medium"),
			flexShrink: 0
		}), h.sx, l.sx),
		children: [
			/* @__PURE__ */ u(i, {
				sx: {
					display: "flex",
					flexDirection: "column",
					gap: "12px"
				},
				children: g.map((n) => /* @__PURE__ */ d(f, {
					component: n.href ? m : "button",
					href: n.href,
					onClick: n.onClick,
					target: n.target,
					rel: n.rel,
					disableRipple: !0,
					className: o("SvSidebarFooter-link", n.secondary && "SvSidebarFooter-secondary"),
					sx: (r) => ({
						display: "flex",
						justifyContent: "flex-start",
						textAlign: "start",
						gap: "6px",
						...e(r, "svBody2Medium"),
						minHeight: 16,
						color: n.secondary ? "text.secondary" : "text.primary",
						"&:hover": { color: n.secondary ? "text.secondary" : "text.primary" },
						"& .SvSidebarFooter-icon": {
							display: "flex",
							width: 16,
							height: 16,
							flexShrink: 0,
							color: "var(--SvSidebar-icon)",
							"& svg": { fontSize: 16 }
						},
						...t
					}),
					children: [n.icon && /* @__PURE__ */ u(i, {
						component: "span",
						"aria-hidden": "true",
						className: "SvSidebarFooter-icon",
						children: n.icon
					}), n.label]
				}, n.id ?? n.href ?? n.label))
			}),
			(_.length > 0 || v != null) && /* @__PURE__ */ d(i, {
				sx: {
					display: "flex",
					flexDirection: "column",
					gap: "8px"
				},
				children: [_.length > 0 && /* @__PURE__ */ u(i, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						gap: "4px",
						flexWrap: "wrap"
					},
					children: _.map((e) => /* @__PURE__ */ c(r, {
						...e,
						key: e.network
					}))
				}), v != null && /* @__PURE__ */ u(i, {
					className: "SvSidebarFooter-legal",
					sx: {
						color: "var(--SvSidebar-muted)",
						fontWeight: "inherit",
						maxWidth: 208
					},
					children: v
				})]
			}),
			y !== void 0 && /* @__PURE__ */ d(i, {
				className: "SvSidebarFooter-version",
				sx: {
					color: "var(--SvSidebar-muted)",
					fontWeight: "inherit"
				},
				children: [
					b,
					": ",
					y
				]
			})
		]
	});
});
export { p as SvSidebarFooter };

//# sourceMappingURL=sv-sidebar-footer.js.map