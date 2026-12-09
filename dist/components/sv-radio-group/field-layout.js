import { svTypography as e } from "../../theme/typography.js";
import { mergeSx as t } from "merge-sx";
import { forwardRef as n } from "react";
import { jsx as r } from "react/jsx-runtime";
import i from "@mui/material/FormControl";
import a from "@mui/material/FormHelperText";
import { c as o } from "react/compiler-runtime";
import s from "@mui/material/FormLabel";
// src/components/sv-radio-group/field-layout.tsx
var c = {
	gap: "4px",
	minWidth: 0,
	color: "text.primary",
	fontFamily: "fontFamily"
}, l = (t) => ({
	...e(t, "svBody2Medium"),
	color: "text.primary",
	"&.Mui-focused:not(.Mui-error):not(.Mui-disabled)": { color: "secondary.main" },
	"&.Mui-disabled": { color: "text.secondary" }
}), u = (t) => ({
	margin: 0,
	...e(t, "svBody1"),
	"&.Mui-disabled": { color: "text.secondary" }
}), d = n(function(e, n) {
	let a = o(9), s, l;
	a[0] === e ? (s = a[1], l = a[2]) : ({sx: l, ...s} = e, a[0] = e, a[1] = s, a[2] = l);
	let u;
	a[3] === l ? u = a[4] : (u = t(c, l), a[3] = l, a[4] = u);
	let d;
	return a[5] !== s || a[6] !== n || a[7] !== u ? (d = /* @__PURE__ */ r(i, {
		...s,
		ref: n,
		sx: u
	}), a[5] = s, a[6] = n, a[7] = u, a[8] = d) : d = a[8], d;
}), f = n(function(e, n) {
	let i = o(9), a, c;
	i[0] === e ? (a = i[1], c = i[2]) : ({sx: c, ...a} = e, i[0] = e, i[1] = a, i[2] = c);
	let u;
	i[3] === c ? u = i[4] : (u = t(l, c), i[3] = c, i[4] = u);
	let d;
	return i[5] !== a || i[6] !== n || i[7] !== u ? (d = /* @__PURE__ */ r(s, {
		...a,
		ref: n,
		sx: u
	}), i[5] = a, i[6] = n, i[7] = u, i[8] = d) : d = i[8], d;
}), p = n(function(e, n) {
	let i = o(9), s, c;
	i[0] === e ? (s = i[1], c = i[2]) : ({sx: c, ...s} = e, i[0] = e, i[1] = s, i[2] = c);
	let l;
	i[3] === c ? l = i[4] : (l = t(u, c), i[3] = c, i[4] = l);
	let d;
	return i[5] !== s || i[6] !== n || i[7] !== l ? (d = /* @__PURE__ */ r(a, {
		...s,
		ref: n,
		sx: l
	}), i[5] = s, i[6] = n, i[7] = l, i[8] = d) : d = i[8], d;
});
export { p as FieldHelp, f as FieldLabel, d as FieldRoot };

//# sourceMappingURL=field-layout.js.map