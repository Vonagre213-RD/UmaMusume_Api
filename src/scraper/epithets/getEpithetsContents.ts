import type { Page } from "playwright";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function getEpithetsContents(page: Page) {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/nicknames`,{waitUntil:"load", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime});

    await changeGametoraServer(page, 0);

    const divsContainer = page.getByText("Epithet List").locator(":scope + p + p + div + div > div > div");

    const contents = await divsContainer.allTextContents();

    return contents;
}

