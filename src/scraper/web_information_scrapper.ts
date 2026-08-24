import chalk from "chalk";
import bulkScrapeMainFranchises from "./main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./party_dash/scrape_party_dash_information.js";
import scrapeItemInformation from "./items/scrapeItemInformation.js";
import scrapeRaceInformation from "./races/scrapeRaceInformation.js";
import scrapeScenarioInformation from "./scenarios/scrapeScenarioInformation.js";
import { scrapeSkillsInformation } from "./skills/scrape_skills_information.js";
import scrapeSupportInformation from "./supports/scrapeSupportInformation.js";
import scrapeTraineeInformation from "./trainees/scrapeTraineeInformation.js";
import scrapeEpithetInformation from "./epithets/scrapeEpithetInformation.js";
import { TaskProcessor } from "../helpers/classes/task_processor.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { chromium, type Browser } from "playwright";
import type { WebInformationScrapperSectionConfig } from "../types/config.js";

export const webInformationScrapperTasks = new TaskProcessor(CONFIGURATION_DATA.webInformationScraper.maxTasks);

export async function webInformationScrapper(): Promise<void> {
    webInformationScrapperTasks.changeMaxTasks(CONFIGURATION_DATA.webInformationScraper.maxTasks);
    const browser = await chromium.launch({
        headless: CONFIGURATION_DATA.config.headless
    });

    //    await bulkScrapeMainFranchises(browser);

    //await scrapeTraineeInformation(browser);

    await scrapePartyDashInformation(browser);

    //await scrapeSupportInformation(browser);

    //await scrapeItemInformation(browser);

    //await scrapeRaceInformation(browser);

    //await scrapeScenarioInformation(browser);

    //await scrapeEpithetInformation(browser);

    //await scrapeSkillsInformation(browser);

    //await webInformationScrapperTasks.processTasks();
}

async function addScraperToTasks(browser: Browser, scraperFunction: (browser: Browser) => Promise<void>, configData: WebInformationScrapperSectionConfig) {
    if (!configData.asyncronously) {
        return scraperFunction(browser);
    }
    if (!configData.scrape) {
        return;
    }

    webInformationScrapperTasks.addTask(() => scraperFunction(browser));
}
