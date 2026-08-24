import type { Page } from "playwright";
import type { BasicImageType, GourmetGauntlet, MainEventsStats } from "../../types/models/party_dash/party_dash.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { buildImageData, type RawDomImgData } from "../helpers/get_image.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";

export async function scrapeGourmetGauntlet(page: Page): Promise<Result<GourmetGauntlet, Error>> {
    try {
        const eventUrl = "/Party_Dash:Gourmet_Gauntlet";
        const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl);
        const specialDishes = await getSpecialDishes(page);
        const stats = await getStats(page);

        const result = {
            ...mainEventBasicEsqueleton,
            description: "An eating contest where you need to compete to see who eats the more, using combos and skills.",
            icon: (await getIcon(page)) as BasicImageType,
            specialDishes,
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
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_gourmet_gauntlet.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_gourmet_gauntlet.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

async function getIcon(page: Page): Promise<BasicImageType | null> {
    await page.goto(`${UMAMUSUME_WIKI_BASE_URL}/Party_Dash`);
    const iconElement = page.locator(SELECTORS.gourmetGauntletIcon);
    const image = await getImage(page, iconElement, UMAMUSUME_WIKI_BASE_URL, undefined, RESOURCESPATHS.party_dash.gamemodes);
    return image;
}

async function getSpecialDishes(page: Page): Promise<{ icon: BasicImageType; name: string; effect: string }[]> {
    const specialDishesTableElement = page.locator(SELECTORS.specialDishesTable);
    const rawDishes = await basicTableScrapper<{ icon: RawDomImgData; name: string; effect: string }>(specialDishesTableElement, "empty", ["icon", "name", "effect"], undefined, undefined, RESOURCESPATHS.party_dash.gamemodes);

    const dishes: { icon: BasicImageType; name: string; effect: string }[] = [];

    for (const raw of rawDishes) {
        const icon = await buildImageData(page, raw.icon, UMAMUSUME_WIKI_BASE_URL);
        if (!icon) {
            continue;
        }
        dishes.push({ icon, name: raw.name, effect: raw.effect });
    }

    return dishes;
}

async function getStats(page: Page): Promise<{ title: string; list: MainEventsStats[] }[]> {
    const stats: {
        title: string;
        list: MainEventsStats[];
    }[] = [];

    const servers = page.locator(SELECTORS.gourmetGauntletServers);

    const title = await servers.innerText();
    const serversStats: MainEventsStats[] = await basicTableScrapper<MainEventsStats>(servers.locator("+ table"), "empty");

    stats.push({
        title,
        list: serversStats
    });

    const eaters = page.locator(SELECTORS.gourmetGauntletEaters);

    const title2 = await eaters.innerText();
    const eaterStats: MainEventsStats[] = await basicTableScrapper<MainEventsStats>(eaters.locator("+ table"), "empty");

    stats.push({
        title: title2,
        list: eaterStats
    });

    return stats;
}
