import { chromium } from "playwright";
import { getItemData } from "./getItemData.js";
import { getItemsTextsContent } from "./getItemsTextsContent.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function testScrapeItem() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

    await changeGametoraServer(page, 0);

    const content = await getItemsTextsContent(page);


    await getItemData(page, content[0]!);
}

