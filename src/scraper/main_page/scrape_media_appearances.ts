import type { Page } from "playwright";
import type { MediaAppearanceEntry } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeMediaAppearances(page: Page): Promise<Result<MediaAppearanceEntry[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Media_Appearances)").locator(`//div[h2[@id='Media_Appearances']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/main_page/scrapeMediaAppearances.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const mediaAppearancesElements = await page.locator(SELECTORS.mediaAppearancesSections).all();

		const entries: MediaAppearanceEntry[] = [];

		for (const media of mediaAppearancesElements) {
			const appearances = await media.locator(SELECTORS.sectionListItems).allInnerTexts();
			const mediaName = await media.innerText();
			entries.push({ media: mediaName, appearances });
		}
		if (entries.length === 0) {
			throw new ReportError("empty section", "src/scraper/main_page/scrapeMediaAppearances.ts", "warning", page.url(), "entries length was 0", "empty_section");
		}

		return ok(entries);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeMediaAppearances.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeMediaAppearances.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
