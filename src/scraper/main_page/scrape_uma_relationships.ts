import type { Page } from "playwright";
import type { RelationshipEntry } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { getElementDescription } from "../helpers/get_element_description.js";
import printReportError from "../helpers/print_report_error.js";

export async function scrapeUmaRelationships(page: Page): Promise<Result<RelationshipEntry[], Error>> {
    try {
        const hasSection = await page.locator("div:has(h2#Relationships)").locator(`//div[h2[@id='Relationships']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/main_page/scrapeUmaRelationships.ts", "warning", page.url(), "section not found", "section_not_found");
        }

        const relationshipsList = page.locator(SELECTORS.relationshipsItems).first();
        const listElements = await relationshipsList.locator("li").all();

        const entries: RelationshipEntry[] = [];

        for (const element of listElements) {
            let characterName = [];

            const relationshipData = await getElementDescription(element);

            if (!(await element.locator("> b").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime }))) {
                continue;
            }
            characterName = (await element.locator("> b").allTextContents())!;

            entries.push({ characterName, facts: relationshipData });
        }
        if (entries.length === 0) {
            throw new ReportError("empty section", "src/scraper/main_page/scrapeUmaRelationships.ts", "warning", page.url(), "entries length was 0", "empty_section");
        }

        return ok(entries);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeUmaRelationships", page.url(), err, "scrape_generic");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeUmaRelationships", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}
