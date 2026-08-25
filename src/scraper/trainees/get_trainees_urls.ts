import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export default async function getTraineesUrls(page: Page) {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/characters`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await changeGametoraServer(page, 0);

    await new Promise((resolve) => setTimeout(resolve, 5000));
    const anchorElements = page.getByText("Playable Character List", { exact: true }).locator(SELECTORS.playableCharacterListLinks);

    const urls = await anchorElements.evaluateAll((elements) => elements.map((el) => el.getAttribute("href")));

    return urls.filter((url) => url !== null);
}
