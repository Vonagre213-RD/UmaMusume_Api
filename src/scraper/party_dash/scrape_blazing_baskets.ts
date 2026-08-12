import type { Page } from "playwright";
import { scrapeGamemodeBasicEsqueleton } from "./scrapeGamemodeBasicEsqueleton.js";
import { type MainEventsStats, type BasicImageType, type BlazingBaskets, type ballTypeEntry } from "../../types/models/party_dash/party_dash.js";
import { basicTableScrapper, getImage } from "./scrape_story.js";
import { SELECTORS, BASE_URL } from "../../variables/globals.js";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export async function scrapeBlazingBaskets(page: Page): Promise<Result<BlazingBaskets, Error>> {
    try {
        const eventUrl = "/Party_Dash:Blazing_Baskets"
        const mainEventBasicEsqueleton = await scrapeGamemodeBasicEsqueleton(page, eventUrl)
        const fieldEffects = await getFieldEffects(page)
        const ballTypes = await getBallTypes(page)
        const stats = await getStats(page)

        return ok({
            ...mainEventBasicEsqueleton,
            description: "A four-person basketball game where you use court gimmicks and items to get the ball into the goal.",
            icon: await getIcon(page) as BasicImageType,
            fieldEffects,
            BallTypes: ballTypes,
            stats
        })
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_blazing_baskets.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_blazing_baskets.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}

async function getIcon(page: Page) {
    page.goto(`${BASE_URL}/Party_Dash`)
    const iconElement = page.locator(SELECTORS.blazingBasketsIcon)
    const image = await getImage(page, iconElement)
    return image
}

async function getFieldEffects(page: Page) {
    const fieldEffectsTableElement = page.locator("//div[h2[@id='Field_Effects']]/following-sibling::table[1]")
    return await basicTableScrapper<{ name: string, effect: string }>(fieldEffectsTableElement, "empty", ["name", "effect"])
}

async function getBallTypes(page: Page) {
    const ballTypesTableElement = page.locator("//div[h2[@id='Ball_Types']]/following-sibling::table[1]")
    return await basicTableScrapper<ballTypeEntry>(ballTypesTableElement, "empty")
}

async function getStats(page: Page) {
    const statsTableElement = page.locator("//div[h2[@id='Stats']]/following-sibling::table[1]")
    return await basicTableScrapper<MainEventsStats>(statsTableElement, "empty")
}
