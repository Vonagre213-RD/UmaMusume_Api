import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseBackground(page: Page): Promise<Result<string[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Background)").locator(`//div[h2[@id='Background']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseBackground.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const rawTexts = await page.locator(SELECTORS.irl_backgroundParagraphs).allTextContents();

		const sanitizedTexts = rawTexts.map((t) => t.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", ""));

		return ok(sanitizedTexts);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseBackground.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseBackground.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
