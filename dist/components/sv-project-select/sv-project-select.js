import { svTypography as e } from "../../theme/typography.js";
import { firstGrapheme as t } from "../shared/first-grapheme.js";
import n from "../shared/icons/add.js";
import r from "../shared/icons/keyboard-arrow-down.js";
import i from "../shared/icons/person.js";
import { sidebarFocus as a, sidebarStyles as o } from "../shared/sidebar-styles.js";
import { useAnchorGeometry as s } from "../shared/use-anchor-geometry.js";
import { SvCopyId as c } from "../sv-copy-id/sv-copy-id.js";
import { SvMenu as l } from "../sv-menu/sv-menu.js";
import { menuLiveStyles as u } from "../sv-menu/sv-menu.styles.js";
import d from "@mui/material/Box";
import { useDefaultProps as f } from "@mui/material/DefaultPropsProvider";
import p from "clsx";
import { mergeSx as m } from "merge-sx";
import { forwardRef as h, useId as g, useRef as _, useState as v } from "react";
import { jsx as y, jsxs as b } from "react/jsx-runtime";
import x from "@mui/material/ButtonBase";
import { useForkRef as S } from "@mui/material/utils";
import { useTheme as C } from "@mui/material/styles";
import w from "@mui/material/Avatar";
import { c as T } from "react/compiler-runtime";
import E from "@mui/utils/useEnhancedEffect";
// src/components/sv-project-select/sv-project-select.tsx
function D(e) {
	let t = T(8), { project: n } = e, r;
	t[0] === n.kindIcon ? r = t[1] : (r = n.kindIcon ?? /* @__PURE__ */ y(i, {}), t[0] = n.kindIcon, t[1] = r);
	let a;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = {
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap"
	}, t[2] = a) : a = t[2];
	let o;
	t[3] === n.kindLabel ? o = t[4] : (o = /* @__PURE__ */ y(d, {
		component: "span",
		sx: a,
		children: n.kindLabel
	}), t[3] = n.kindLabel, t[4] = o);
	let s;
	return t[5] !== r || t[6] !== o ? (s = /* @__PURE__ */ b(d, {
		component: "span",
		className: "SvProjectSelect-kind",
		sx: O,
		children: [r, o]
	}), t[5] = r, t[6] = o, t[7] = s) : s = t[7], s;
}
function O(t) {
	return {
		display: "flex",
		gap: "4px",
		alignItems: "center",
		...e(t, "svBody2"),
		color: "text.secondary",
		"& svg": { fontSize: 16 },
		minWidth: 0
	};
}
function k(e) {
	return e.avatar ?? /* @__PURE__ */ y(w, { children: t(e.name) });
}
var A = h(function(t, i) {
	let h = f({
		props: {},
		name: "SvProjectSelect"
	}), { projects: w, value: T, defaultValue: O, onChange: A, onCreateProject: j, chooseLabel: M = "Choose project", idLabel: N = "Project ID", createLabel: P = "Create project", copyIdProps: F, slotProps: I, className: L, sx: R, ...z } = f({
		props: t,
		name: "SvProjectSelect"
	}), [B, V] = v(O), [H, U] = v(!1), W = _(null), G = S(i, W), K = s(W, H), q = _(null), J = S(q, I?.menu?.action);
	E(() => {
		H && q.current?.updatePosition();
	}, [H, K]);
	let Y = g(), X = C(), Z = T ?? B, Q = Z === void 0 ? w[0] : w.find((e) => e.id === Z);
	return /* @__PURE__ */ b(d, {
		...z,
		ref: G,
		className: p("SvProjectSelect-root", L),
		sx: m(o, {
			width: 240,
			maxWidth: "100%",
			borderRadius: "8px",
			bgcolor: "var(--SvSidebar-back)",
			flexShrink: 0
		}, h.sx, t.sx),
		children: [
			/* @__PURE__ */ b(x, {
				...I?.trigger,
				disableRipple: !0,
				"aria-label": Q ? `${M}: ${Q?.name ?? M}` : M,
				"aria-haspopup": "menu",
				"aria-expanded": H,
				"aria-controls": H ? Y : void 0,
				onClick: () => U(!0),
				className: p("SvProjectSelect-trigger", I?.trigger?.className),
				sx: m({
					width: "100%",
					display: "flex",
					gap: "12px",
					padding: "8px 16px",
					minHeight: 56,
					height: 56,
					textAlign: "start",
					borderBottom: "0.5px solid",
					borderColor: "divider",
					borderRadius: "8px 8px 0 0",
					color: "text.primary",
					"&:hover": { bgcolor: "var(--SvSidebar-blurHover)" },
					...a
				}, I?.trigger?.sx),
				children: [
					Q && /* @__PURE__ */ b(d, {
						component: "span",
						"aria-hidden": "true",
						sx: {
							display: "flex",
							position: "relative",
							width: 28,
							height: 28,
							flexShrink: 0,
							"& .MuiAvatar-root": (t) => ({
								width: 28,
								height: 28,
								...e(t, "svBody1")
							})
						},
						children: [k(Q), Q.live && /* @__PURE__ */ y(d, {
							component: "span",
							className: "SvProjectSelect-live",
							sx: u,
							children: Q.liveLabel ?? "Эфир"
						})]
					}),
					/* @__PURE__ */ b(d, {
						component: "span",
						sx: {
							flex: 1,
							minWidth: 0
						},
						children: [/* @__PURE__ */ y(d, {
							component: "span",
							sx: (t) => ({
								display: "block",
								overflow: "hidden",
								textOverflow: "ellipsis",
								whiteSpace: "nowrap",
								...e(t, "svHeader3Medium")
							}),
							children: Q?.name ?? M
						}), Q && /* @__PURE__ */ y(D, { project: Q })]
					}),
					/* @__PURE__ */ y(r, { sx: {
						fontSize: 16,
						color: "var(--SvSidebar-icon)",
						flexShrink: 0
					} })
				]
			}),
			Q && /* @__PURE__ */ b(d, {
				className: "SvProjectSelect-idRow",
				sx: (t) => ({
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1,
					padding: "8px 16px",
					minHeight: 32,
					...e(t, "svBody2"),
					color: "text.secondary"
				}),
				children: [/* @__PURE__ */ y("span", {
					className: "SvProjectSelect-idLabel",
					children: N
				}), Q && /* @__PURE__ */ y(c, {
					...F,
					value: Q.id
				})]
			}),
			/* @__PURE__ */ y(l, {
				marginThreshold: 0,
				...I?.menu,
				action: J,
				id: Y,
				open: H,
				anchorEl: H ? () => W.current : void 0,
				anchorOrigin: {
					vertical: "bottom",
					horizontal: X.direction === "rtl" ? "right" : "left"
				},
				transformOrigin: {
					vertical: -4,
					horizontal: X.direction === "rtl" ? "right" : "left"
				},
				onClose: () => U(!1),
				selectionMode: "single",
				selectedIds: Q ? [Q.id] : [],
				onSelectionChange: (e, t) => {
					let n = t[0];
					n !== void 0 && (T === void 0 && V(n), A?.(n), U(!1));
				},
				items: [...w.map((e) => ({
					id: e.id,
					label: e.name,
					description: /* @__PURE__ */ y(D, { project: e }),
					avatar: k(e),
					live: e.live ?? !1,
					...e.liveLabel === void 0 ? {} : { liveLabel: e.liveLabel }
				})), ...j ? [{
					id: `${Y}-create`,
					label: P,
					icon: /* @__PURE__ */ y(n, {}),
					selectable: !1,
					onClick: () => {
						U(!1), j();
					},
					slotProps: { item: { sx: {
						borderTop: "0.5px solid",
						borderColor: "divider"
					} } }
				}] : []],
				slotProps: {
					...I?.menu?.slotProps,
					paper: (e) => {
						let t = I?.menu?.slotProps?.paper, n = typeof t == "function" ? t(e) : t;
						return {
							...n,
							sx: m({
								boxSizing: "border-box",
								width: K?.width ?? 240
							}, n?.sx)
						};
					},
					list: (e) => {
						let t = I?.menu?.slotProps?.list, n = typeof t == "function" ? t(e) : t;
						return {
							...n,
							sx: m({ "& .SvMenu-avatarItem": { paddingBlock: "8px" } }, n?.sx)
						};
					}
				}
			})
		]
	});
});
export { A as SvProjectSelect };

//# sourceMappingURL=sv-project-select.js.map