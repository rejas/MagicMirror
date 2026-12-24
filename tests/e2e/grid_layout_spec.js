import { expect } from "playwright/test";
import * as helpers from "./helpers/global-setup.mjs";

describe("Grid layout", () => {
	const errors = [];
	let page;

	const box = (selector) => page.locator(selector).boundingBox();

	beforeAll(async () => {
		await helpers.startApplication("tests/configs/modules/grid.js");
		await helpers.getDocument();
		page = helpers.getPage();
		page.on("pageerror", (error) => errors.push(error.message));
		await page.reload();
		await expect(page.locator(".placed .module-content")).toContainText("placed");
	});

	afterAll(async () => {
		await helpers.stopApplication();
	});

	it("places a module in the configured area of the configured grid", async () => {
		const grid = await box(".grid-layout");
		const cell = await page.locator(".grid-cell:has(.placed)").evaluate((element) => ({
			top: element.offsetTop,
			height: element.offsetHeight,
			area: element.style.gridArea
		}));

		expect(cell.area).toBe("3 / 2 / 5 / 4");
		expect(cell.top).toBeCloseTo(grid.height * 0.2, -1);
		expect(cell.height).toBeCloseTo(grid.height * 0.2, -1);
	});

	it("stacks modules which share an area, honoring their order", async () => {
		await expect(page.locator(".grid-cell:has(.first) .module")).toHaveCount(2);
		const first = await box(".module.first");
		const second = await box(".module.second");
		expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
	});

	it("keeps the columns equally wide with oversized content", async () => {
		const widths = await page.locator(".grid-layout").evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").map(Number.parseFloat));
		expect(widths).toHaveLength(4);
		expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(1);
	});

	it("does not display a module with an invalid area", async () => {
		await expect(page.locator(".module.invalid")).toHaveCount(0);
	});

	it("prefers position over grid", async () => {
		await expect(page.locator(".region.top.left .module.both")).toHaveCount(1);
		await expect(page.locator(".grid-layout .module.both")).toHaveCount(0);
	});

	it("can update, hide and show a grid module", async () => {
		await page.evaluate(() => {
			const module = globalThis.MM.getModules().find((m) => m.data.classes.startsWith("placed"));
			module.config.text = "updated";
			module.updateDom();
		});
		await expect(page.locator(".module.placed .module-content")).toContainText("updated");

		await page.evaluate(() => globalThis.MM.getModules().find((m) => m.data.classes.startsWith("placed")).hide(0));
		await expect(page.locator(".module.placed")).toHaveClass(/hidden/);

		await page.evaluate(() => globalThis.MM.getModules().find((m) => m.data.classes.startsWith("placed")).show(0));
		await expect(page.locator(".module.placed")).toHaveCSS("opacity", "1");
	});

	it("runs without page errors", () => {
		expect(errors).toEqual([]);
	});
});
