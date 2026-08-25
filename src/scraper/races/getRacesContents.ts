import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export async function getRacesContents(page: Page): Promise<string[]> {
	await page.goto(`${GAMETORA_BASE_URL}/umamusume/races`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

	await changeGametoraServer(page, 0);

	const divsContainer = page.getByText("Race List").locator(SELECTORS.raceListContainer);

	const contents = await divsContainer.allTextContents();

	return contents;
}
