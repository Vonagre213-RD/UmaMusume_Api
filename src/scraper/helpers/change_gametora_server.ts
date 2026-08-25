import type { Page } from "playwright";
import { clamp } from "../../helpers/math_clamp.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function changeGametoraServer(page: Page, server: number): Promise<void> {
    const ids = ["serverJaCheckbox", "serverKoCheckbox", "serverTwCheckbox", "serverEnCheckbox"];

    const displayServersButton = page.locator("span").filter({ hasText: "Server" }).first();
    await displayServersButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });

    const button = page.locator(`input#${ids[clamp(0, ids.length - 1, server)]}`).first();
    await button.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    await page.waitForLoadState("load", { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
}
