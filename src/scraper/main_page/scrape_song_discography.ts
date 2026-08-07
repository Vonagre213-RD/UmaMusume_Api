import type { Page } from "playwright";
import type { SongDiscographyEntry } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function scrapeSongDiscography(page: Page): Promise<Result<SongDiscographyEntry[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Song_Discography)").locator(`${SELECTORS.sectionHasContent}[@id='Song_Discography']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeSongDiscography.ts', 'warning', page.url(), "section not found")
        }

        const discographyTable = page.locator(SELECTORS.songDiscographyTable)
        const tableBodyRows = await discographyTable.locator("tr").all()
        const discographyEntries: SongDiscographyEntry[] = []

        for (const row of tableBodyRows) {

            const inner_text = await row.locator("td").allTextContents()
            const songName = inner_text[0]!
            const album = [inner_text[1]!]
            let type = inner_text[2]!

            if (type) {
                type = type.replaceAll("\n", "")
            }
            if (inner_text.length < 3) {

                discographyEntries[discographyEntries.length - 1]?.album.push(songName)

                continue
            }
            discographyEntries.push({ songName, album, type })
        }

        if (discographyEntries.length === 0) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeSongDiscography.ts', 'warning', page.url(), "discographyEntries length was 0")
        }

        return ok(discographyEntries)

    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeSongDiscography.ts", page.url(), err)
            return error(err)
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeSongDiscography.ts", page.url(), Error(String(err)))
        return error(parseError(err))
    }


}
