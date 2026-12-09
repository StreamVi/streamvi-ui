import e from "../shared/icons/content-copy.js";
import { SvButton as t } from "../sv-button/sv-button.js";
import { copyIdStyles as n } from "./sv-copy-id.styles.js";
import r from "@mui/material/Box";
import { useDefaultProps as i } from "@mui/material/DefaultPropsProvider";
import a from "clsx";
import { mergeSx as o } from "merge-sx";
import { forwardRef as s, useRef as c, useState as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import { visuallyHidden as p } from "@mui/utils";
// src/components/sv-copy-id/sv-copy-id.tsx
var m = s(function(s, m) {
	let h = i({
		props: {},
		name: "SvCopyId"
	}), { value: g, onCopy: _, onCopied: v, onCopyError: y, copyLabel: b = "Copy ID", copiedLabel: x = "ID copied", copyErrorLabel: S = "Unable to copy ID", disabled: C = !1, onClick: w, className: T, sx: E, type: D = "button", "aria-label": O, ...k } = i({
		props: s,
		name: "SvCopyId"
	}), [A, j] = l(null), [M, N] = l(!1), P = c(!1), F = async () => {
		if (!P.current) {
			P.current = !0, N(!0), j(null);
			try {
				if (_) await _(g);
				else {
					if (!navigator.clipboard?.writeText) throw Error("Clipboard API unavailable");
					await navigator.clipboard.writeText(g);
				}
			} catch (e) {
				j({
					value: g,
					ok: !1
				}), y?.(e);
				return;
			} finally {
				P.current = !1, N(!1);
			}
			j({
				value: g,
				ok: !0
			}), v?.(g);
		}
	};
	return /* @__PURE__ */ f(u, { children: [/* @__PURE__ */ d(t, {
		...k,
		ref: m,
		type: D,
		variant: "text",
		appearance: "default",
		color: "inherit",
		size: "small",
		loading: !1,
		disabled: C || g.length === 0,
		"aria-label": O ?? `${b}: ${g}`,
		"aria-busy": M || k["aria-busy"],
		className: a("SvCopyId-root", T),
		startIcon: /* @__PURE__ */ d(e, {}),
		endIcon: null,
		sx: o(n, h.sx, s.sx),
		onClick: (e) => {
			w?.(e), e.defaultPrevented || F();
		},
		children: g
	}), /* @__PURE__ */ d(r, {
		component: "span",
		role: "status",
		sx: p,
		children: A?.value === g ? A.ok ? x : S : ""
	})] });
});
export { m as SvCopyId };

//# sourceMappingURL=sv-copy-id.js.map