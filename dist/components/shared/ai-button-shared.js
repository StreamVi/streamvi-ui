// src/components/shared/ai-button-shared.ts
var e = {
	transition: "none",
	"&::after": { transition: "none" },
	"& .SvAiIcon-root > svg": { transition: "none" }
};
function t(e, { circular: t = !1, loading: n = !1, hideContent: r = !1 } = {}) {
	let i = (e.vars ?? e).palette, a = n ? i.text.primary : i.text.disabled, o = `linear-gradient(${t ? 130.9 : 165.3}deg, #6cd2ff 7.1429%, #a288e3 34.286%, #e89bdc 58.571%, #7183f6 78.571%)`, s = "0 2px var(--SvAi-blur) rgb(162 136 227 / var(--SvAi-glow)), inset 0 1px 1px rgb(255 255 255 / var(--SvAi-sheen))";
	return {
		"--SvAi-glow": "0.14",
		"--SvAi-blur": "7px",
		"--SvAi-sheen": "0.08",
		"--SvAi-border": "0.6",
		position: "relative",
		isolation: "isolate",
		overflow: "visible",
		border: 0,
		background: i.background.paper,
		boxShadow: s,
		transition: "box-shadow 180ms ease-out",
		"& .SvAiIcon-root": {
			position: "relative",
			display: "inline-flex",
			width: "16px",
			height: "16px",
			flexShrink: 0,
			"& > svg": { transition: "opacity 180ms ease-out" }
		},
		"& .SvAiIcon-default": {
			display: "block",
			opacity: 1
		},
		"& .SvAiIcon-hover": {
			display: "block",
			position: "absolute",
			inset: 0,
			opacity: 0
		},
		"& .SvAiIcon-disabled": {
			display: "none",
			width: "16px",
			height: "16px",
			"& path": { fill: "currentColor" }
		},
		"&::after": {
			content: "\"\"",
			position: "absolute",
			inset: 0,
			padding: "1px",
			borderRadius: "inherit",
			background: o,
			opacity: "var(--SvAi-border)",
			mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
			maskComposite: "exclude",
			pointerEvents: "none",
			transition: "opacity 180ms ease-out"
		},
		"&:not(.Mui-disabled):hover": {
			boxShadow: s,
			"--SvAi-glow": "0.28",
			"--SvAi-blur": "14px",
			"--SvAi-sheen": "0.16",
			"--SvAi-border": "0.95",
			background: i.background.paper,
			"& .SvAiIcon-default": { opacity: 0 },
			"& .SvAiIcon-hover": { opacity: 1 }
		},
		"&.Mui-disabled": {
			background: i.background.paper,
			color: r ? "transparent" : a,
			opacity: 1,
			boxShadow: "none",
			"&::after": {
				background: i.divider,
				opacity: 1
			},
			"& .SvAiIcon-default, & .SvAiIcon-hover": { display: "none" },
			"& .SvAiIcon-disabled": { display: "inline-flex" }
		}
	};
}
export { e as aiButtonReducedMotion, t as aiButtonStyles };

//# sourceMappingURL=ai-button-shared.js.map