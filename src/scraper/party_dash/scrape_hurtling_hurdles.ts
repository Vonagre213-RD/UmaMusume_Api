import type { Page } from "playwright";
import type { BasicImageType, HurtlingHurdles, Items, MainEventsStats } from "../../types/models/party_dash/party_dash.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { buildImageData, getImage, type RawDomImgData } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";

export async function scrapeHurtlingHurdles(page: Page): Promise<Result<HurtlingHurdles, Error>> {
    try {
        const eventUrl = "/Party_Dash:Hurtling_Hurdles";
        const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl);
        const items: Items[] = await getItems(page);
        const statsInfo = await getStatsInfo(page);

        const result = {
            ...mainEventBasicEsqueleton,
            items: items,
            description: "An event where you have to run and be the first to cross the goal, avoiding obstacles not only on the school's field, but also on the city.",
            icon: (await getIcon(page)) as BasicImageType,
            hurtlingHurdlesStats: statsInfo
        };
        return ok(result);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_hurtling_hurdles.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_hurtling_hurdles.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}

async function getIcon(page: Page): Promise<BasicImageType | null> {
    await page.goto(`${UMAMUSUME_WIKI_BASE_URL}/Party_Dash`);

    const iconElement = page.locator(SELECTORS.hurtlingHurdlesIcon);

    const image = await getImage(iconElement, undefined, RESOURCESPATHS.party_dash.gamemodes);
    return image;
}

async function getStatsInfo(page: Page): Promise<MainEventsStats[]> {
    const statsTableElement = page.locator(SELECTORS.mainEventsStatsTable);

    return await basicTableScrapper<MainEventsStats>(statsTableElement, "empty");
}
async function getItems(page: Page): Promise<Items[]> {
    const itemsTableElement = page.locator(SELECTORS.mainEventsItemsTable);

    const rawList = await basicTableScrapper<{ icon: RawDomImgData; itemName: string; effect: string }>(itemsTableElement, "empty", undefined, undefined, undefined, RESOURCESPATHS.party_dash.gamemodes);

    const list: Items[] = [];

    for (const raw of rawList) {
        const icon = await buildImageData(raw.icon);
        if (!icon) continue;
        list.push({ icon, itemName: raw.itemName, effect: raw.effect });
    }

    return list;
}
