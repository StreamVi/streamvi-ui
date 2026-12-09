// src/components/sv-plan-usage/plan-progress.ts
function e(e, t) {
	return !Number.isFinite(e) || !Number.isFinite(t) || t <= 0 ? 0 : Math.max(0, Math.min(100, e / t * 100));
}
export { e as planProgress };

//# sourceMappingURL=plan-progress.js.map