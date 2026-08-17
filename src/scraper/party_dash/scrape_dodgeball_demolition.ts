import type { Page } from "playwright";
import type { BasicImageType, ballTypeEntry, DodgeballDemolition, MainEventsStats } from "../../types/models/party_dash/party_dash.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";

export async function scrapeDodgeballDemolition(page: Page): Promise<Result<DodgeballDemolition, Error>> {
	try {
		const eventUrl = "/Party_Dash:Dodgeball_Demolition";
		const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl);
		const ballTypes = await getBallTypes(page);
		const stats = await getStats(page);

		return ok({
			...mainEventBasicEsqueleton,
			description: "A battle royale-like game where you dodge the ball until you're the last one standing.",
			icon: (await getIcon(page)) as BasicImageType,
			BallTypes: ballTypes,
			stats
		});
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_dodgeball_demolition.ts", page.url(), err);
			return error(err);
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_dodgeball_demolition.ts", page.url(), Error(String(err)));
		return error(parseError(err));
	}
}

async function getIcon(page: Page) {
	page.goto(`${UMAMUSUME_WIKI_BASE_URL}/Party_Dash`);
	const iconElement = page.locator(SELECTORS.dodgeballDemolitionIcon);
	const image = await getImage(page, iconElement, UMAMUSUME_WIKI_BASE_URL, undefined, RESOURCESPATHS.party_dash.gamemodes);
	return image;
}

async function getBallTypes(page: Page) {
	const ballTypesTableElement = page.locator("//div[h2[@id='Ball_Types']]/following-sibling::table[1]");
	return await basicTableScrapper<ballTypeEntry>(ballTypesTableElement, "empty", undefined, undefined, undefined, RESOURCESPATHS.party_dash.gamemodes);
}

async function getStats(page: Page) {
	const statsTableElement = page.locator("//div[h2[@id='Stats']]/following-sibling::table[1]");
	return await basicTableScrapper<MainEventsStats>(statsTableElement, "empty");
}
