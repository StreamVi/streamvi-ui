// src/components/shared/first-grapheme.ts
var e = new Intl.Segmenter(void 0, { granularity: "grapheme" });
function t(t) {
	return e.segment(t)[Symbol.iterator]().next().value?.segment ?? "";
}
export { t as firstGrapheme };

//# sourceMappingURL=first-grapheme.js.map