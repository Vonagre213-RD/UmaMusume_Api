import { chromium } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { getSupportData } from "../supports/getSupportData.js";

export async function testScrapeSupport() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    await changeGametoraServer(page, 0);

    await getSupportData(page, "/umamusume/supports/10049-fuji-kiseki");
}
