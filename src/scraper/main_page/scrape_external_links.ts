import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeExternalLinks(page: Page): Promise<Result<string[], Error>> {
    try {
        let locator = page.locator("div:has(h2#External_Links)").locator(`//div[h2[@id='External_Links']]/following-sibling::*[not(h2)][1]`);

        if (page.url().includes("IRL")) {
            locator = page.locator("div:has(h2#References)").locator(`//div[h2[@id='References']]/following-sibling::*[not(h2)][1]`);
        }

        const hasSection = await locator.first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/main_page/scrapeExternalLinks.ts", "warning", page.url(), "section not found", "section_not_found");
        }

        let ulElement = page.locator(SELECTORS.externalLinksItems);

        if (page.url().includes("IRL")) {
            ulElement = page.locator(SELECTORS.irlReferencesList);
        }
        const links = await ulElement.locator(SELECTORS.referenceText).allTextContents();

        if (links.length === 0) {
            throw new ReportError("empty section", "src/scraper/main_page/scrapeExternalLinks.ts", "warning", page.url(), "links length was 0", "empty_section");
        }

        return ok(links);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/main_page/scrape_external_links.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/main_page/scrape_external_links.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}
