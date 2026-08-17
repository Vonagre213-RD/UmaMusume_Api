import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseRetirementAndBreedingCareer(page: Page): Promise<Result<string[], Error>> {
    try {
        const hasSection = await page.locator("div:has(h2#Retirement_\\&_Breeding_Career)").locator(`//div[h2[@id='Retirement_&_Breeding_Career']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/irl_page/scrape_horse_retirement_breeding_career.ts", "warning", page.url(), "section not found");
        }

        const hasInformation = await page.locator(SELECTORS.retirementBreedingCareerInformation).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasInformation) {
            throw new ReportError("section not found", "src/scraper/irl_page/scrape_horse_retirement_breeding_career.ts", "warning", page.url(), "retirement and breeding career has no information");
        }

        const rawTexts = await page.locator(SELECTORS.retirement_and_breedingCareerParagraphs).allTextContents();

        const sanitizedTexts = rawTexts.map((t) => t.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", ""));

        return ok(sanitizedTexts);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseBreedingCareer.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseBreedingCareer.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}
