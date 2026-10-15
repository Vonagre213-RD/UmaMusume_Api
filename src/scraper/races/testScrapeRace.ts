import { chromium } from "playwright";

export async function testScrapeRace(): Promise<void> {
	const browser = await chromium.launch({ headless: false });
	const context = await browser.newContext();
	const _page = await context.newPage();

}
