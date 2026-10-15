import type { Locator, Page } from "playwright";
import type { HorseIrlRelationship } from "../../types/models/irl_page/horse_irl_relationship.js";
import type { HorseRelationshipEntry } from "../../types/models/irl_page/horse_relationship_entry.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseRelationships(page: Page): Promise<Result<HorseIrlRelationship[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Relationships)").locator(`//div[h2[@id='Relationships']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseRelationships.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const divElements = await page.locator(SELECTORS.horseRelationshipsList).all();

		const relationships: HorseIrlRelationship[] = [];

		for (const div of divElements) {
			const relationshipType = await div.innerText();

			const entries: HorseRelationshipEntry[] = [];
			const liElements = await div.locator(SELECTORS.relationshipSubItems).all();

			for (const li of liElements) {
				const relationship = await scrapeHorseRelationshipDescription(li);

				entries.push(relationship);
			}

			relationships.push({
				type: relationshipType,
				relationships: entries
			});
		}

		return ok(relationships);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRelationships.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRelationships.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}

async function scrapeHorseRelationshipDescription(entry: Locator): Promise<HorseRelationshipEntry> {
	const data: HorseRelationshipEntry = await entry.evaluate((element) => {
		let relationshipName: string = "";
		let relationshipType: string = "";
		const subRelationships = null;

		let fullText: string | string[] = "";

		Array.from(element!.childNodes).forEach((c) => {
			if (c.nodeType === c.TEXT_NODE) {
				fullText = fullText.concat(c.textContent!.replaceAll("\n", ""));
			}
			if (c.nodeName === "A") {
				fullText = fullText.concat(c.textContent!.replaceAll("\n", ""));
			}
		});

		fullText = fullText.split(" - ");
		relationshipName = fullText[0]!;
		relationshipType = fullText[1]!;

		return { name: relationshipName, relationshipType, subRelationships };
	});

	const hasSubElements = await entry.locator("ul").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	if (hasSubElements) {
		data.subRelationships = [];
		const subElements = await entry.locator("> ul").all();

		for (const sub_element of subElements) {
			const subLiElements = await sub_element.locator("> li").all();

			const subElementsData = await Promise.all(subLiElements.map((li) => scrapeHorseRelationshipDescription(li)));

			data.subRelationships.push(...subElementsData);
		}
	}
	return data;
}
