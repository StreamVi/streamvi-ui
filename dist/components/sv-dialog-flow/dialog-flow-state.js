// src/components/sv-dialog-flow/dialog-flow-state.ts
function e(e, t, n = 0) {
	return {
		session: n,
		open: e,
		entries: [{
			key: 0,
			flow: 0,
			screen: t,
			kind: "dialog",
			open: !0,
			entered: !1,
			closingFlow: !1,
			closingHidden: !1
		}]
	};
}
function t(t, n) {
	if (n.type === "sync") return n.open ? e(!0, n.initialScreen, t.session + 1) : {
		...t,
		open: !1
	};
	if (n.session !== t.session) return t;
	if (n.type === "entered") return {
		...t,
		entries: t.entries.map((e) => e.key === n.key && e.open ? {
			...e,
			entered: !0
		} : e)
	};
	if (n.type === "exited") {
		let r = t.entries.find((e) => e.key === n.key);
		return !r || t.open && r.open ? t : t.open ? r.closingHidden ? t : {
			...t,
			entries: t.entries.filter((e) => r.closingFlow ? e.flow !== r.flow : e.key !== r.key)
		} : n.key === 0 ? e(!1, n.initialScreen, t.session) : t;
	}
	let r = t.entries.at(-1);
	return !t.open || !r || r.key !== n.source || t.entries.some((e) => !e.open) ? t : n.type === "push" ? {
		...t,
		entries: [...t.entries, {
			key: n.key,
			flow: n.independent ? n.key : r.flow,
			screen: n.screen,
			kind: n.independent ? "dialog" : "page",
			open: !0,
			entered: !1,
			closingFlow: !1,
			closingHidden: !1
		}]
	} : n.type === "back" && r.kind === "page" ? {
		...t,
		entries: t.entries.map((e) => e.key === r.key ? {
			...e,
			open: !1
		} : e)
	} : n.type === "close" && r.flow !== 0 ? {
		...t,
		entries: t.entries.map((e) => e.flow === r.flow ? {
			...e,
			open: !1,
			closingFlow: !0,
			closingHidden: e.key !== r.key
		} : e)
	} : t;
}
export { e as createFlowState, t as reduceFlow };

//# sourceMappingURL=dialog-flow-state.js.map