import { svTypography as e } from "../../theme/typography.js";
import { sidebarFocus as t, sidebarStyles as n } from "../shared/sidebar-styles.js";
import { useAnchorGeometry as r } from "../shared/use-anchor-geometry.js";
import { SvButton as i } from "../sv-button/sv-button.js";
import { menuPaperSx as ee } from "../sv-select/menu-paper.js";
import { planProgress as a } from "./plan-progress.js";
import o from "@mui/material/Box";
import { useDefaultProps as s } from "@mui/material/DefaultPropsProvider";
import c from "clsx";
import { mergeSx as l } from "merge-sx";
import { forwardRef as u, useEffect as d, useId as f, useRef as p, useState as m } from "react";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
import _ from "@mui/material/CircularProgress";
import v from "@mui/material/ButtonBase";
import { useForkRef as y } from "@mui/material/utils";
import { useTheme as b } from "@mui/material/styles";
import x from "@mui/material/ClickAwayListener";
import S from "@mui/material/Paper";
import C from "@mui/material/Popper";
import w from "@mui/utils/useEnhancedEffect";
// src/components/sv-plan-usage/sv-plan-usage.tsx
function T(e) {
	switch (e.tone) {
		case "warning": return "warning.main";
		case "error": return "error.main";
		case "success": return "success.main";
		case "neutral": return "divider";
		case "accent":
		case void 0:
		default: return "primary.main";
	}
}
var E = u(function(u, E) {
	let D = s({
		props: {},
		name: "SvPlanUsage"
	}), { items: O, onManage: k, detailsLabel: A = "Plan details", manageLabel: j = "Manage plans", noPlanLabel: te = "No plan", getProgressLabel: M, getDetailLabel: N, slotProps: P, className: F, sx: ne, ...I } = s({
		props: u,
		name: "SvPlanUsage"
	}), [L, R] = m(!1), [z, B] = m(null), V = p(null), H = p(null), U = p(void 0), W = f(), G = b(), K = p(null), q = y(E, K), J = r(K, L), Y = p(void 0);
	w(() => {
		L && Y.current?.();
	}, [L, J]);
	let X = () => {
		clearTimeout(U.current);
	}, Z = () => {
		B(V.current), X(), R(!0);
	}, Q = () => {
		X(), R(!1);
	}, $ = () => {
		X(), U.current = setTimeout(() => {
			let e = V.current?.ownerDocument.activeElement;
			e && (V.current?.contains(e) || H.current?.contains(e)) || R(!1);
		}, 150);
	};
	return d(() => () => clearTimeout(U.current), []), d(() => {
		if (!L) return;
		let e = V.current?.ownerDocument, t = (t) => {
			t.key === "Escape" && (clearTimeout(U.current), H.current?.contains(e?.activeElement ?? null) && V.current?.focus(), R(!1));
		};
		return e?.addEventListener("keydown", t), () => e?.removeEventListener("keydown", t);
	}, [L]), /* @__PURE__ */ h(x, {
		onClickAway: Q,
		children: /* @__PURE__ */ g(o, {
			...I,
			ref: q,
			className: c("SvPlanUsage-root", F),
			sx: l(n, {
				width: 240,
				maxWidth: "100%",
				flexShrink: 0
			}, D.sx, u.sx),
			children: [/* @__PURE__ */ h(v, {
				ref: V,
				disableRipple: !0,
				className: "SvPlanUsage-trigger",
				"aria-label": A,
				"aria-expanded": L,
				"aria-controls": L ? W : void 0,
				onMouseEnter: Z,
				onMouseLeave: $,
				onFocus: Z,
				onBlur: $,
				onClick: Z,
				onKeyDown: (e) => {
					if (e.key === "Tab" && !e.shiftKey && L) {
						let t = H.current?.querySelector("button");
						t && (e.preventDefault(), t.focus());
					}
				},
				sx: {
					display: "flex",
					width: "100%",
					gap: "8px",
					padding: "12px 16px",
					borderRadius: "8px",
					bgcolor: "var(--SvSidebar-back)",
					color: "text.primary",
					"&:hover": { bgcolor: "var(--SvSidebar-hover)" },
					...t
				},
				children: O.map((t) => /* @__PURE__ */ g(o, {
					component: "span",
					sx: {
						flex: "1 1 0",
						minWidth: 0,
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						gap: "4px"
					},
					children: [/* @__PURE__ */ g(o, {
						component: "span",
						sx: {
							position: "relative",
							width: 24,
							height: 24,
							display: "flex"
						},
						children: [
							/* @__PURE__ */ h(_, {
								"aria-hidden": "true",
								variant: "determinate",
								size: 24,
								thickness: 2.5,
								value: 100,
								sx: {
									color: "divider",
									position: "absolute"
								}
							}),
							/* @__PURE__ */ h(_, {
								"aria-label": M ? M(t) : `${t.label}: ${t.summary}`,
								variant: "determinate",
								size: 24,
								thickness: 2.5,
								value: a(t.remaining, t.total),
								sx: {
									color: T(t),
									"& circle": { transition: "none" }
								}
							}),
							/* @__PURE__ */ h(o, {
								component: "span",
								"aria-hidden": "true",
								sx: {
									position: "absolute",
									inset: 0,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									"& svg": { fontSize: 12 },
									color: "text.primary"
								},
								children: t.icon
							})
						]
					}), /* @__PURE__ */ h(o, {
						component: "span",
						className: "SvPlanUsage-summary",
						sx: (t) => ({
							...e(t, "svBody2"),
							color: "text.secondary",
							whiteSpace: "nowrap"
						}),
						children: t.summary
					})]
				}, t.id))
			}), /* @__PURE__ */ h(C, {
				open: L,
				anchorEl: z,
				popperRef: (e) => {
					Y.current = e ? () => {
						e.update();
					} : void 0;
				},
				placement: "bottom-start",
				modifiers: [{
					name: "offset",
					options: { offset: [0, 4] }
				}],
				sx: { zIndex: G.zIndex.tooltip },
				children: /* @__PURE__ */ g(S, {
					...P?.paper,
					ref: H,
					id: W,
					role: "region",
					"aria-label": A,
					className: c("SvPlanUsage-details", P?.paper?.className),
					onMouseEnter: (e) => {
						P?.paper?.onMouseEnter?.(e), Z();
					},
					onMouseLeave: (e) => {
						P?.paper?.onMouseLeave?.(e), $();
					},
					onFocus: (e) => {
						P?.paper?.onFocus?.(e), Z();
					},
					onBlur: (e) => {
						P?.paper?.onBlur?.(e), $();
					},
					onKeyDown: (e) => {
						P?.paper?.onKeyDown?.(e), e.key === "Tab" && e.shiftKey && e.target === H.current?.querySelector("button") && (e.preventDefault(), V.current?.focus());
					},
					sx: l(n, ee, {
						boxSizing: "border-box",
						width: J?.width ?? 240,
						maxWidth: "calc(100vw - 16px)",
						padding: "6px",
						display: "flex",
						flexDirection: "column",
						gap: "6px",
						"&::before": {
							content: "\"\"",
							position: "absolute",
							height: 4,
							top: -4,
							left: 0,
							right: 0
						},
						...t
					}, P?.paper?.sx),
					children: [/* @__PURE__ */ h(o, {
						sx: {
							display: "flex",
							flexDirection: "column",
							gap: "8px",
							width: "100%"
						},
						children: O.map((t) => /* @__PURE__ */ g(o, {
							sx: (t) => ({
								display: "flex",
								justifyContent: "space-between",
								gap: 1,
								...e(t, "svBody2")
							}),
							children: [/* @__PURE__ */ g(o, {
								sx: {
									display: "flex",
									alignItems: "center",
									gap: "4px",
									minWidth: 0,
									color: "text.secondary",
									"& svg": {
										fontSize: 16,
										flexShrink: 0
									}
								},
								children: [t.icon, /* @__PURE__ */ h(o, {
									component: "span",
									className: "SvPlanUsage-detailLabel",
									sx: {
										overflow: "hidden",
										textOverflow: "ellipsis",
										whiteSpace: "nowrap"
									},
									children: N ? N(t) : `${t.label} - ${t.plan ?? te}`
								})]
							}), /* @__PURE__ */ h(o, {
								component: "span",
								className: t.detailTone === "warning" ? "SvPlanUsage-warningDetail" : void 0,
								sx: {
									flexShrink: 0,
									color: t.detailTone === "warning" ? "warning.main" : t.detailTone === "error" ? "error.main" : "text.primary"
								},
								children: t.detail
							})]
						}, t.id))
					}), /* @__PURE__ */ h(i, {
						size: "small",
						appearance: "secondary",
						fullWidth: !0,
						onClick: () => {
							Q(), k();
						},
						children: j
					})]
				})
			})]
		})
	});
});
export { E as SvPlanUsage };

//# sourceMappingURL=sv-plan-usage.js.map