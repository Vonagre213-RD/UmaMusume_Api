import type { Page } from "playwright";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseNameOrigin(page: Page): Promise<Result<string, Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Name_Origin)").locator(`//div[h2[@id='Name_Origin']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseNameOrigin.ts", "warning", page.url(), "section not found", "section_not_found");
		}
		const hasText = await page.locator(SELECTORS.nameOriginParagraph).isVisible();
		if (!hasText) {
			throw new ReportError("section found but has not text", "src/scraper/irl_page/scrapeHorseNameOrigin.ts", "warning", page.url(), "section not found", "empty_section");
		}

		const nameOrigin = (await page.locator(SELECTORS.nameOriginParagraph).textContent())!.replaceAll(REGEX.selectBracketsAndTextInside, "").replaceAll("\n", "");
		return ok(nameOrigin);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrape_horse_name_origin.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrape_horse_name_origin.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
