import { parseGridArea } from "../../../js/grid.mjs";

const size = { rows: 12, columns: 12 };

describe("parseGridArea", () => {
	it("normalizes rowStart / columnStart / rowEnd / columnEnd", () => {
		expect(parseGridArea("3/1 /  6/5", size)).toBe("3 / 1 / 6 / 5");
	});

	it("accepts an area reaching the last grid line", () => {
		expect(parseGridArea("1 / 1 / 13 / 13", size)).toBe("1 / 1 / 13 / 13");
	});

	it.each([
		["a named area", "clock-area"],
		["too few values", "1 / 1 / 2"],
		["a fraction", "1 / 1 / 2.5 / 2"],
		["a zero line", "0 / 1 / 2 / 2"],
		["an empty area", "2 / 1 / 2 / 2"],
		["a reversed area", "1 / 5 / 2 / 3"],
		["a row beyond the grid", "1 / 1 / 14 / 2"],
		["a column beyond the grid", "1 / 1 / 2 / 14"],
		["a non-string", 4]
	])("rejects %s", (_name, value) => {
		expect(parseGridArea(value, size)).toBeNull();
	});

	it("treats a quoted grid size as a number", () => {
		expect(parseGridArea("1 / 1 / 14 / 2", { rows: "12", columns: "12" })).toBeNull();
	});

	it("checks against the configured grid size", () => {
		expect(parseGridArea("1 / 1 / 25 / 7", { rows: 24, columns: 6 })).toBe("1 / 1 / 25 / 7");
		expect(parseGridArea("1 / 1 / 2 / 8", { rows: 24, columns: 6 })).toBeNull();
	});
});
