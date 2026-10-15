
import { chromium } from "playwright";
import { GAMETORA_BASE_URL, } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export async function testScrapeTrainee(): Promise<void> {
	const browser = await chromium.launch({ headless: false });
	const page = await browser.newPage();

	await page.goto(`${GAMETORA_BASE_URL}/umamusume/characters`, { waitUntil: "domcontentloaded", timeout: 120000 });

	await changeGametoraServer(page, 0);

	await browser.close();
}
