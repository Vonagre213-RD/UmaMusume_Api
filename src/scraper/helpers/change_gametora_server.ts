import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function changeGametoraServer(page: Page) {
	const displayServersButton = page.locator("span").filter({ hasText: "Server" });
	await displayServersButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });
	const jpButton = page.locator("input#serverJaCheckbox").first();
	await jpButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });

	const nameLanguage = page.locator("input#eonCheckbox");
	await nameLanguage.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });
}
