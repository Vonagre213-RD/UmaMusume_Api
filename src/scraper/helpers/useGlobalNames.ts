import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function useGlobalNames(page: Page) {
    const nameLanguage = page!.locator("input#eonCheckbox");
    await nameLanguage.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });
}
