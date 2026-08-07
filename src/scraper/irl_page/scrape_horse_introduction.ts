import type { Page } from "playwright";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function scrapeHorseIntroduction(page: Page): Promise<Result<string, Error>> {
    try {
        const hasSection = await page.locator(SELECTORS.irlIntroductionParagraph).locator(`${SELECTORS.sectionHasContent}`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {

            const hasUnEstilizedIntroduction = await page.locator('blockquote').first().locator(SELECTORS.blockquoteFollowingParagraph).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

            if (hasUnEstilizedIntroduction) {

                const introduction = (await page.locator('blockquote').first().locator(SELECTORS.blockquoteFollowingParagraph).textContent())!.replaceAll('\n', '')

                return ok(introduction)
            }

            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseIntroduction.ts', 'warning', page.url(), "section not found")

        }

        const introduction = (await page.locator(SELECTORS.irlIntroductionParagraph).textContent())!.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", "")

        return ok(introduction)
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseIntroduction.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseIntroduction.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }


}
