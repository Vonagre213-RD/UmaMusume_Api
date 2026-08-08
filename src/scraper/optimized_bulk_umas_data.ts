import { scrapeUmaInformation } from "./scrape_uma_information.js";
import type { FranchiseMedia } from "../types/misc_types.js";
import { chromium, type Browser } from "playwright";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { BROWSER_WORKERS, CHARACTER_TASKS, FRANCHISES_DATA, FRANCHISES_URLS } from "../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import printReportError from "./helpers/print_report_error.js";
import { mainFranchisesMultiBar } from "../scrapper/Bulk_Scrape_Franchises.js";
import { Bar } from "cli-progress";




export default async function optimized_bulkScrapeUmasData(franchise_media: FranchiseMedia, urls: string[], totalLength: number): Promise<void> {
    let browser;
    let page;
    let bar;
    try {

        if (BROWSER_WORKERS.size >= 5) {
            return
        }
        bar = mainFranchisesMultiBar.getBar(franchise_media)

        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless })

        BROWSER_WORKERS.add(browser)

        page = await browser.newPage()

        while (urls.length > 0) {

            const url = urls.pop()

            if (bar) {

               mainFranchisesMultiBar.updateBarPayload(bar.name,{ current: url })
            }
            const character = await scrapeUmaInformation(url!, page)


            FRANCHISES_DATA.find(f => f.franchise == franchise_media)?.characters.push(character)
            if (bar) {
                mainFranchisesMultiBar.incrementBar(franchise_media, 1)
            }
        }
    }
    catch (err) {
        if (err instanceof ReportError) {
            console.error(err)

            printReportError(err)
            addReportErrorToReport(err)
            return
        }
        if (err instanceof Error) {
            console.error(err)

            addErrorToReport(err.message, "warning", "src/scraper/optimized_bulk_umas_data.ts", "No url", err)
            return
        }
        console.error(err)
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/optimized_bulk_umas_data.ts", "No url", Error(String(err)))

    }
    finally {
        if (page) {
            await page.close()
        }
        if (browser) {

            await browser.close();

            BROWSER_WORKERS.delete(browser);
        }

        const TOTAL_URLS = FRANCHISES_URLS.reduce((acc, franchise) => franchise.urls.length + acc, 0)
        if (TOTAL_URLS > 0) {


            const franchiseWithMostUrls = FRANCHISES_URLS.reduce((max, current) => {
                return max.urls.length > current.urls.length ? max : current
            })

            const nextTask = optimized_bulkScrapeUmasData(franchiseWithMostUrls.franchise, franchiseWithMostUrls.urls, totalLength)
            CHARACTER_TASKS.add(nextTask)
            nextTask.finally(() => CHARACTER_TASKS.delete(nextTask))

            if (bar && bar instanceof Bar) {
                bar.stop()
            }
            return
        }
        if (bar && bar instanceof Bar) {
            bar.stop()
        }


    }

}
