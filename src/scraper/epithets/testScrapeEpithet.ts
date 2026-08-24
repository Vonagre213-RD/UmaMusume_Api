import { chromium } from "playwright";
import { getEpithetData } from "./getEpithetData.js";
import { getEpithetsContents } from "./getEpithetsContents.js";

export async function testScrapeEpithet(): Promise<void> {
	const browser = await chromium.launch({ headless: false });
	const context = await browser.newContext();
	const page = await context.newPage();

	const _contents = await getEpithetsContents(page);
	await getEpithetData(page, "地方観光Regional Tourist");
}
