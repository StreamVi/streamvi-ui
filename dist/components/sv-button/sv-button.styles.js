import { svTokens as e } from "../../theme/tokens.js";
import { svTypography as t } from "../../theme/typography.js";
import { aiButtonReducedMotion as n, aiButtonStyles as r } from "../shared/ai-button-shared.js";
import { buttonColors as i, buttonFocus as a, buttonReducedMotion as o, buttonSize as s } from "../shared/button-shared.js";
import { buttonClasses as c } from "@mui/material/Button";
// src/components/sv-button/sv-button.styles.ts
var l = 24 / Math.sin(Math.PI / 3), u = {
	position: "absolute",
	width: "1px",
	height: "1px",
	padding: 0,
	overflow: "hidden",
	clipPath: "inset(50%)",
	whiteSpace: "nowrap"
}, d = (e) => `color-mix(in srgb, ${e} 18%, transparent)`;
function f(f, p) {
	let m = (f.vars ?? f).palette, h = e(f), { appearance: g, variant: _, size: v, color: y = "primary", hasColor: b, loading: x, loadingMode: S, loadingPosition: C } = p, w = g !== "default" && g !== "success" && !b, T = _ === "text", E = s(v), { main: D, hover: O, contrast: k } = i(f, y), A = y === "inherit" ? m.action.hover : D, j, M = y === "inherit" ? m.action.selected : O, N = _ === "contained" && y === "success" ? m.common.white : k, P = N, F = D, I = O;
	if (w) {
		switch (g) {
			case "ai":
				A = M = m.background.paper, N = m.text.primary;
				break;
			case "secondary":
				A = `var(--SvButton-surface, ${h.surface})`, M = `var(--SvButton-surfaceHover, ${h.surfaceHover})`, N = m.text.primary;
				break;
			case "tooltip":
				A = M = "#fff", N = "#000";
				break;
			case "server":
			case "serverSecondary":
			case "nerf":
			case "nerfSecondary": {
				let e = g.startsWith("nerf"), t = g.endsWith("Secondary"), n = e ? h.green : h.accent, r = t ? e ? "#eff5f1" : "#f1eff5" : "#2f2f2f";
				j = r, A = `radial-gradient(ellipse 51.9% 203.571% at 51.9% 212.5%, ${n}, ${r})`, M = `radial-gradient(ellipse 61.9% 242.857% at 51.9% 212.5%, ${n}, ${r})`, N = t ? "#000" : "#fff";
			}
		}
		P = g === "tooltip" ? "rgba(0,0,0,0.7)" : N, F = N, I = P;
	}
	let L = x && S === "mui" && C === "center", R = _ === "contained" ? N : F, z = {
		fontFamily: f.typography.fontFamily ?? "Inter, sans-serif",
		textTransform: "none",
		...t(f, T ? "svButtonText" : "svBody1Medium"),
		borderRadius: "8px",
		boxSizing: "border-box",
		minWidth: 0,
		padding: `${(E - 24) / 2}px ${v === "small" ? 8 : 12}px`,
		position: "relative",
		isolation: "isolate",
		overflow: "hidden",
		"& .SvButton-label": {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center"
		},
		[`& .${c.startIcon}`]: {
			marginLeft: 0,
			marginRight: "6px"
		},
		[`& .${c.endIcon}`]: {
			marginRight: 0,
			marginLeft: "6px"
		},
		[`& .${c.icon} > :nth-of-type(1)`]: {
			fontSize: "16px",
			width: "16px",
			height: "16px"
		},
		[`&.${c.focusVisible}`]: a(f),
		[`&.${c.disabled}`]: { opacity: x ? 1 : .5 },
		[`& .${c.loadingIndicator}`]: L && y === "inherit" ? {} : { color: R }
	};
	if ((_ === "contained" || _ === "text") && Object.assign(z, {
		color: L ? "transparent" : R,
		background: _ === "contained" ? A : "transparent",
		"&:hover": {
			background: _ === "contained" ? M : "transparent",
			color: L ? "transparent" : _ === "contained" ? P : I
		},
		[`&.${c.disabled}`]: {
			opacity: x ? 1 : .5,
			color: L ? "transparent" : R,
			background: _ === "contained" ? A : "transparent"
		}
	}), T && Object.assign(z, {
		padding: 0,
		borderRadius: 0
	}), w && g === "secondary" && _ === "contained" && (z[`&.${c.disabled}`] = {
		opacity: 1,
		background: M,
		color: L ? "transparent" : N,
		...x ? {} : { [`& .SvButton-label, & .${c.icon}`]: { opacity: .5 } }
	}), S === "mui" && C !== "center") {
		let e = T ? 0 : v === "small" ? 8 : 12;
		z[`& .${c.loadingIndicator}`] = {
			color: R,
			...p.fullWidth ? {
				position: "relative",
				width: 0,
				left: C === "start" ? "-22px" : "6px",
				right: "auto",
				"& > *": { flexShrink: 0 }
			} : { [C === "start" ? "left" : "right"]: `${e}px` }
		};
	}
	if (g === "ai" && Object.assign(z, r(f, {
		loading: !!x,
		hideContent: !!L
	}), {
		height: "28px",
		whiteSpace: "nowrap",
		color: L ? "transparent" : m.text.primary,
		[`& .${c.loadingIndicator}`]: { color: m.text.primary }
	}), x && S === "stripes") {
		let e = g === "ai" ? d(h.accent) : w && (g.startsWith("server") || g.startsWith("nerf")) ? d(g.startsWith("nerf") ? h.green : h.accent) : T ? d(F) : y === "inherit" || w && g === "tooltip" ? d(R) : M, t = g === "ai" ? m.background.paper : j ?? A;
		Object.assign(z, {
			overflow: "hidden",
			[`&.${c.disabled}`]: {
				opacity: 1,
				color: g === "ai" ? m.text.primary : R,
				background: T ? "transparent" : t,
				boxShadow: "none",
				...g === "ai" && {
					"& .SvAiIcon-default": {
						display: "block",
						opacity: 1
					},
					"& .SvAiIcon-hover": {
						display: "block",
						opacity: 0
					},
					"& .SvAiIcon-disabled": { display: "none" }
				}
			},
			"&::before": {
				content: "\"\"",
				position: "absolute",
				inset: "0 auto 0 0",
				width: `calc(100% + ${l}px)`,
				height: "100%",
				zIndex: 0,
				pointerEvents: "none",
				backgroundImage: `repeating-linear-gradient(60deg, transparent 0 12px, var(--SvButton-loadingStripe, ${e}) 12px 24px)`,
				animation: "sv-button-stripes 1s linear infinite"
			},
			"@keyframes sv-button-stripes": { to: { transform: `translateX(-${l}px)` } },
			[`& .SvButton-label, & .${c.icon}`]: {
				position: "relative",
				zIndex: 1
			},
			[`& .${c.loadingIndicator}`]: {
				...u,
				color: g === "ai" ? m.text.primary : R
			}
		});
	}
	return z["@media (prefers-reduced-motion: reduce)"] = {
		...o,
		...g === "ai" ? n : {}
	}, z;
}
export { f as buttonStyles };

//# sourceMappingURL=sv-button.styles.js.map