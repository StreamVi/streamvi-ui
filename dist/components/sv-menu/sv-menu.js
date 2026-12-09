import e from "../shared/icons/check.js";
import t from "../shared/icons/chevron-right.js";
import { SvCheckbox as n } from "../sv-checkbox/sv-checkbox.js";
import { menuAvatarStyles as r, menuGroupStyles as i, menuHeaderStyles as a, menuItemStyles as o, menuListStyles as s, menuLiveStyles as c, menuPaperStyles as l, menuRootStyles as u } from "./sv-menu.styles.js";
import d from "@mui/material/Box";
import { useDefaultProps as f } from "@mui/material/DefaultPropsProvider";
import p from "clsx";
import { mergeSx as m } from "merge-sx";
import { Children as h, Fragment as g, cloneElement as _, createElement as v, forwardRef as y, isValidElement as b, useState as x } from "react";
import { jsx as S, jsxs as C } from "react/jsx-runtime";
import { mergeSlotProps as w } from "@mui/material/utils";
import ee from "@mui/material/ListItemIcon";
import te from "@mui/material/ListItemText";
import T from "@mui/material/ListSubheader";
import E from "@mui/material/Menu";
import D from "@mui/material/MenuItem";
import { useTheme as O } from "@mui/material/styles";
// src/components/sv-menu/sv-menu.tsx
function k(e, t) {
	return h.map(e, (e) => b(e) ? e.type === g ? _(e, { children: k(e.props.children, t) }) : e.type === D ? _(e, {
		className: p("SvMenu-item", t.className, e.props.className),
		sx: m(o, t.sx, e.props.sx)
	}) : e : e);
}
var ne = y(function(o, h) {
	let g = O(), _ = f({
		props: {},
		name: "MuiMenu"
	}), y = f({
		props: {},
		name: "SvMenu"
	}), b = f({
		props: o,
		name: "SvMenu"
	}), { items: ne, children: re, header: A, selectionMode: j, selectedIds: M, defaultSelectedIds: N = [], onSelectionChange: P, expandedIds: F, defaultExpandedIds: ie = [], onExpandedChange: ae, className: oe, sx: se, slotProps: I, ...L } = f({
		props: b,
		name: "MuiMenu"
	}), R = f({
		props: {},
		name: "MuiMenuItem"
	}), z = [
		o,
		y,
		_
	].find((e) => e.children !== void 0 || e.items !== void 0), [B, V] = x(N), [H, U] = x(ie), W = M ?? B, G = new Set(j === "single" ? W.slice(0, 1) : W), K = new Set(F ?? H), q = z?.items, J = (e) => e.disabled || e.selectable === !1 ? [] : e.items?.length ? e.items.flatMap(J) : [e.id], Y = (e, t, n = !K.has(t.id)) => {
		let r = new Set(K);
		n ? r.add(t.id) : r.delete(t.id);
		let i = [...r];
		F === void 0 && U(i), ae?.(e, i);
	}, X = (e, t) => {
		if (!j || t.selectable === !1) return;
		let n = J(t);
		if (!n.length || j === "single" && t.items?.length) return;
		let r = new Set(G);
		j === "single" ? (r.clear(), r.add(t.id)) : n.some((e) => G.has(e)) ? n.forEach((e) => r.delete(e)) : n.forEach((e) => r.add(e));
		let i = [...r];
		M === void 0 && V(i), P?.(e, i);
	}, Z = (i, a = !1, o = !1) => i.flatMap((i) => {
		let s = !!i.items?.length, l = a || i.disabled, u = J(i), f = s ? u.length > 0 && u.every((e) => G.has(e)) : G.has(i.id), m = s && !f && u.some((e) => G.has(e)), h = i.selectable !== !1 && (j === "multiple" || j === "single" && !s), _ = s && K.has(i.id);
		return [/* @__PURE__ */ v(D, {
			...i.slotProps?.item,
			key: i.id,
			className: p("SvMenu-dataItem", h && "SvMenu-choice", i.avatar != null && "SvMenu-avatarItem", i.slotProps?.item?.className),
			disabled: l,
			role: h ? j === "multiple" ? "menuitemcheckbox" : "menuitemradio" : i.slotProps?.item?.role ?? R.role ?? "menuitem",
			selected: h ? f : i.slotProps?.item?.selected,
			...h ? { "aria-checked": m ? "mixed" : f } : {},
			"aria-expanded": s ? _ : i.slotProps?.item?.["aria-expanded"],
			onClick: (e) => {
				l || (s && !(e.target instanceof Element && e.target.closest(".SvMenu-checkboxControl")) ? Y(e, i) : X(e, i), i.onClick?.(e));
			},
			onKeyUp: (e) => {
				i.slotProps?.item?.onKeyUp?.(e), s && j === "multiple" && e.key === " " && e.preventDefault();
			},
			onKeyDown: (e) => {
				if (i.slotProps?.item?.onKeyDown?.(e), e.defaultPrevented || l || !s) return;
				let t = g.direction === "rtl" ? "ArrowLeft" : "ArrowRight", n = g.direction === "rtl" ? "ArrowRight" : "ArrowLeft";
				e.key === t || e.key === n ? (e.preventDefault(), Y(e, i, e.key === t)) : e.key === " " && j === "multiple" && (e.preventDefault(), X(e, i));
			}
		}, (s || o) && /* @__PURE__ */ S(d, {
			component: "span",
			"aria-hidden": "true",
			className: "SvMenu-chevron",
			sx: {
				width: 16,
				height: 16,
				display: "flex",
				flexShrink: 0,
				color: "var(--SvMenu-icon)"
			},
			children: s && /* @__PURE__ */ S(t, { sx: { transform: (() => {
				if (_) return "rotate(90deg)";
				if (g.direction === "rtl") return "rotate(180deg)";
			})() } })
		}), j === "multiple" && h && /* @__PURE__ */ S(d, {
			component: "span",
			className: "SvMenu-checkboxControl",
			"aria-hidden": "true",
			sx: {
				display: "flex",
				flexShrink: 0
			},
			onMouseDown: (e) => e.preventDefault(),
			children: /* @__PURE__ */ S(n, {
				checked: f,
				indeterminate: m,
				disabled: l,
				tabIndex: -1,
				slotProps: { input: {
					tabIndex: -1,
					"aria-hidden": !0,
					disabled: !0,
					readOnly: !0
				} },
				sx: {
					pointerEvents: "none",
					width: 16,
					height: 16
				}
			})
		}), i.avatar != null && /* @__PURE__ */ C(d, {
			component: "span",
			className: "SvMenu-avatar",
			sx: r,
			children: [i.avatar, i.live && /* @__PURE__ */ S(d, {
				component: "span",
				className: "SvMenu-live",
				sx: c,
				children: i.liveLabel ?? "Эфир"
			})]
		}), i.icon != null && /* @__PURE__ */ S(ee, {
			className: "SvMenu-leadingIcon",
			children: i.icon
		}), /* @__PURE__ */ S(te, {
			primary: i.label,
			secondary: i.description,
			slotProps: {
				primary: { component: "div" },
				secondary: { component: "div" }
			}
		}), j === "single" && h && !s && /* @__PURE__ */ S(d, {
			component: "span",
			"aria-hidden": "true",
			className: "SvMenu-checkmark",
			sx: {
				width: 16,
				height: 16,
				display: "flex",
				flexShrink: 0,
				color: "var(--SvMenu-icon)"
			},
			children: f && /* @__PURE__ */ S(e, {})
		})), ..._ ? Z(i.items ?? [], l, !0) : []];
	}), ce = q === void 0 ? z?.children : Z(q), Q = A != null, $ = k(ce, R), le = (L.anchorReference ?? "anchorEl") === "anchorEl" && L.anchorOrigin === void 0 && L.transformOrigin === void 0 ? { transformOrigin: {
		vertical: -8,
		horizontal: g.direction === "rtl" ? "right" : "left"
	} } : {};
	return /* @__PURE__ */ C(E, {
		...L,
		...le,
		ref: h,
		className: p("SvMenu-root", oe),
		sx: m(u, _.sx, y.sx, o.sx),
		slotProps: {
			...I,
			paper: w(I?.paper, {
				className: "SvMenu-paper",
				sx: m(l, Q && {
					display: "flex",
					flexDirection: "column",
					overflow: "hidden"
				})
			}),
			list: w(I?.list, {
				className: "SvMenu-list",
				sx: m(s, Q && {
					display: "flex",
					flexDirection: "column",
					minHeight: 0,
					overflow: "hidden"
				})
			})
		},
		children: [A != null && /* @__PURE__ */ S(T, {
			role: "presentation",
			disableSticky: !0,
			className: "SvMenu-header",
			sx: a,
			children: A
		}), Q ? /* @__PURE__ */ S(d, {
			component: "li",
			role: "none",
			className: "SvMenu-body",
			sx: {
				minHeight: 0,
				overflowY: "auto",
				overflowX: "hidden",
				flex: "1 1 auto"
			},
			children: /* @__PURE__ */ S(d, {
				component: "ul",
				role: "group",
				sx: i,
				children: $
			})
		}) : $]
	});
});
export { ne as SvMenu };

//# sourceMappingURL=sv-menu.js.map