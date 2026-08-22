import type { Page } from "playwright";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function getRacesContents(page: Page) {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/races`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

    await changeGametoraServer(page, 0);

    const divsContainer = page.getByText("Race List").locator(":scope + div + div > div > div");

    const contents = await divsContainer.allTextContents();

    return contents;
}
