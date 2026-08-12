import type { Page } from "playwright";

export async function getInfoBoxName(page: Page): Promise<string | null> {

    const title = page.locator("tr:has(th.infobox-title)").first()

    if (await title.isVisible() == false) {
        return null
    }
    return (await title.innerText()).replaceAll('"', "")
}
