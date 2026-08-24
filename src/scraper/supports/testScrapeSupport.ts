import { chromium } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { getSupportData } from "../supports/getSupportData.js";

export async function testScrapeSupport(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    await changeGametoraServer(page, 0);

    const a = await getSupportData(page, "/umamusume/supports/30098-haru-urara");

    console.log(a)

    await browser.close();
}
