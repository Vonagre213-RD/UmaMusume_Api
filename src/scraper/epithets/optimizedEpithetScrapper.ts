import { type Browser, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getEpithetData } from "./getEpithetData.js";
import { epithetInformationBar, epithetsContents, epithetsData } from "./scrapeEpithetInformation.js";

export async function optimizedGetEpithetInformation(browser: Browser): Promise<void> {
    let page: Page | null = null;

    try {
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
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/epithets/optimizedEpithetScrapper.ts", "", err);
            return;
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/epithets/optimizedEpithetScrapper.ts", "", Error(String(err)));
    } finally {
        if (page) {
            await page.close();
        }
    }
}
