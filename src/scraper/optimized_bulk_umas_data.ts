import { type Browser, chromium, type Page } from "playwright";
import type { FranchiseMedia } from "../types/misc_types.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { FRANCHISES_DATA } from "../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import printReportError from "./helpers/print_report_error.js";
import { franchisesScrapperTasks, mainFranchisesMultiBar } from "./main_page/Bulk_Scrape_Franchises.js";
import { scrapeUmaInformation } from "./scrape_uma_information.js";

export default async function optimized_bulkScrapeUmasData(browser: Browser, franchise_media: FranchiseMedia, urls: string[], _totalLength: number): Promise<void> {
    let mainPage: Page | null = null;
    let galleryPage: Page | null = null;
    let irlPage: Page | null = null;

    try {
        if (franchisesScrapperTasks.getActiveTasks() > 5) {
            return;
        }
        mainPage = await browser.newPage();
        galleryPage = await browser.newPage();
        irlPage = await browser.newPage();

        while (urls.length > 0) {
            const url = urls.pop();

            mainFranchisesMultiBar.updateBarPayload(franchise_media, {
                current: url
            });
            const character = await scrapeUmaInformation(url!, mainPage, galleryPage, irlPage);

            FRANCHISES_DATA.find((f) => f.franchise === franchise_media)?.characters.push(character);
            mainFranchisesMultiBar.incrementBar(franchise_media, 1);
        }
    } catch (err) {
        if (err instanceof ReportError) {
            console.error(err);

            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            console.error(err);

            addErrorToReport(err.message, "warning", "src/scraper/optimized_bulk_umas_data.ts", "No url", err);
            return;
        }
        console.error(err);
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/optimized_bulk_umas_data.ts", "No url", Error(String(err)));
    } finally {
        if (mainPage) {
            await mainPage.close();
        }

        if (galleryPage) {
            await galleryPage.close();
        }
        if (irlPage) {
            await irlPage.close();
        }
        mainFranchisesMultiBar.stopBar(franchise_media);
    }
}
