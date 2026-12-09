import { svTypography as e } from "../../theme/typography.js";
import t from "@mui/material/Box";
import { useDefaultProps as n } from "@mui/material/DefaultPropsProvider";
import r from "clsx";
import { mergeSx as i } from "merge-sx";
import { forwardRef as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/sv-header/sv-header.tsx
var c = a(function(a, c) {
	let l = n({
		name: "SvHeader",
		props: {}
	}), { variant: u = "navigation", title: d, titleComponent: f, subtitle: p, brand: m, leading: h, actions: g, inset: _ = "auto", className: v, sx: y, ...b } = n({
		name: "SvHeader",
		props: a
	}), x = u === "page";
	return /* @__PURE__ */ s(t, {
		...b,
		component: "header",
		ref: c,
		className: r("SvHeader-root", v),
		sx: i((e) => ({
			position: "relative",
			boxSizing: "border-box",
			width: "100%",
			minHeight: x ? 76 : 56,
			display: "flex",
			alignItems: x ? "flex-start" : "center",
			gap: x ? "8px" : m ? "12px" : "16px",
			paddingBlock: x ? "24px" : "10px",
			paddingInline: _ === "auto" ? {
				xs: "16px",
				sm: "24px"
			} : _ === "compact" ? "16px" : "24px",
			bgcolor: "background.paper",
			color: "text.primary",
			fontFamily: e.typography.fontFamily,
			...!x && { "&::after": {
				content: "\"\"",
				position: "absolute",
				insetInline: 0,
				bottom: 0,
				borderBottom: "0.5px solid",
				borderColor: "divider",
				pointerEvents: "none"
			} }
		}), l.sx, a.sx),
		children: [h != null && /* @__PURE__ */ o(t, {
			className: "SvHeader-leading",
			sx: {
				display: "flex",
				alignItems: "center",
				flexShrink: 0
			},
			children: h
		}), /* @__PURE__ */ s(t, {
			sx: {
				flex: 1,
				minWidth: 0
			},
			children: [/* @__PURE__ */ s(t, {
				className: "SvHeader-row",
				sx: {
					minHeight: x ? 28 : 36,
					display: "flex",
					alignItems: "center",
					gap: "8px",
					flexWrap: x ? "wrap" : "nowrap"
				},
				children: [/* @__PURE__ */ s(t, {
					sx: {
						flex: "1 1 0%",
						minWidth: x ? "min(100%, 8ch)" : 0,
						display: "flex",
						alignItems: "center",
						gap: "12px"
					},
					children: [m != null && /* @__PURE__ */ o(t, {
						className: "SvHeader-brand",
						sx: {
							display: "flex",
							alignItems: "center",
							flexShrink: 0
						},
						children: m
					}), d != null && /* @__PURE__ */ o(t, {
						component: f ?? (x ? "h1" : "div"),
						className: "SvHeader-title",
						sx: (t) => ({
							m: 0,
							minWidth: 0,
							...e(t, x ? "svHeader2" : "svHeader1"),
							...x ? { overflowWrap: "anywhere" } : {
								whiteSpace: "nowrap",
								overflow: "hidden",
								textOverflow: "ellipsis"
							}
						}),
						children: d
					})]
				}), g != null && /* @__PURE__ */ o(t, {
					className: "SvHeader-actions",
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "flex-end",
						flexWrap: x ? "wrap" : "nowrap",
						minWidth: 0,
						maxWidth: x ? "100%" : "75%",
						marginInlineStart: "auto",
						gap: "8px"
					},
					children: g
				})]
			}), x && p != null && /* @__PURE__ */ o(t, {
				className: "SvHeader-subtitle",
				sx: (t) => ({
					mt: "4px",
					...e(t, "svBody1"),
					overflowWrap: "anywhere"
				}),
				children: p
			})]
		})]
	});
});
export { c as SvHeader };

//# sourceMappingURL=sv-header.js.map