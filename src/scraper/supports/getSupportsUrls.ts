import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export default async function getSupportsUrls(page: Page) {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/supports`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await changeGametoraServer(page, 0);

    await page.getByText("Support Card List", { exact: true }).first().locator(":scope + div + div a").first().waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    const elements = page.getByText("Support Card List", { exact: true }).first().locator(":scope + div + div a");

    const urls = await elements.evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")).filter((a) => a !== ""));

    return urls;
}
