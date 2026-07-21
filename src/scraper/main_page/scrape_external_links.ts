import type { Page } from "playwright";
import { add_error_to_report } from "../../variables/report.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { SELECTORS } from "../../variables/globals.js";


export default async function scrape_external_links(page: Page): Promise<Result<string[] | null, Error>> {

    try {
        const ul_element = page.locator(SELECTORS.external_links_items)
        const links = await ul_element.locator(".reference-text").allTextContents()

        if (links.length === 0) {
            return ok(null)
        }

        return ok(links)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_external_links.ts", page.url(), error(err))
            return error(err)
        }
        add_error_to_report("error", "uma_page/scrape_external_links.ts", page.url(), error(parseError(err)))
        return error(parseError(err))

    }
}

