import * as fs from "node:fs/promises";
import { chromium } from "playwright";
import type { Character } from "../../types/models/character.js";
import { scrapeUmaInformation } from "../scrape_uma_information.js";

export async function testScrapeUma(uma_path: string, output_path: string): Promise<Character> {
	const browser = await chromium.launch({ headless: false });
	const page = await browser.newPage();

	const result = await scrapeUmaInformation(uma_path, page);
	const json = JSON.stringify(result, null, 2);
	await fs.writeFile(output_path, json);

	//    await browser.close()

	return result;
}
