import { forwardRef as e } from "react";
import { jsx as t } from "react/jsx-runtime";
import n from "@mui/material/Fade";
import r from "@mui/material/Slide";
// src/components/sv-dialog/dialog-transition.tsx
var i = e(function({ mobile: e = !1, direction: i = "up", children: a, in: o, onEnter: s, onEntering: c, onEntered: l, onExit: u, onExiting: d, onExited: f, timeout: p, appear: m, ...h }, g) {
	let _ = {
		onEnter: s,
		onEntering: c,
		onEntered: l,
		onExit: u,
		onExiting: d,
		onExited: f
	};
	return /* @__PURE__ */ t(r, {
		...h,
		ref: g,
		direction: i,
		in: !e || o,
		timeout: e ? p : 0,
		appear: e ? m : !1,
		...e ? _ : {},
		children: /* @__PURE__ */ t(n, {
			...h,
			in: e ? !0 : o,
			timeout: e ? 0 : p,
			appear: !e && m,
			...e ? {} : _,
			children: a
		})
	});
});
export { i as DialogTransition };

//# sourceMappingURL=dialog-transition.js.map