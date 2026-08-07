import type { Page } from "playwright";
import { getElementDescription } from "../helpers/get_element_description.js";
import type { TriviaEntry } from "../../types/models/character.js"
import { error, ok, parseError, type Result } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export async function scrapeTrivia(page: Page): Promise<Result<TriviaEntry[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Trivia)").locator(`${SELECTORS.sectionHasContent}[@id='Trivia']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeTrivia.ts', 'warning', page.url(), "section not found")
        }

        const ulElement = page.locator(SELECTORS.triviaItems)
        const liElements = await ulElement.locator("> li").all()
        const triviaEntries: TriviaEntry[] = []

        for (const li_element of liElements) {

            let data = await getElementDescription(li_element)

            if (data[0] == undefined) {
                continue
            }

            const description = data[0]

            let facts = null

            if (data.length > 1) {
                facts = data.slice(1)
            }
            triviaEntries.push({ description, facts })

        }
        if (triviaEntries.length === 0) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeTrivia.ts', 'warning', page.url(), "triviaEntries length was 0")
        }

        return ok(triviaEntries)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/main_page/scrapeTrivia.ts", page.url(), err)
            return error(err)
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/main_page/scrapeTrivia.ts", page.url(), Error(String(err)))
        return error(parseError(err))
    }
}
