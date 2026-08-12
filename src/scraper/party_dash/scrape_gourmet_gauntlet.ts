import type { Page } from "playwright";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";
import { type MainEventsStats, type GourmetGauntlet, type BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { basicTableScrapper, getImage } from "./scrape_story.js";
import { SELECTORS, BASE_URL } from "../../variables/globals.js";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export async function scrapeGourmetGauntlet(page: Page): Promise<Result<GourmetGauntlet, Error>> {
    try {
        const eventUrl = "/Party_Dash:Gourmet_Gauntlet"
        const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl)
        const specialDishes = await getSpecialDishes(page)
        const stats = await getStats(page)

        return ok({
            ...mainEventBasicEsqueleton,
            description: "An eating contest where you need to compete to see who eats the more, using combos and skills.",
            icon: await getIcon(page) as BasicImageType,
            specialDishes,
            stats
        })
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_gourmet_gauntlet.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_gourmet_gauntlet.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}

async function getIcon(page: Page) {
    page.goto(`${BASE_URL}/Party_Dash`)
    const iconElement = page.locator(SELECTORS.gourmetGauntletIcon)
    const image = await getImage(page, iconElement)
    return image
}

async function getSpecialDishes(page: Page) {
    const specialDishesTableElement = page.locator(SELECTORS.specialDishesTable)
    const dishes = await basicTableScrapper<{ icon: BasicImageType, name: string, effect: string }>(specialDishesTableElement, "empty", ["icon", "name", "effect"])

    return [...dishes]
}

async function getStats(page: Page) {


    const stats: {
        title: string,
        list: MainEventsStats[]
    }[]
        = []

    const servers = page.locator(SELECTORS.gourmetGauntletServers)

    const title = await servers.innerText()
    const serversStats: MainEventsStats[] = await basicTableScrapper<MainEventsStats>(servers.locator("+ table"), "empty")


    stats.push({
        title,
        list: serversStats
    })


    const eaters = page.locator(SELECTORS.gourmetGauntletEaters)

    const title2 = await eaters.innerText()
    const eaterStats: MainEventsStats[] = await basicTableScrapper<MainEventsStats>(eaters.locator("+ table"), "empty")


    stats.push({
        title: title2,
        list: eaterStats
    })

    return stats

}
