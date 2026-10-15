import type { Page } from "playwright";
import type { Biography_Entry, Wikitable_Entry } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export async function scrapeBiography(page: Page): Promise<Result<Biography_Entry, Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Biography)").locator(`//div[h2[@id='Biography']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/main_page/scrapeBiography.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		let quote: string | null = null;
		let paragraphs: string[] | null = null;
		let entries: Wikitable_Entry[] | null = null;

		if (await page.locator("blockquote").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
			quote = await page.locator("blockquote").innerText();
		}

		if (await page.locator(SELECTORS.backgroundParagraphs).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
			paragraphs = (await page.locator(SELECTORS.backgroundParagraphs).allTextContents()).map((p) => p.replaceAll(REGEX.selectBracketsAndTextInside, "")).map((p) => p.replaceAll(/\n/g, ""));
		}

		const wikitableRows = await page.locator(SELECTORS.biographyWikitables).first().locator("tr").all();

		if (await page.locator(SELECTORS.biographyWikitables).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
			entries = [];

			for (const [index, entry] of wikitableRows.entries()) {
				try {
					const traitElement = entry.locator("th");
					let trait = "";

					if (await traitElement.isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
						trait = await traitElement.innerText();
					}

					const description = [await entry.locator("td").innerText()];

					if (trait === "") {
						entries[index - 1]?.description.push(...description);
						continue;
					}

					entries.push({ trait, description });
				} catch (err) {
					if (err instanceof ReportError) {
						printReportError(err);
						addReportErrorToReport(err);
						return error(err);
					}
					if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/scraper/scrapeBiography.ts", page.url(), err, "scrape_generic");
						return error(err);
					}
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scraper/scrapeBiography.ts", page.url(), Error(String(err)), "scrape_generic");
					return error(parseError(err));
				}
			}
		}

		if (!(await page.locator(SELECTORS.extraInfoParagraphs).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime }))) {
			return ok({
				quote: quote,
				background: paragraphs,
				wikitable: entries,
				introduction: null
			});
		}
		const title = await page.locator(SELECTORS.wikitableSiblings).nth(0).innerText();
		const description = await page.locator(SELECTORS.extraInfoParagraphs).allInnerTexts();

		const biography: Biography_Entry = {
			quote: quote,
			background: paragraphs,
			wikitable: entries,
			introduction: {
				franchise: title,
				description
			}
		};
		return ok(biography);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/scraper/scrapeBiography.ts", page.url(), err, "scrape_generic");
			return error(err);
		}

addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scraper/scrapeBiography.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}
