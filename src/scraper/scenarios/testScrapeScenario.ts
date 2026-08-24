import { chromium } from "playwright";
import { getScenarioData } from "./getScenarioData.js";
import { getScenariosContents } from "./getScenariosContents.js";

export async function testScrapeScenario(): Promise<void> {
	const browser = await chromium.launch({ headless: false });
	const context = await browser.newContext();
	const page = await context.newPage();

	const _names = await getScenariosContents(page);

	await getScenarioData(page, "Tracen-ken");
}
