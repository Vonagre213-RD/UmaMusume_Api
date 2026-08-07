import type { Page } from "playwright";
import type { NameInOtherLanguages } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function scrapeNameInOtherLanguages(page: Page): Promise<Result<NameInOtherLanguages[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Names_in_Other_Languages)").locator(`${SELECTORS.sectionHasContent}[@id='Names_in_Other_Languages']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrape_names_in_other_languages.ts', 'warning', page.url(), "section not found")
        }

        const discographyTable = page.locator(SELECTORS.namesInOtherLanguagesTable)
        const tableBodyRows = await discographyTable.locator("tr").all()
        const namesEntries: NameInOtherLanguages[] = []

        for (let i = 1; i < tableBodyRows.length; i++) {

            const rows = await tableBodyRows[i]!.locator("td").all()

            const language = (await rows[0]!.textContent())!.replaceAll("\n", "")
            const name = (await rows[1]!.textContent())!.replaceAll("\n", "")
            const meaning = (await rows[2]!.textContent())!.replaceAll("\n", "")
            const notes = (await rows[3]!.textContent())!.split("\n").filter(n => n !== "")

            if (language == null || name == null || meaning == null || notes == null) {
                continue
            }

            namesEntries.push({ language, name, meaning, notes })
        }

        if (namesEntries.length === 0) {

            throw new ReportError('section not found', 'src/scraper/main_page/scrape_names_in_other_languages.ts', 'warning', page.url(), "namesEntries length was 0")
        }

        return ok(namesEntries)
    }

    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeNameInOtherLanguages.ts", page.url(), err)
            return error(err)
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeNameInOtherLanguages.ts", page.url(), Error(String(err)))
        return error(parseError(err))
    }


}

