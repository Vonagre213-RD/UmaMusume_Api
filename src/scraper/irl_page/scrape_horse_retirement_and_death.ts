import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseRetirementAndDeath(page: Page): Promise<Result<string[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Retirement_and_Death)").locator(`//div[h2[@id='Retirement_and_Death']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseRetirementAndDeath.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const paragraphs = await page.locator(SELECTORS.retirementParagraphs).allTextContents();

		const sanitizedParagraphs = paragraphs.map((p) => p.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", ""));

		return ok(sanitizedParagraphs);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRetirementAndDeath.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRetirementAndDeath.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
