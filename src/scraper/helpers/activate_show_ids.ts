import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function activateShowIds(page: Page): Promise<void> {
	const showIdsButton = page.locator("button", { hasText: "More filters and settings" });

	await showIdsButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	await showIdsButton.click({ button: "left" });

	await page.locator("label", { hasText: "Show skill IDs" }).click();

	await page.keyboard.press("Escape");
}
