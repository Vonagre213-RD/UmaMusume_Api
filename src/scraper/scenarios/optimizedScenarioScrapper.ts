import { type Browser, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getScenarioData } from "./getScenarioData.js";
import { scenarioInformationBar, scenariosContents, scenariosData } from "./scrapeScenarioInformation.js";

export async function optimizedGetScenarioInformation(browser: Browser): Promise<void> {
	let page: Page | null = null;

	try {
		page = await browser.newPage();
		await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
		await changeGametoraServer(page, 0);
		while (scenariosContents.length > 0) {
			try {
				const content = scenariosContents.pop();

				scenarioInformationBar.updateBarPayload("scenariosBar", { current: content });
				const scenario = await getScenarioData(page, content!);

				if (scenario) {
					scenariosData.push(scenario);
				}
			} catch (err) {
				addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scenarios/optimizedScenarioScrapper.ts", page!.url(), Error(String(err)));
			} finally {
				scenarioInformationBar.incrementBar("scenariosBar", 1);
			}
		}
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return;
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/scenarios/optimizedScenarioScrapper.ts", "", err);
			return;
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scenarios/optimizedScenarioScrapper.ts", "", Error(String(err)));
	} finally {
		if (page) {
			await page.close();
		}
	}
}
