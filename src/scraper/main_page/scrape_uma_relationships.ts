import type { Page } from "playwright";
import type { RelationshipEntry } from "../../types/models/character.js";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { getElementDescription } from "../helpers/get_element_description.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export async function scrapeUmaRelationships(page: Page): Promise<Result<RelationshipEntry[], Error>> {
    try {

        const hasSection = await page.locator("div:has(h2#Relationships)").locator(`${SELECTORS.sectionHasContent}[@id='Relationships']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeUmaRelationships.ts', 'warning', page.url(), "section not found")
        }

        const relationshipsList = page.locator(SELECTORS.relationshipsItems).first()
        const listElements = await relationshipsList.locator('li').all()

        const entries: RelationshipEntry[] = []

        for (const element of listElements) {

            let characterName = []
            let facts = null

            const relationshipData = await getElementDescription(element)
            const description = relationshipData[0]!

            if (!(await element.locator("> b").first().isVisible({ timeout: 5000 }))) {
                continue
            }

            if (relationshipData.length > 1) {
                facts = relationshipData.slice(1)
            }

            characterName = await element.locator("> b").allInnerTexts()

            entries.push({ characterName, description, facts })

        }
        if (entries.length === 0) {

            throw new ReportError('section not found', 'src/scraper/main_page/scrapeUmaRelationships.ts', 'warning', page.url(), "entries length was 0")
        }

        return ok(entries)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {

            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeUmaRelationships", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeUmaRelationships", page.url(), Error(String(err)))
        return error(parseError(err))
    }
}
