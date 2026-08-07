import type { Page } from "playwright";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function scrapeHorseHonors(page: Page): Promise<Result<string[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Honors)").locator(`${SELECTORS.sectionHasContent}[@id='Honors']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseHonors.ts', 'warning', page.url(), "section not found")
        }

        const listElements =  page.locator(SELECTORS.horseHonorsItems)

        const listElementsContents = await listElements.allTextContents()


        return ok(listElementsContents)
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseHonors.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseHonors.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }


}
