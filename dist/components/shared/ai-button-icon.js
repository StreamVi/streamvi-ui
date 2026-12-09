import e from "./assets/ai-icon-sparkles-disabled.js";
import t from "./assets/ai-icon-sparkles-hover.js";
import n from "./assets/ai-icon-sparkles.js";
import r from "./assets/ai-sparkles-disabled.js";
import i from "./assets/ai-sparkles-hover.js";
import a from "./assets/ai-sparkles.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/shared/ai-button-icon.tsx
function c({ circular: c = !1 }) {
	return /* @__PURE__ */ s("span", {
		className: "SvAiIcon-root",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ o(c ? e : r, {
				className: "SvAiIcon-disabled",
				style: {},
				focusable: "false"
			}),
			/* @__PURE__ */ o(c ? n : a, {
				className: "SvAiIcon-default",
				style: {},
				focusable: "false"
			}),
			/* @__PURE__ */ o(c ? t : i, {
				className: "SvAiIcon-hover",
				style: {},
				focusable: "false"
			})
		]
	});
}
export { c as AiButtonIcon };

//# sourceMappingURL=ai-button-icon.js.map