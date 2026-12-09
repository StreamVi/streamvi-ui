import { svTypography as e } from "../../theme/typography.js";
import t from "../shared/icons/arrow-back.js";
import n from "../shared/icons/close.js";
import { SvCopyId as ee } from "../sv-copy-id/sv-copy-id.js";
import { SvIconButton as r } from "../sv-icon-button/sv-icon-button.js";
import { DialogTransition as i } from "./dialog-transition.js";
import { dialogActionsStyles as te, dialogPaperStyles as ne, dialogSectionStyles as a } from "./sv-dialog.styles.js";
import o from "@mui/material/Box";
import { useDefaultProps as s } from "@mui/material/DefaultPropsProvider";
import c from "clsx";
import { mergeSx as l } from "merge-sx";
import { forwardRef as u, useId as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { useTheme as re } from "@mui/material/styles";
import ie from "@mui/material/Dialog";
import h from "@mui/material/Typography";
import g from "@mui/material/useMediaQuery";
// src/components/sv-dialog/sv-dialog.tsx
var _ = u(function(u, _) {
	let v = s({
		props: u,
		name: "SvDialog"
	}), y = s({
		props: v,
		name: "MuiDialog"
	}), { title: b, subtitle: x, copyId: S, width: C = 360, mobileSheet: w = !1, headerStart: T, headerEnd: E, destructive: ae = !1, onBack: D, backButtonLabel: oe = "Back", onAskAi: O, aiButtonLabel: se = "Ask AI", showCloseButton: ce = !0, disableEscapeKeyDown: le = !1, closeButtonLabel: ue = "Close dialog", actions: k, footerStart: A, footerNote: j, children: M, onClose: N, onCopyId: P, onCopyError: F, copyIdLabel: I = "Copy ID", copiedLabel: L = "ID copied", copyErrorLabel: R = "Unable to copy ID", slotProps: z, className: B, fullScreen: V, slots: H, transitionDuration: de, "aria-labelledby": fe, ...pe } = y, { header: U, content: W, footer: G, actions: K, ...q } = z ?? {}, me = re(), J = g(me.breakpoints.down("sm")), Y = g("(prefers-reduced-motion: reduce)"), X = w && J && !V && !H?.transition, [Z, he] = f(!!D);
	y.open && Z !== !!D && he(!!D);
	let Q = w && !H?.transition, $ = d(), ge = D ? /* @__PURE__ */ p(r, {
		size: "medium",
		"aria-label": oe,
		onClick: D,
		children: /* @__PURE__ */ p(t, {})
	}) : ce ? /* @__PURE__ */ p(r, {
		size: "medium",
		"aria-label": ue,
		onClick: (e) => N?.(e, "closeButtonClick"),
		children: /* @__PURE__ */ p(n, {})
	}) : null;
	return /* @__PURE__ */ m(ie, {
		...pe,
		ref: _,
		fullScreen: V,
		maxWidth: !1,
		slots: {
			...H,
			...Q && { transition: i }
		},
		transitionDuration: X && Y ? 0 : de,
		onClose: (e, t) => {
			t === "escapeKeyDown" && le || N?.(e, t);
		},
		"aria-labelledby": fe ?? $,
		className: c("SvDialog-root", B),
		slotProps: {
			...q,
			transition: (e) => ({
				...Q && {
					mobile: X && !Y,
					direction: Z ? "left" : "up"
				},
				...typeof q.transition == "function" ? q.transition(e) : q.transition
			}),
			paper: (e) => {
				let t = typeof q.paper == "function" ? q.paper(e) : q.paper;
				return {
					...t,
					className: c("SvDialog-paper", t?.className),
					sx: l(ne(C, !!V, w), t?.sx)
				};
			}
		},
		children: [
			/* @__PURE__ */ m(o, {
				...U,
				className: c("SvDialog-header", U?.className),
				sx: l(a.header, U?.sx),
				children: [
					/* @__PURE__ */ p(o, {
						className: "SvDialog-headerStart",
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "flex-start"
						},
						children: T === void 0 ? ge : T
					}),
					/* @__PURE__ */ m(o, {
						className: "SvDialog-heading",
						sx: {
							minWidth: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							textAlign: "center",
							my: S !== void 0 || x != null ? "-2px" : 0
						},
						children: [/* @__PURE__ */ p(h, {
							component: "h2",
							id: $,
							sx: (t) => ({
								m: 0,
								...e(t, "svHeader3Medium"),
								overflowWrap: "anywhere"
							}),
							children: b
						}), S === void 0 ? x != null && /* @__PURE__ */ p(h, {
							component: "div",
							className: "SvDialog-subtitle",
							sx: (t) => ({
								...e(t, "svBody2"),
								color: "text.secondary",
								overflowWrap: "anywhere"
							}),
							children: x
						}) : /* @__PURE__ */ p(ee, {
							value: S,
							onCopy: P,
							onCopyError: F,
							copyLabel: I,
							copiedLabel: L,
							copyErrorLabel: R
						})]
					}),
					/* @__PURE__ */ p(o, {
						className: "SvDialog-headerEnd",
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "flex-end"
						},
						children: !ae && (E === void 0 ? /* @__PURE__ */ p(r, {
							appearance: "ai",
							"aria-label": se,
							onClick: O,
							disabled: !O
						}) : E)
					})
				]
			}),
			/* @__PURE__ */ p(o, {
				...W,
				className: c("SvDialog-content", W?.className),
				sx: l(a.content, W?.sx),
				children: M
			}),
			(k != null || A != null || j != null) && /* @__PURE__ */ m(o, {
				...G,
				className: c("SvDialog-footer", G?.className),
				sx: l(a.footer, G?.sx),
				children: [j != null && /* @__PURE__ */ p(o, {
					className: "SvDialog-footerNote",
					sx: a.note,
					children: j
				}), (k != null || A != null) && /* @__PURE__ */ m(o, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: "8px",
						width: "100%",
						minWidth: 0
					},
					children: [A != null && /* @__PURE__ */ p(o, {
						className: "SvDialog-footerStart",
						sx: {
							flexShrink: 0,
							minWidth: 0
						},
						children: A
					}), /* @__PURE__ */ p(o, {
						...K,
						className: c("SvDialog-actions", K?.className),
						sx: l(te(C, w && !V), K?.sx),
						children: k
					})]
				})]
			})
		]
	});
});
export { _ as SvDialog };

//# sourceMappingURL=sv-dialog.js.map