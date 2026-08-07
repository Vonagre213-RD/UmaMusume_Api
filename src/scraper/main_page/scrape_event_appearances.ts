import type { Page } from "playwright";
import { error, parseError, ok, type Result } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeEventAppearances(page: Page): Promise<Result<string[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Event_Appearances)").locator(`${SELECTORS.sectionHasContent}[@id='Event_Appearances']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeEventAppearances.ts', 'warning', page.url(), "section not found")
        }

        const ulElements = page.locator(SELECTORS.eventAppearancesItems)
        const liElements = ulElements.locator("> li")
        const texts = await liElements.allInnerTexts()

        if (texts.length === 0) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeEventAppearances.ts', 'warning', page.url(), "texts length was 0")
        }

        return ok(texts)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeEventAppearances.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeEventAppearances.ts", page.url(), Error(String(err)))
        return error(parseError(err))
    }
}
