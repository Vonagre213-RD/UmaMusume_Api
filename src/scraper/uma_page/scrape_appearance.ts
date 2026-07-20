import type { Page } from "playwright";
import { SELECTORS } from "../../variables/globals.js";
import { error, parseError, ok, type Result } from "../../types/result.js";
import { add_error_to_report } from "../../variables/report.js";


export async function scrape_appearance(page: Page): Promise<Result<string[] | null, Error>> {

    try {

        const paragraphs = (await page.locator(SELECTORS.character_appearance_paragraphs).allInnerTexts()).map(p => p.replaceAll(/\n/g, ""))

        if (paragraphs.length === 0) {
            return ok(null)
        }

        return ok(paragraphs)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "scraper/scrape_appearance", page.url(), error(err))
            return error(err)
        }

        add_error_to_report("error", "scraper/scrape_appearance", page.url(), error(parseError(err)))
        return error(parseError(err))

    }
}
