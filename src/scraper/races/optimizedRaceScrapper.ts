import chalk from "chalk";
import { type Browser, chromium, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getRaceData } from "./getRaceData.js";
import { raceInformationBar, racesData, racesContents } from "./scrapeRaceInformation.js";

export async function optimizedGetRaceInformation() {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        await page.goto(`${GAMETORA_BASE_URL}/umamusume/races`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
        await changeGametoraServer(page, 0);
        while (racesContents.length > 0) {
            try {
                const content = racesContents.pop();

                const race = await getRaceData(page, content!);

                if (race) {
                    racesData.push(race);
                }
            } catch (err) {
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/races/optimizedRaceScrapper.ts", page!.url(), Error(String(err)));
            } finally {
                raceInformationBar.incrementBar("racesBar", 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/races/optimizedRaceScrapper.ts", "", err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/races/optimizedRaceScrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
        }
        console.log(chalk.cyan("[RacesWorker] Browser closed."));
    }
}
