import chalk from "chalk";
import { type Browser, chromium, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getEpithetData } from "./getEpithetData.js";
import { epithetInformationBar, epithetsData, epithetsContents } from "./scrapeEpithetInformation.js";
import useGlobalNames from "../helpers/useGlobalNames.js";

export async function optimizedGetEpithetInformation() {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        await page.goto(`${GAMETORA_BASE_URL}/umamusume/nicknames`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
        await changeGametoraServer(page, 0);
        while (epithetsContents.length > 0) {
            try {
                const content = epithetsContents.pop();

                const epithet = await getEpithetData(page, content!);

                if (epithet) {
                    epithetsData.push(epithet);
                }
            } catch (err) {
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/epithets/optimizedEpithetScrapper.ts", page!.url(), Error(String(err)));
            } finally {
                epithetInformationBar.incrementBar("epithetsBar", 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/epithets/optimizedEpithetScrapper.ts", "", err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/epithets/optimizedEpithetScrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
