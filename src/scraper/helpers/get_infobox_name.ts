import type { Page } from "playwright";
import { SELECTORS } from "../../variables/globals.js";

export async function getInfoBoxName(page: Page): Promise<string | null> {
	const title = page.locator(SELECTORS.infoboxTitleRow).first();

	if ((await title.isVisible()) === false) {
		return null;
	}
	return (await title.innerText()).replaceAll('"', "");
}
