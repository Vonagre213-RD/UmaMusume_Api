import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeEventAppearances(page: Page): Promise<Result<string[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Event_Appearances)").locator(`//div[h2[@id='Event_Appearances']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/main_page/scrapeEventAppearances.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const ulElements = page.locator(SELECTORS.eventAppearancesItems);
		const liElements = ulElements.locator("> li");
		const texts = await liElements.allInnerTexts();

		if (texts.length === 0) {
			throw new ReportError("empty section", "src/scraper/main_page/scrapeEventAppearances.ts", "warning", page.url(), "texts length was 0", "empty_section");
		}

		return ok(texts);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/main_page/scrape_event_appearances.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/main_page/scrape_event_appearances.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
