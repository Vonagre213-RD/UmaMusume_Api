import type { Page } from "playwright";
import { error, parseError, ok, type Result } from "../../types/result.js";
import { add_error_to_report } from "../../variables/report.js";
import { SELECTORS } from "../../variables/globals.js";


export default async function scrape_event_appearances(page: Page): Promise<Result<string[] | null, Error>> {

    try {
        const ul_elements = page.locator(SELECTORS.event_appearances_items)
        const li_elements = ul_elements.locator("> li")
        const texts = await li_elements.allInnerTexts()

        if (texts.length === 0) {
            return ok(null)
        }

        return ok(texts)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_event_appearances.ts", page.url(), error(err))
            return error(err)
        }
        add_error_to_report("error", "uma_page/scrape_event_appearances.ts", page.url(), error(parseError(err)))
        return error(parseError(err))
    }
}
