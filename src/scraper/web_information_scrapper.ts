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

    await addScraperToTasks(browser, (browser) => bulkScrapeMainFranchises(browser), CONFIGURATION_DATA.webInformationScraper.franchiseMedia);

    await addScraperToTasks(browser, (browser) => scrapePartyDashInformation(browser), CONFIGURATION_DATA.webInformationScraper.partyDash);

    await addScraperToTasks(browser, (browser) => scrapeSupportInformation(browser), CONFIGURATION_DATA.webInformationScraper.supports);

    await addScraperToTasks(browser, (browser) => scrapeItemInformation(browser), CONFIGURATION_DATA.webInformationScraper.items);

    await addScraperToTasks(browser, (browser) => scrapeRaceInformation(browser), CONFIGURATION_DATA.webInformationScraper.races);

    await addScraperToTasks(browser, (browser) => scrapeScenarioInformation(browser), CONFIGURATION_DATA.webInformationScraper.scenarios);

    await addScraperToTasks(browser, (browser) => scrapeEpithetInformation(browser), CONFIGURATION_DATA.webInformationScraper.epithets);

    await addScraperToTasks(browser, (browser) => scrapeSkillsInformation(browser), CONFIGURATION_DATA.webInformationScraper.skills);
    console.log(webInformationScrapperTasks.getActiveTasks())
}

async function addScraperToTasks(browser: Browser, scraperFunction: (browser: Browser) => Promise<void>, configData: WebInformationScrapperSectionConfig) {
    if (!configData.scrape) {
        return;
    }

    webInformationScrapperTasks.addTask(() => scraperFunction(browser));
}
