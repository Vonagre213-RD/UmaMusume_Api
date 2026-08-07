import type { Page } from "playwright";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeHorseRetirementAndDeath(page: Page): Promise<Result<string[], Error>> {

    try {


        const hasSection = await page.locator("div:has(h2#Retirement_and_Death)").locator(`${SELECTORS.sectionHasContent}[@id='Retirement_and_Death']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })


        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseRetirementAndDeath.ts', 'warning', page.url(), "section not found")
        }

        const paragraphs = await page.locator(SELECTORS.retirementParagraphs).allTextContents()

        const sanitizedParagraphs = paragraphs.map(p => p.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", ""))

        return ok(sanitizedParagraphs)

    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRetirementAndDeath.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRetirementAndDeath.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }

}



