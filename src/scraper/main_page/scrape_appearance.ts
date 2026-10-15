import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export async function scrapeAppearance(page: Page): Promise<Result<string[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Appearance)").locator(`//div[h2[@id='Appearance']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/main_page/scrapeAppearance.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const paragraphs = (await page.locator(SELECTORS.appearanceParagraphs).allInnerTexts()).map((p) => p.replaceAll(/\n/g, ""));

		if (paragraphs.length === 0) {
			throw new ReportError("empty section", "src/scraper/main_page/scrapeAppearance.ts", "warning", page.url(), "paragraphs length was 0", "empty_section");
		}

		return ok(paragraphs);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/scraper/scrapeAppearance", page.url(), err, "scrape_generic");
			return error(err);
		}

addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scraper/scrapeAppearance", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
