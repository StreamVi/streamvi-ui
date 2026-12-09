import { SvDialog as e } from "../sv-dialog/sv-dialog.js";
import { createFlowState as t, reduceFlow as n } from "./dialog-flow-state.js";
import { useDefaultProps as r } from "@mui/material/DefaultPropsProvider";
import i from "clsx";
import { mergeSx as a } from "merge-sx";
import { createElement as o, useEffect as s, useReducer as c, useRef as l } from "react";
import { useTheme as u } from "@mui/material/styles";
import d from "@mui/material/useMediaQuery";
import f from "@mui/utils/useEventCallback";
// src/components/sv-dialog-flow/sv-dialog-flow.tsx
function p(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function m(m) {
	let { open: h, initialScreen: g, screens: _, onClose: v, dialogProps: y, closeOnBackdropClick: b = !0 } = r({
		props: m,
		name: "SvDialogFlow"
	}), [x, S] = c(n, void 0, () => t(h, g)), C = l(0), w = l(/* @__PURE__ */ new Map()), T = l(void 0);
	s(() => {
		let e = T.current;
		if (!e) return;
		T.current = void 0;
		let t = requestAnimationFrame(() => {
			e.isConnected && e.focus();
		});
		return () => cancelAnimationFrame(t);
	}, [x.entries]);
	let E = u(), D = d(E.breakpoints.down("sm"));
	x.open !== h && S({
		type: "sync",
		open: h,
		initialScreen: g
	});
	let O = (e, t) => x.session === e && x.open && x.entries.at(-1)?.key === t && x.entries.every((e) => e.open), k = f((e, t, n, r = "programmatic") => {
		if (!O(e, t)) return;
		let i = x.entries.find((e) => e.key === t);
		n === "close" && i?.flow === 0 ? v(r) : S({
			type: n,
			source: t,
			session: e
		});
	}), A = f((e, t, n, r) => {
		if (!O(e, t)) return;
		if (!Object.hasOwn(_, n)) throw Error(`SvDialogFlow: unknown screen "${n}".`);
		let i = ++C.current, a = (w.current.get(t)?.ownerDocument ?? document).activeElement;
		a && "focus" in a && w.current.set(i, a), S({
			type: "push",
			source: t,
			key: i,
			screen: n,
			independent: r,
			session: e
		});
	}), j = f((e, t, n) => {
		if (e !== x.session || t !== 0) return;
		let r = n.ownerDocument.activeElement;
		r && "focus" in r && w.current.set(0, r);
	}), M = f((e, t) => {
		if (e !== x.session) return;
		let n = x.entries.find((e) => e.key === t);
		if (!(!n || x.open && n.open)) {
			if (!x.open && t === 0 || !n.open && !n.closingHidden) {
				let e = x.open ? n.closingFlow ? n.flow : t : 0;
				T.current = w.current.get(e), n.closingFlow ? x.entries.filter((e) => e.flow === n.flow).forEach((e) => w.current.delete(e.key)) : w.current.delete(e), x.open || w.current.clear();
			}
			S({
				type: "exited",
				key: t,
				initialScreen: g,
				session: e
			});
		}
	});
	return x.entries.map((t, n) => {
		let r = t.screen;
		if (!Object.hasOwn(_, r)) throw Error(`SvDialogFlow: unknown screen "${r}".`);
		let { children: s, actions: c, footerStart: l, footerNote: u, copyId: d, subtitle: f, ...m } = _[r], h = {
			mobileSheet: !0,
			...y,
			...m
		}, g = () => k(x.session, t.key, "back"), v = (e = "programmatic") => k(x.session, t.key, "close", e), C = {
			screenId: r,
			canGoBack: t.kind === "page",
			navigate: (e) => A(x.session, t.key, e, !1),
			openDialog: (e) => A(x.session, t.key, e, !0),
			back: g,
			close: () => v()
		}, w = x.entries.slice(n + 1).find((e) => e.flow === t.flow && e.open), T = t.closingHidden || t.open && w && (!D || !h.mobileSheet || h.fullScreen || w.entered), E = h.slotProps;
		return /* @__PURE__ */ o(e, {
			...h,
			...d === void 0 ? { subtitle: f } : { copyId: d },
			key: `${x.session}-${t.key}`,
			className: i("SvDialogFlow-root", h.className),
			open: x.open && t.open,
			hideBackdrop: t.kind === "page",
			onBack: t.kind === "page" ? g : void 0,
			onClose: (e, n) => {
				(n !== "backdropClick" || b) && (t.kind === "page" && n !== "backdropClick" ? g() : v(n));
			},
			actions: p(c, C),
			footerStart: p(l, C),
			footerNote: p(u, C),
			slotProps: {
				...E,
				paper: (e) => {
					let t = typeof E?.paper == "function" ? E.paper(e) : E?.paper;
					return {
						...t,
						sx: a(t?.sx, T ? { visibility: "hidden" } : void 0)
					};
				},
				transition: (e) => {
					let n = typeof E?.transition == "function" ? E.transition(e) : E?.transition;
					return {
						...n,
						...(!x.open || t.closingFlow) && h.mobileSheet && !h.slots?.transition && { direction: "up" },
						onEnter: (...e) => {
							j(x.session, t.key, e[0]), n?.onEnter?.(...e);
						},
						onEntered: (...e) => {
							S({
								type: "entered",
								key: t.key,
								session: x.session
							}), n?.onEntered?.(...e);
						},
						onExited: (...e) => {
							M(x.session, t.key), n?.onExited?.(...e);
						}
					};
				}
			}
		}, p(s, C));
	});
}
export { m as SvDialogFlow };

//# sourceMappingURL=sv-dialog-flow.js.map