import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import type { Browser } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import { CONFIGURATION_DATA, FRANCHISE_MEDIA } from "../../variables/configuration_data.js";
import { FRANCHISES_DATA, FRANCHISES_URLS, PATHS } from "../../variables/globals.js";
import getCharacterUrls from "../get_characters_urls.js";
import optimized_bulkScrapeUmasData from "../optimized_bulk_umas_data.js";

const format = `Franchise: {franchise} | Current Url: {current} | Progress: ${chalk.cyan("{bar}")} | {percentage}% | {value}/{total} urls`;
export const mainFranchisesMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
export const franchisesBars = [];
export const franchisesScrapperTasks = new TaskProcessor(CONFIGURATION_DATA.webInformationScraper.franchiseMedia.maxPages);

export default async function bulkScrapeMainFranchises(browser: Browser) {
    console.log(chalk.cyan("[Start] Scraping franchise data..."));

    const urls = await getCharacterUrls(browser, [...FRANCHISE_MEDIA]);
    FRANCHISES_URLS.push(...urls);

    franchisesScrapperTasks.changeMaxTasks(CONFIGURATION_DATA.webInformationScraper.franchiseMedia.maxPages);

    for (const media of FRANCHISE_MEDIA) {
        FRANCHISES_DATA.push({
            franchise: media,
            characters: []
        });
    }

    const onCompleteCallback = () => {
        const franchiseWithMostUrls = FRANCHISES_URLS.reduce((max, current) => {
            return max.urls.length > current.urls.length ? max : current;
        });

        while (franchisesScrapperTasks.getActiveTasks() < franchisesScrapperTasks.maxTasks && franchiseWithMostUrls.urls.length > 0) {
            franchisesScrapperTasks.addTask(() => optimized_bulkScrapeUmasData(browser, franchiseWithMostUrls.franchise, franchiseWithMostUrls.urls, franchiseWithMostUrls.original_length), onCompleteCallback);
        }
    };

    for (const franchise of FRANCHISES_URLS) {
        mainFranchisesMultiBar.addBar(franchise.franchise, franchise.original_length, 0, { franchise: franchise.franchise, current: "none" });

        franchisesScrapperTasks.addTask(() => optimized_bulkScrapeUmasData(browser, franchise.franchise, franchise.urls, franchise.original_length), onCompleteCallback);
    }

    await franchisesScrapperTasks.processTasks();

    FRANCHISES_DATA.find((f) => f.franchise === "Anime-exclusive")?.characters.push({
        name: "Narita Top Road's Father",
        main_page: null,
        gallery_page: null,
        irl_page: null
    });
    mainFranchisesMultiBar.clearBars();
    mainFranchisesMultiBar.stopMultibar();

    for (const franchiseData of FRANCHISES_DATA) {
        await fs.writeFile(`${PATHS.webScrapper.umasData}/${franchiseData.franchise}.json`, JSON.stringify(franchiseData.characters));
    }
    console.log(chalk.green("[Done] All franchises scraped."));
}
