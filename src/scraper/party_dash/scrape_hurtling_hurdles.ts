import type { Page } from "playwright";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";
import { type MainEventsStats, type BasicImageType, type HurtlingHurdles, type Items } from "../../types/models/party_dash/party_dash.js";
import { basicTableScrapper, getImage } from "./scrape_story.js";
import getImageUrlInBestQuality from "../helpers/get_img_url_in_best_quality.js";
import { SELECTORS, BASE_URL } from "../../variables/globals.js";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export async function scrapeHurtlingHurdles(page: Page): Promise<Result<HurtlingHurdles, Error>> {
    try {
        const eventUrl = "/Party_Dash:Hurtling_Hurdles"
        const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl)
        const items: Items[] = await getItems(page)
        const statsInfo = await getStatsInfo(page)

        return ok({
            ...mainEventBasicEsqueleton,
            items: items,
            description: "An event where you have to run and be the first to cross the goal, avoiding obstacles not only on the school's field, but also on the city.",
            icon: await getIcon(page) as BasicImageType,
            hurtlingHurdlesStats: statsInfo

        })
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_hurtling_hurdles.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_hurtling_hurdles.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}


async function getIcon(page: Page) {

    page.goto(`${BASE_URL}/Party_Dash`)

    const iconElement = page.locator(SELECTORS.hurtlingHurdlesIcon)


    const image = await getImage(page, iconElement)
    return image
}

async function getStatsInfo(page: Page) {

    const statsTableElement = page.locator("//div[h2[@id='Stats']]/following-sibling::table[1]")

    return await basicTableScrapper<MainEventsStats>(statsTableElement, "empty")


}
async function getItems(page: Page): Promise<Items[]> {

    const itemsTableElement = page.locator("//div[h2[@id='Items']]/following-sibling::table[1]")


    const list = await basicTableScrapper<{
        icon: BasicImageType,
        itemName: string,
        effect: string
    }>(itemsTableElement, "empty")

    return [...list]
}
