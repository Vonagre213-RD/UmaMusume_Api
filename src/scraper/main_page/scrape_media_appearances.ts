import type { Page } from "playwright";
import { SELECTORS } from "../../variables/globals.js";
import type { MediaAppearanceEntry } from "../../types/models/character.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeMediaAppearances(page: Page): Promise<Result<MediaAppearanceEntry[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Media_Appearances)").locator(`${SELECTORS.sectionHasContent}[@id='Media_Appearances']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeMediaAppearances.ts', 'warning', page.url(), "section not found")
        }

        const mediaAppearancesElements = await page.locator(SELECTORS.mediaAppearancesSections).all()

        const entries: MediaAppearanceEntry[] = []

        for (const media of mediaAppearancesElements) {

            const appearances = await media.locator(SELECTORS.sectionListItems).allInnerTexts()
            const mediaName = await media.innerText()
            entries.push({ media: mediaName, appearances })

        }
        if (entries.length === 0) {

            throw new ReportError('section not found', 'src/scraper/main_page/scrapeMediaAppearances.ts', 'warning', page.url(), "entries length was 0")
        }

        return ok(entries)
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {

            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeMediaAppearances.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeMediaAppearances.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}
