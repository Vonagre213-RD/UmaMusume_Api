import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function activateShowIds(page: Page): Promise<void> {
	const showIdsButton = page.locator("button.sc-c10c57af-0.hdZwcN");

	await showIdsButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	await showIdsButton.click({ button: "left" });

	await page.locator("label:has(#showIdCheckbox)").click();

	await page.keyboard.press("Escape");
}
