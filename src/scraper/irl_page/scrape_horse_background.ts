import type { Page } from "playwright";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function scrapeHorseBackground(page: Page): Promise<Result<string[], Error>> {
    try {
        const hasSection = await page.locator("div:has(h2#Background)").locator(`${SELECTORS.sectionHasContent}[@id='Background']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseBackground.ts', 'warning', page.url(), "section not found")
        }

        const rawTexts = await page.locator(SELECTORS.irl_backgroundParagraphs).allTextContents()

        const sanitizedTexts = rawTexts.map(t => t.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", ""))

        return ok(sanitizedTexts)
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseBackground.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseBackground.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }


}
