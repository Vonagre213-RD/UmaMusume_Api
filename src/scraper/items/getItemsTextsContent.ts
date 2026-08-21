import type { Page } from "playwright";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function getItemsTextsContent(page: Page) {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/items`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });
    const button = page.locator("#showIdCheckbox");

    await button.click({ button: "left", force: true });

    const itemsContainer = page.locator(".items_item_grid__ePskG > div");

    return await itemsContainer.allTextContents();
}
