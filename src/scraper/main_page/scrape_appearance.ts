import type { Page } from "playwright";
import { SELECTORS } from "../../variables/globals.js";
import { error, parseError, ok, type Result } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export async function scrapeAppearance(page: Page): Promise<Result<string[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Appearance)").locator(`${SELECTORS.sectionHasContent}[@id='Appearance']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeAppearance.ts', 'warning', page.url(), "section not found")
        }


        const paragraphs = (await page.locator(SELECTORS.appearanceParagraphs).allInnerTexts()).map(p => p.replaceAll(/\n/g, ""))

        if (paragraphs.length === 0) {

            throw new ReportError('section not found', 'src/scraper/main_page/scrapeAppearance.ts', 'warning', page.url(), "paragraphs length was 0")
        }

        return ok(paragraphs)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/scraper/scrapeAppearance", page.url(), err)
            return error(err)
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scraper/scrapeAppearance", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}
