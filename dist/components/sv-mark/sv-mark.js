import e from "../shared/icons/video-library.js";
import { SvChip as t } from "../sv-chip/sv-chip.js";
import { markStyles as n } from "./sv-mark.styles.js";
import r from "@mui/material/Box";
import { useDefaultProps as i } from "@mui/material/DefaultPropsProvider";
import a from "clsx";
import { mergeSx as o } from "merge-sx";
import { forwardRef as s } from "react";
import { jsx as c } from "react/jsx-runtime";
import { c as l } from "react/compiler-runtime";
// src/components/sv-mark/sv-mark.tsx
var u = s(function(s, u) {
	let f = l(38), p;
	f[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
		props: {},
		name: "SvMark"
	}, f[0] = p) : p = f[0];
	let m = i(p), h;
	f[1] === s ? h = f[2] : (h = {
		props: s,
		name: "SvMark"
	}, f[1] = s, f[2] = h);
	let g = i(h), _, v, y, b;
	if (f[3] !== g) {
		let { label: e, icon: t, platform: n, onClick: r, className: i, sx: a, ...o } = g;
		y = e, b = r, v = i, _ = o, f[3] = g, f[4] = _, f[5] = v, f[6] = y, f[7] = b;
	} else _ = f[4], v = f[5], y = f[6], b = f[7];
	let x;
	f[8] !== m || f[9] !== s ? (x = [s, m].find(d), f[8] = m, f[9] = s, f[10] = x) : x = f[10];
	let S = x, C = S?.icon, w = S?.platform, T = typeof b == "function", E = _["aria-pressed"], D = T && "SvMark-action", O;
	f[11] !== v || f[12] !== D ? (O = a("SvMark-root", D, v), f[11] = v, f[12] = D, f[13] = O) : O = f[13];
	let k = w ? "SvMark-platform" : "SvMark-icon", A;
	f[14] === k ? A = f[15] : (A = a("SvMark-media", k), f[14] = k, f[15] = A);
	let j;
	f[16] !== C || f[17] !== w ? (j = w ?? C ?? /* @__PURE__ */ c(e, {}), f[16] = C, f[17] = w, f[18] = j) : j = f[18];
	let M;
	f[19] !== A || f[20] !== j ? (M = /* @__PURE__ */ c(r, {
		component: "span",
		"aria-hidden": "true",
		className: A,
		children: j
	}), f[19] = A, f[20] = j, f[21] = M) : M = f[21];
	let N;
	f[22] === T ? N = f[23] : (N = (e) => n(e, T), f[22] = T, f[23] = N);
	let P;
	f[24] !== m.sx || f[25] !== s.sx || f[26] !== N ? (P = o(N, m.sx, s.sx), f[24] = m.sx, f[25] = s.sx, f[26] = N, f[27] = P) : P = f[27];
	let F;
	return f[28] !== T || f[29] !== _ || f[30] !== y || f[31] !== b || f[32] !== u || f[33] !== P || f[34] !== E || f[35] !== O || f[36] !== M ? (F = /* @__PURE__ */ c(t, {
		..._,
		ref: u,
		label: y,
		onClick: b,
		clickable: T,
		selected: !1,
		"aria-pressed": E,
		className: O,
		icon: M,
		sx: P
	}), f[28] = T, f[29] = _, f[30] = y, f[31] = b, f[32] = u, f[33] = P, f[34] = E, f[35] = O, f[36] = M, f[37] = F) : F = f[37], F;
});
function d(e) {
	return e.icon !== void 0 || e.platform !== void 0;
}
export { u as SvMark };

//# sourceMappingURL=sv-mark.js.map