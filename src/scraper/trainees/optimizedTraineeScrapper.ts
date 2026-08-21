import { type Browser, chromium, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import getTraineeData from "./get_trainee_data.js";
import { traineeInformationBar, traineesData, traineesUrls } from "./scrapeTraineeInformation.js";

export async function optimizedGetTraineeInformation() {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        await changeGametoraServer(page, 0);
        while (traineesUrls.length > 0) {
            try {
                const url = traineesUrls.pop();

                const urlForName = url!.replaceAll("/umamusume/characters", "");

                traineeInformationBar.updateBarPayload("traineesBar", { current: urlForName });

                const trainee = await getTraineeData(page, url!);

                if (trainee) {
                    traineesData.push(trainee);
                }
            } catch (err) {
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/trainees/optimizedTraineeScrapper.ts", page!.url(), Error(String(err)));
            } finally {
                traineeInformationBar.incrementBar("traineesBar", 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/trainees/optimizedTraineeScrapper.ts", "", err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/trainees/optimizedTraineeScrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
