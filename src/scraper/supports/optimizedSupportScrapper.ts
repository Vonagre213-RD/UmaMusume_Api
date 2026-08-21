import chalk from "chalk";
import { type Browser, chromium, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getSupportData } from "./getSupportData.js";
import { supportInformationBar, supportsData, supportsUrls } from "./scrapeSupportInformation.js";
import useGlobalNames from "../helpers/useGlobalNames.js";

export async function optimizedGetSupportInformation() {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
        await changeGametoraServer(page, 0);
        await useGlobalNames(page!)
        while (supportsUrls.length > 0) {
            try {
                const url = supportsUrls.pop();

                const support = await getSupportData(page, url!);

                if (support) {
                    supportsData.push(support);
                }
            } catch (err) {
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/supports/optimizedSupportScrapper.ts", page!.url(), Error(String(err)));
            } finally {
                supportInformationBar.incrementBar("supportsBar", 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/supports/optimizedSupportScrapper.ts", "", err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/supports/optimizedSupportScrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
        }
        console.log(chalk.cyan("[SupportsWorker] Browser closed."));
    }
}
