import { useState as e } from "react";
import { c as t } from "react/compiler-runtime";
import n from "@mui/utils/useEnhancedEffect";
// src/components/shared/use-anchor-geometry.ts
function r(r, i) {
	let a = t(4), [o, s] = e(null), c, l;
	return a[0] !== i || a[1] !== r ? (c = () => {
		let e = r.current;
		if (!i || !e) return;
		let t = !0, n = () => {
			if (!t) return;
			let { width: n, height: r, left: i, top: a } = e.getBoundingClientRect();
			s((e) => e?.width === n && e.height === r && e.left === i && e.top === a ? e : {
				width: n,
				height: r,
				left: i,
				top: a
			});
		}, a = e.ownerDocument.defaultView, o = a?.ResizeObserver ? new a.ResizeObserver(n) : void 0;
		return o?.observe(e), a?.addEventListener("resize", n), n(), () => {
			t = !1, o?.disconnect(), a?.removeEventListener("resize", n);
		};
	}, l = [r, i], a[0] = i, a[1] = r, a[2] = c, a[3] = l) : (c = a[2], l = a[3]), n(c, l), o;
}
export { r as useAnchorGeometry };

//# sourceMappingURL=use-anchor-geometry.js.map