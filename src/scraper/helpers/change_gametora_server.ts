import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function changeGametoraServer(page: Page, server: number) {
	const ids = ["serverJaCheckbox", "serverKoCheckbox", "serverTwCheckbox", "serverEnCheckbox"];

	const displayServersButton = page.locator("span").filter({ hasText: "Server" }).first();
	await displayServersButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });

	const button = page.locator(`input#${ids[server]!}`).first();
	await button.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });
	await page.waitForLoadState("domcontentloaded", { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
}
