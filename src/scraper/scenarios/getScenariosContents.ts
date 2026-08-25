import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export async function getScenariosContents(page: Page): Promise<string[]> {
	await page.goto(`${GAMETORA_BASE_URL}/umamusume/scenarios`, { waitUntil: "load", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	await changeGametoraServer(page, 0);

	const scenariosContainer = page.getByText("Scenario List").locator(SELECTORS.scenarioListContainer);

	const scenariosNames = await scenariosContainer.locator(SELECTORS.scenarioItemNameColumn).allTextContents();

	return scenariosNames;
}
