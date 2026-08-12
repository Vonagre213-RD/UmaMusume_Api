import type { Page } from "playwright";
import { scrapeHurtlingHurdles } from "./scrape_hurtling_hurdles.js";
import { scrapeBlazingBaskets } from "./scrape_blazing_baskets.js";
import { scrapeDodgeballDemolition } from "./scrape_dodgeball_demolition.js";
import { scrapeGourmetGauntlet } from "./scrape_gourmet_gauntlet.js";
import { basicTableScrapper, getImage } from "./scrape_story.js";
import type { BasicImageType, SlapdashGrandPrix } from "../../types/models/party_dash/party_dash.js";
import { BASE_URL, SELECTORS } from "../../variables/globals.js";
import { type Result, ok, error, parseError, isOk } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import chalk from "chalk";

export async function scrapeSlapdashGrandPrix(page: Page): Promise<Result<SlapdashGrandPrix, Error>> {
    try {
        await page.goto(`${BASE_URL}/Slapdash_Grand_Prix`)
        const introduction = await page.locator(SELECTORS.partyDashInfoFigure).innerText()
        const portrait = await getImage(page, page.locator("figure")) as BasicImageType
        const story = await page.locator(SELECTORS.slapdashStoryParagraphs).allTextContents()

        const description = await page.locator(SELECTORS.gameplayParagraph).innerText()
        const succesionOrder = await page.locator("ul").first().allTextContents()
        const shufflingModes = await page.locator("ul + p").innerText()

        const scoringSystem = await basicTableScrapper<{ placing: number, pointsGained: number }>(page.locator('.wikitable').nth(1), "empty")
        const endingRewards = await page.locator('.wikitable').nth(1).innerText()
        const individualAwards = await basicTableScrapper<{ award: string, pointsGained: string }>(page.locator('.wikitable').nth(2), "empty")

        console.log(chalk.cyan("[Main Event] Hurtling Hurdles"))
        const hurtlingHurdlesResult = await scrapeHurtlingHurdles(page)
        console.log(chalk.cyan("[Main Event] Blazing Baskets"))
        const blazingBasketsResult = await scrapeBlazingBaskets(page)
        console.log(chalk.cyan("[Main Event] Dodgeball Demolition"))
        const dodgeballDemolitionResult = await scrapeDodgeballDemolition(page)
        console.log(chalk.cyan("[Main Event] Gourmet Gauntlet"))
        const gourmetGauntletResult = await scrapeGourmetGauntlet(page)

        return ok({
            introduction,
            story,
            portrait,
            gameplay: {
                description,
                succesionOrder,
                shufflingModes,
                scoringSystem,
                endingRewards,
                individualAwards
            },
            mainEvents: {
                hurtlingHurdles: isOk(hurtlingHurdlesResult) ? hurtlingHurdlesResult.value : null,
                blazingBaskets: isOk(blazingBasketsResult) ? blazingBasketsResult.value : null,
                dodgeballDemolition: isOk(dodgeballDemolitionResult) ? dodgeballDemolitionResult.value : null,
                gourmetGauntlet: isOk(gourmetGauntletResult) ? gourmetGauntletResult.value : null
            }
        })
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_slapdash_grand_prix.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_slapdash_grand_prix.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}

