import { svTypography as e } from "../../theme/typography.js";
import t from "../shared/icons/chevron-right.js";
import n from "../shared/icons/refresh.js";
import r from "../shared/icons/settings.js";
import { SvIconButton as i } from "../sv-icon-button/sv-icon-button.js";
import { SvSwitch as a } from "../sv-switch/sv-switch.js";
import { listItemMainStyles as o, listItemStyles as s } from "./sv-list-item.styles.js";
import c from "@mui/material/Box";
import { useDefaultProps as l } from "@mui/material/DefaultPropsProvider";
import u from "clsx";
import { mergeSx as d } from "merge-sx";
import { forwardRef as f, useId as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import _ from "@mui/material/ButtonBase";
import { mergeSlotProps as v } from "@mui/material/utils";
// src/components/sv-list-item/sv-list-item.tsx
var y = f(function(f, y) {
	let b = l({
		props: {},
		name: "SvListItem"
	}), { label: x, description: S, icon: C = /* @__PURE__ */ h(r, {}), status: w = "default", disabled: T = !1, details: E, issues: D = [], divider: O = !0, type: k = "transition", switchProps: A, href: j, target: M, rel: N, LinkComponent: P, onClick: F, className: I, sx: L, ...R } = l({
		props: f,
		name: "SvListItem"
	}), z = p(), B = `${z}-label`, V = `${z}-description`, H = S != null && S !== !1, U = E != null && E !== !1 || D.length > 0, W = T || k === "switch" && !!A?.disabled, G = k === "switch" && w !== "error", K = A?.id ?? `${z}-switch`, q = /* @__PURE__ */ g(m, { children: [
		C != null && /* @__PURE__ */ h(c, {
			component: "span",
			className: "SvListItem-icon",
			"aria-hidden": "true",
			sx: {
				display: "flex",
				alignItems: "center",
				width: 24,
				height: 24,
				flexShrink: 0,
				color: "var(--SvListItem-icon)",
				"& > svg": {
					width: 24,
					height: 24,
					fontSize: 24
				}
			},
			children: C
		}),
		/* @__PURE__ */ g(c, {
			component: "span",
			sx: {
				flex: 1,
				minWidth: 0,
				display: "flex",
				flexDirection: "column"
			},
			children: [/* @__PURE__ */ h(c, {
				component: "span",
				id: B,
				className: "SvListItem-label",
				sx: (t) => ({ ...e(t, "svBody1") }),
				children: x
			}), H && /* @__PURE__ */ h(c, {
				component: "span",
				id: V,
				className: "SvListItem-description",
				sx: (t) => ({
					...e(t, "svBody2"),
					color: "text.secondary"
				}),
				children: S
			})]
		}),
		k === "transition" && w !== "error" && /* @__PURE__ */ h(t, {
			className: "SvListItem-chevron",
			sx: {
				transform: (e) => e.direction === "rtl" ? "scaleX(-1)" : void 0,
				fontSize: 16,
				flexShrink: 0,
				color: "var(--SvListItem-icon)"
			}
		}),
		k === "switch" && /* @__PURE__ */ h(c, {
			component: "span",
			sx: {
				display: G ? "inline-flex" : "none",
				flexShrink: 0
			},
			children: /* @__PURE__ */ h(a, {
				...A,
				id: K,
				disabled: W || !G,
				slotProps: {
					...A?.slotProps,
					input: v(A?.slotProps?.input, {
						"aria-labelledby": B,
						"aria-describedby": H ? V : void 0
					})
				}
			})
		})
	] });
	return /* @__PURE__ */ g(c, {
		...R,
		component: "li",
		ref: y,
		className: u("SvListItem-root", `SvListItem-${k}`, `SvListItem-${w}`, W && "SvListItem-disabled", I),
		sx: d((e) => s(e, w, O), b.sx, f.sx),
		children: [k === "switch" ? /* @__PURE__ */ h(c, {
			component: "label",
			htmlFor: G ? K : void 0,
			className: "SvListItem-main",
			sx: {
				...o(U, W),
				cursor: G && !W ? "pointer" : "default"
			},
			children: q
		}) : /* @__PURE__ */ h(_, {
			component: j ? P ?? "a" : "button",
			href: j,
			target: M,
			rel: N,
			type: j ? void 0 : "button",
			disableRipple: !0,
			disabled: W,
			onClick: W ? void 0 : F,
			"aria-labelledby": B,
			"aria-describedby": H ? V : void 0,
			className: "SvListItem-main",
			sx: o(U, W),
			children: q
		}), U && /* @__PURE__ */ g(c, {
			className: "SvListItem-details",
			sx: (t) => ({
				paddingBlockEnd: "16px",
				paddingInlineEnd: "16px",
				paddingInlineStart: C == null ? "16px" : "52px",
				...e(t, "svBody2"),
				overflowWrap: "anywhere",
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				"& p": { margin: 0 },
				"& ul, & ol": {
					margin: 0,
					paddingInlineStart: "18px"
				},
				"& ul": { listStyleType: "disc" },
				"& ol": { listStyleType: "decimal" }
			}),
			children: [E, D.map((e) => /* @__PURE__ */ g(c, {
				className: "SvListItem-issue",
				sx: {
					display: "flex",
					alignItems: "center",
					gap: "8px",
					minHeight: 16
				},
				children: [
					/* @__PURE__ */ h(c, {
						component: "span",
						"aria-hidden": "true",
						sx: {
							display: "flex",
							width: 16,
							height: 16,
							flexShrink: 0,
							color: "var(--SvListItem-icon)",
							"& > svg": {
								fontSize: 16,
								width: 16,
								height: 16
							}
						},
						children: e.icon ?? /* @__PURE__ */ h(n, {})
					}),
					/* @__PURE__ */ h(c, {
						component: "span",
						sx: {
							flex: 1,
							minWidth: 0
						},
						children: e.label
					}),
					e.onRetry && /* @__PURE__ */ h(i, {
						"aria-label": e.retryLabel ?? (typeof e.label == "string" ? `Retry: ${e.label}` : "Retry"),
						size: "small",
						loading: e.loading,
						disabled: W || e.disabled,
						onClick: e.onRetry,
						sx: {
							width: 16,
							height: 16,
							padding: 0,
							borderRadius: "50%",
							color: "var(--SvListItem-icon)"
						},
						children: /* @__PURE__ */ h(n, {})
					})
				]
			}, e.id))]
		})]
	});
});
export { y as SvListItem };

//# sourceMappingURL=sv-list-item.js.map