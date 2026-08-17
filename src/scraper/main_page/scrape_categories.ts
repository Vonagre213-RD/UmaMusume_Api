import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeCategories(page: Page): Promise<Result<string[], Error>> {
    try {
        const hasSection = await page.locator(SELECTORS.categoriesItems).locator(`//div[h2[@id='catlinks']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/main_page/scrapeCategories.ts", "warning", page.url(), "section not found");
        }

        const ulElement = page.locator(SELECTORS.categoriesItems).first();
        const categories = await ulElement.locator("li").allTextContents();

        if (categories.length === 0) {
            throw new ReportError("section not found", "src/scraper/main_page/scrapeCategories.ts", "warning", page.url(), "categories length was 0");
        }

        return ok(categories);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeCategories.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeCategories.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}
