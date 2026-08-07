import type { Page } from "playwright";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeExternalLinks(page: Page): Promise<Result<string[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#External_Links)").locator(`${SELECTORS.sectionHasContent}[@id='External_Links']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeExternalLinks.ts', 'warning', page.url(), "section not found")
        }

        let ulElement = page.locator(SELECTORS.externalLinksItems)

        if (page.url().includes('IRL')) {
            ulElement = page.locator(SELECTORS.irlReferencesList)
        }
        const links = await ulElement.locator(SELECTORS.referenceText).allTextContents()

        if (links.length === 0) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeExternalLinks.ts', 'warning', page.url(), "links length was 0")
        }

        return ok(links)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeExternalLinks.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeExternalLinks.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}

