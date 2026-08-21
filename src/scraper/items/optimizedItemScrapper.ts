import chalk from "chalk";
import { type Browser, chromium, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import { getItemData } from "./getItemData.js";
import { itemInformationBar, itemsData, itemsContents } from "./scrapeItemInformation.js";
import useGlobalNames from "../helpers/useGlobalNames.js";

export async function optimizedGetItemInformation() {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        await page.goto(`${GAMETORA_BASE_URL}/umamusume/items`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        await changeGametoraServer(page, 0);

        const button = page.locator("#showIdCheckbox");
        await button.click({ button: "left", force: true });

        while (itemsContents.length > 0) {
            try {
                const content = itemsContents.pop();

                const item = await getItemData(page, content!);


                if (item) {
                    itemsData.push(item);
                }
            } catch (err) {
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/items/optimizedItemScrapper.ts", page!.url(), Error(String(err)));
            } finally {
                itemInformationBar.incrementBar("itemsBar", 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/items/optimizedItemScrapper.ts", "", err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/items/optimizedItemScrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
