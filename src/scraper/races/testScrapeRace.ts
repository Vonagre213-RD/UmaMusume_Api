import { chromium } from "playwright";
import { getRaceData } from "./getRaceData.js";
import { getRacesContents } from "./getRacesContents.js";

export async function testScrapeRace(): Promise<void> {
	const browser = await chromium.launch({ headless: false });
	const context = await browser.newContext();
	const page = await context.newPage();

	const contents = await getRacesContents(page);

	await getRaceData(page, contents![0]!);
}
