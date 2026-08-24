import type { Page } from "playwright";
import type { BasicImageType, BlazingBaskets, ballTypeEntry, ballTypeEntryRawExtractedData, MainEventsStats } from "../../types/models/party_dash/party_dash.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { buildImageData, type RawDomImgData, getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";

export async function scrapeBlazingBaskets(page: Page): Promise<Result<BlazingBaskets, Error>> {
    try {
        const eventUrl = "/Party_Dash:Blazing_Baskets";
        const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl);
        const fieldEffects = await getFieldEffects(page);
        const ballTypes = await getBallTypes(page);
        const stats = await getStats(page);

        const result = {
            ...mainEventBasicEsqueleton,
            description: "A four-person basketball game where you use court gimmicks and items to get the ball into the goal.",
            icon: (await getIcon(page)) as BasicImageType,
            fieldEffects,
            BallTypes: ballTypes,
            stats
        };
        return ok(result);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_blazing_baskets.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_blazing_baskets.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

async function getIcon(page: Page): Promise<BasicImageType | null> {
    await page.goto(`${UMAMUSUME_WIKI_BASE_URL}/Party_Dash`);
    const iconElement = page.locator(SELECTORS.blazingBasketsIcon);
    const image = await getImage(page, iconElement, UMAMUSUME_WIKI_BASE_URL, undefined, RESOURCESPATHS.party_dash.gamemodes);
    return image;
}

async function getFieldEffects(page: Page): Promise<{ name: string; effect: string }[]> {
    const fieldEffectsTableElement = page.locator("//div[h2[@id='Field_Effects']]/following-sibling::table[1]");
    return await basicTableScrapper<{ name: string; effect: string }>(fieldEffectsTableElement, "empty", ["name", "effect"]);
}

async function getBallTypes(page: Page): Promise<ballTypeEntry[]> {
	const ballTypesTableElement = page.locator("//div[h2[@id='Ball_Types']]/following-sibling::table[1]");
	const rawBallTypes = await basicTableScrapper<ballTypeEntryRawExtractedData>(ballTypesTableElement, "empty", undefined, undefined, undefined, RESOURCESPATHS.party_dash.gamemodes);

	const ballTypes: ballTypeEntry[] = [];

	for (const raw of rawBallTypes) {
		const texture = await buildImageData(page, raw.texture, UMAMUSUME_WIKI_BASE_URL);
		if (!texture) continue;
		ballTypes.push({ texture, BallType: raw.BallType, Effect: raw.Effect });
	}

	return ballTypes;
}

async function getStats(page: Page): Promise<MainEventsStats[]> {
    const statsTableElement = page.locator("//div[h2[@id='Stats']]/following-sibling::table[1]");
    return await basicTableScrapper<MainEventsStats>(statsTableElement, "empty");
}
