import { sidebarFocus as e, sidebarStyles as t } from "../shared/sidebar-styles.js";
import n from "./assets/container-mask.js";
import r from "./assets/discord-default-logo.js";
import i from "./assets/discord-hover-background.js";
import a from "./assets/discord-hover-logo.js";
import o from "./assets/facebook-default.js";
import s from "./assets/facebook-hover.js";
import c from "./assets/telegram-default.js";
import l from "./assets/telegram-hover.js";
import u from "./assets/vk-default.js";
import d from "./assets/vk-hover.js";
import f from "./assets/x-default.js";
import p from "./assets/x-hover.js";
import m from "./assets/youtube-default.js";
import h from "./assets/youtube-hover.js";
import g from "@mui/material/Box";
import { useDefaultProps as _ } from "@mui/material/DefaultPropsProvider";
import v from "clsx";
import { mergeSx as y } from "merge-sx";
import { forwardRef as b } from "react";
import { jsx as x, jsxs as S } from "react/jsx-runtime";
import { c as C } from "react/compiler-runtime";
// src/components/sv-social-link/sv-social-link.tsx
var w = {
	vk: {
		label: "VK",
		normal: u,
		hover: d
	},
	telegram: {
		label: "Telegram",
		normal: c,
		hover: l
	},
	discord: {
		label: "Discord",
		normal: null,
		hover: i
	},
	youtube: {
		label: "YouTube",
		normal: m,
		hover: h
	},
	facebook: {
		label: "Facebook",
		normal: o,
		hover: s
	},
	x: {
		label: "X",
		normal: f,
		hover: p
	}
}, T = b(function(i, o) {
	let s = C(42), c;
	s[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
		props: {},
		name: "SvSocialLink"
	}, s[0] = c) : c = s[0];
	let l = _(c), u;
	s[1] === i ? u = s[2] : (u = {
		props: i,
		name: "SvSocialLink"
	}, s[1] = i, s[2] = u);
	let d = _(u), f, p, m, h, b;
	if (s[3] !== d) {
		let { network: e, href: t, className: n, sx: r, "aria-label": i, ...a } = d;
		h = e, p = t, f = n, m = i, b = a, s[3] = d, s[4] = f, s[5] = p, s[6] = m, s[7] = h, s[8] = b;
	} else f = s[4], p = s[5], m = s[6], h = s[7], b = s[8];
	let T = w[h], E = T.normal, D = T.hover, O = m ?? T.label, k = `SvSocialLink-${h}`, A;
	s[9] !== f || s[10] !== k ? (A = v("SvSocialLink-root", k, f), s[9] = f, s[10] = k, s[11] = A) : A = s[11];
	let j;
	s[12] === h ? j = s[13] : (j = (t) => ({
		display: "inline-flex",
		position: "relative",
		width: 24,
		height: 24,
		flexShrink: 0,
		borderRadius: "4px",
		...e,
		"& .SvSocialLink-layer": {
			position: "absolute",
			inset: 0,
			display: "block",
			pointerEvents: "none"
		},
		"& .SvSocialLink-normal": {
			opacity: 1,
			"& .SvSocialLink-container": {
				position: "absolute",
				inset: 0,
				"& path": { fill: "var(--SvSidebar-back)" }
			}
		},
		"& .SvSocialLink-hover": { opacity: 0 },
		"&:hover .SvSocialLink-normal, &:focus-visible .SvSocialLink-normal": { opacity: 0 },
		"&:hover .SvSocialLink-hover, &:focus-visible .SvSocialLink-hover": { opacity: 1 },
		...h === "x" ? {
			"& .SvSocialLink-hover": {
				opacity: 0,
				filter: "invert(1)"
			},
			...t.applyStyles("dark", { "& .SvSocialLink-hover": {
				opacity: 0,
				filter: "none"
			} })
		} : {}
	}), s[12] = h, s[13] = j);
	let M;
	s[14] !== l.sx || s[15] !== i.sx || s[16] !== j ? (M = y(t, j, l.sx, i.sx), s[14] = l.sx, s[15] = i.sx, s[16] = j, s[17] = M) : M = s[17];
	let N;
	s[18] === Symbol.for("react.memo_cache_sentinel") ? (N = /* @__PURE__ */ x(n, {
		className: "SvSocialLink-container",
		focusable: "false"
	}), s[18] = N) : N = s[18];
	let P;
	s[19] === E ? P = s[20] : (P = E && /* @__PURE__ */ x(E, { focusable: "false" }), s[19] = E, s[20] = P);
	let F;
	s[21] === h ? F = s[22] : (F = h === "discord" && /* @__PURE__ */ x(g, {
		component: r,
		focusable: "false",
		width: 15.4286,
		height: 11.8075,
		sx: {
			position: "absolute",
			left: "17.86%",
			top: "25.375%"
		}
	}), s[21] = h, s[22] = F);
	let I;
	s[23] !== F || s[24] !== P ? (I = /* @__PURE__ */ S(g, {
		component: "span",
		"aria-hidden": "true",
		className: "SvSocialLink-layer SvSocialLink-normal",
		children: [
			N,
			P,
			F
		]
	}), s[23] = F, s[24] = P, s[25] = I) : I = s[25];
	let L;
	s[26] === D ? L = s[27] : (L = /* @__PURE__ */ x(D, { focusable: "false" }), s[26] = D, s[27] = L);
	let R;
	s[28] === h ? R = s[29] : (R = h === "discord" && /* @__PURE__ */ x(g, {
		component: a,
		focusable: "false",
		width: 15.4286,
		height: 11.8075,
		sx: {
			position: "absolute",
			left: "17.86%",
			top: "25.375%"
		}
	}), s[28] = h, s[29] = R);
	let z;
	s[30] !== L || s[31] !== R ? (z = /* @__PURE__ */ S(g, {
		component: "span",
		"aria-hidden": "true",
		className: "SvSocialLink-layer SvSocialLink-hover",
		children: [L, R]
	}), s[30] = L, s[31] = R, s[32] = z) : z = s[32];
	let B;
	return s[33] !== p || s[34] !== b || s[35] !== o || s[36] !== I || s[37] !== z || s[38] !== O || s[39] !== A || s[40] !== M ? (B = /* @__PURE__ */ S(g, {
		...b,
		component: "a",
		ref: o,
		href: p,
		"aria-label": O,
		className: A,
		sx: M,
		children: [I, z]
	}), s[33] = p, s[34] = b, s[35] = o, s[36] = I, s[37] = z, s[38] = O, s[39] = A, s[40] = M, s[41] = B) : B = s[41], B;
});
export { T as SvSocialLink };

//# sourceMappingURL=sv-social-link.js.map