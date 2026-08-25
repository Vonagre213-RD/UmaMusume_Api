import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";

export async function getItemsTextsContent(page: Page): Promise<string[]> {
	await page.goto(`${GAMETORA_BASE_URL}/umamusume/items`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });
	const button = page.locator("#showIdCheckbox");

	await button.click({ button: "left", force: true });

	const itemsContainer = page.locator(SELECTORS.itemsGridItems);

	return await itemsContainer.allTextContents();
}
