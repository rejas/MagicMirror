import path from "node:path";
import Log from "../../../js/logger.mjs";
import { loadConfig } from "../../../js/utils.mjs";

describe("grid config validation", () => {
	const warningsFor = (configFile) => {
		global.root_path = path.resolve(import.meta.dirname, "../../..");
		global.configuration_file = configFile;
		const warn = vi.spyOn(Log, "warn").mockImplementation(() => {});
		loadConfig();
		return warn.mock.calls.join("\n");
	};

	afterEach(() => {
		delete global.configuration_file;
	});

	it("warns about an invalid area and about grid combined with position, but not about valid areas", () => {
		const warnings = warningsFor("tests/configs/modules/grid.js");

		expect(warnings).toContain("uses invalid grid area: \"clock-area\"");
		expect(warnings).toContain("has both \"position\" and \"grid\"");
		expect(warnings.match(/invalid grid area/g)).toHaveLength(1);
	});
});
