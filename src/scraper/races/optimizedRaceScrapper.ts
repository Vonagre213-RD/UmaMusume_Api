import chalk from "chalk";
import { type Browser, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getRaceData } from "./getRaceData.js";
import { raceInformationBar, racesContents, racesData } from "./scrapeRaceInformation.js";

export async function optimizedGetRaceInformation(browser: Browser): Promise<void> {
	let page: Page | null = null;

	try {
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
			return;
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/races/optimizedRaceScrapper.ts", "", err);
			return;
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/races/optimizedRaceScrapper.ts", "", Error(String(err)));
	} finally {
		if (page) {
			await page.close();
		}
		console.log(chalk.cyan("[RacesWorker] Page closed."));
	}
}
