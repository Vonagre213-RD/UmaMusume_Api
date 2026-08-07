import type { Locator, Page } from "playwright";
import { type Horse } from "../../types/models/irl_page/irl_page.js"
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { SELECTORS, REGEX } from "../../variables/globals.js";
import { findHorse, addHorseParent, createHorse } from "../helpers/horse_utils.js";
import type { ScrapedHorseData } from "../../types/models/irl_page/scraped_horse_data.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export default async function scrapeHorsePedigree(page: Page): Promise<Result<Horse, Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Pedigree)").locator(`${SELECTORS.sectionHasContent}[@id='Pedigree']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorsePedigree.ts', 'warning', page.url(), "section not found")
        }

        const table = page.locator(SELECTORS.pedigreeTable);

        const scrapedHorseData = await getHorsesScrapedData(table)

        const horseName = (await page.locator('#firstHeading').textContent())!.match(REGEX.selectTextAfterColon)![1]

        const horseCountry = (await table.locator('> caption').textContent())!.match(REGEX.selectParenthesesContent)![0].replaceAll(REGEX.selectParentheses, "")

        const baseHorse = createHorse(horseName!, horseCountry, null)

        const pedigree = formatScrapedHorseDataToPedigree(baseHorse, scrapedHorseData)

        return ok(pedigree)


    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorsePedigree.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorsePedigree.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }


}

async function getHorsesScrapedData(table: Locator): Promise<ScrapedHorseData[]> {

    const horsesData = await table.evaluate(table => {

        const rows = table.querySelectorAll("tbody > tr");

        const horses = [];
        for (const row of rows) {
            const rowData = [...row.querySelectorAll("td, th")];

            for (const data of rowData) {
                const pedigreeHorseName = data.textContent
                    .replace(/\(.*\)/g, "")
                    .replace("Dam", "")
                    .replace("Sire", "")
                    .trim();

                const nameExtraData = data.textContent.split(',')

                const pedigreeHorseCountry = nameExtraData[0]!.match(/\(.*\)/)![0].replaceAll(/[()]/g, "");

                const pedigreeHorseGender = (data as Element & { style: any }).style.backgroundColor === "rgb(209, 224, 238)" ? "sire" : "dam";

                const regex = /\:(.*)/
                let family = null

                if (nameExtraData.length === 2) {
                    family = nameExtraData[1]!.match(regex)![1]!.replaceAll(")", "").trim()
                }

                const rowspan = Number(data.getAttribute("rowspan")) ?? 0;
                const scrapedHorse = {
                    pedigreeHorseName,
                    pedigreeHorseCountry,
                    pedigreeHorseGender,
                    rowspan,
                    family,
                };

                horses.push(scrapedHorse);
            }
        }
        return horses


    })

    return horsesData
}


function formatScrapedHorseDataToPedigree(baseHorse: Horse, horses: ScrapedHorseData[]): Horse {
    let prevHorse = null;
    let lastInLine = 0;
    for (const [index, scrapedHorse] of horses.entries()) {
        const parsedHorse = createHorse(
            scrapedHorse.pedigreeHorseName,
            scrapedHorse.pedigreeHorseCountry,
            scrapedHorse.family
        );

        if (prevHorse && lastInLine === 2) {
            prevHorse = horses[prevHorse.index! - 1];
            lastInLine = 0;
        }

        if (scrapedHorse.rowspan === 8) {
            baseHorse[scrapedHorse.pedigreeHorseGender] = parsedHorse;
        }

        if (prevHorse && prevHorse.rowspan! > scrapedHorse.rowspan) {
            addHorseParent(
                baseHorse,
                prevHorse.pedigreeHorseName!,
                parsedHorse,
                scrapedHorse.pedigreeHorseGender
            );
        }

        if (prevHorse && prevHorse.rowspan === 0 && scrapedHorse.rowspan == 4) {
            const closestParent = index > 15 ? horses[15] : horses[0];

            prevHorse = { ...closestParent, index };

            if (!closestParent) {
                continue
            }
            addHorseParent(
                baseHorse,
                closestParent.pedigreeHorseName,
                parsedHorse,
                scrapedHorse.pedigreeHorseGender
            );
        }



        if (scrapedHorse.rowspan !== 0) {
            prevHorse = { ...scrapedHorse, index };
        }

        if (scrapedHorse.rowspan === 0) {
            lastInLine++;
        }
    }
//this return is not necessary, but I feel more comfortable with it there
    return baseHorse
}

