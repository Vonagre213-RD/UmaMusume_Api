import type { Page } from "playwright";
import { add_error_to_report } from "../../variables/report.js";
import { SELECTORS } from "../../variables/globals.js";
import { error, ok, parseError, type Result } from "../../types/result.js";


export default async function scrape_categories(page: Page): Promise<Result<string[] | null, Error>> {

    try {
        const ul_element = page.locator(SELECTORS.categories_items).first()
        const categories = await ul_element.locator("li").allTextContents()

        if (categories.length === 0) {
            return ok(null)
        }

        return ok(categories)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_categories.ts", page.url(), error(err))
            return error(err)
        }
        add_error_to_report("error", "uma_page/scrape_categories.ts", page.url(), error(parseError(err)))
        return error(parseError(err))

    }
}

