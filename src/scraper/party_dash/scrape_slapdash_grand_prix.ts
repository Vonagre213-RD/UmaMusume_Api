import chalk from "chalk";
import type { Page } from "playwright";
import type { BasicImageType, SlapdashGrandPrix } from "../../types/models/party_dash/party_dash.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeBlazingBaskets } from "./scrape_blazing_baskets.js";
import { scrapeDodgeballDemolition } from "./scrape_dodgeball_demolition.js";
import { scrapeGourmetGauntlet } from "./scrape_gourmet_gauntlet.js";
import { scrapeHurtlingHurdles } from "./scrape_hurtling_hurdles.js";

export async function scrapeSlapdashGrandPrix(page: Page): Promise<Result<SlapdashGrandPrix, Error>> {
    try {
        await page.goto(`${UMAMUSUME_WIKI_BASE_URL}/Slapdash_Grand_Prix`);
        const introduction = await page.locator(SELECTORS.partyDashInfoFigure).innerText();
        const portrait = (await getImage(page, page.locator("figure"), UMAMUSUME_WIKI_BASE_URL, undefined, RESOURCESPATHS.party_dash.gamemodes)) as BasicImageType;
        const story = (await page.locator(SELECTORS.slapdashStoryParagraphs).allTextContents()).map((p) => p.replaceAll("\n", "").trim());

        const description = await page.locator(SELECTORS.gameplayParagraph).innerText();
        const succesionOrder = await page.locator("ul").first().allTextContents();
        const shufflingModes = await page.locator("ul + p").innerText();

        const scoringSystem = await basicTableScrapper<{
            placing: number;
            pointsGained: number;
        }>(page.locator(".wikitable").nth(0), "empty");

        const endingRewards = await page.locator("//table[contains(@class,'wikitable')][1]/following-sibling::p[1]").innerText();

        const individualAwards = await basicTableScrapper<{
            award: string;
            pointsGained: string;
        }>(page.locator(".wikitable").nth(1), "empty");

        console.log(chalk.cyan("[Main Event] Hurtling Hurdles"));
        const hurtlingHurdlesResult = await scrapeHurtlingHurdles(page);
        console.log(chalk.cyan("[Main Event] Blazing Baskets"));
        const blazingBasketsResult = await scrapeBlazingBaskets(page);
        console.log(chalk.cyan("[Main Event] Dodgeball Demolition"));
        const dodgeballDemolitionResult = await scrapeDodgeballDemolition(page);
        console.log(chalk.cyan("[Main Event] Gourmet Gauntlet"));
        const gourmetGauntletResult = await scrapeGourmetGauntlet(page);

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
        });
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_slapdash_grand_prix.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_slapdash_grand_prix.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}
