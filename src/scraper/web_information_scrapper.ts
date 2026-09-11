import { chromium } from "playwright";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import scrapeEpithetInformation from "./epithets/scrapeEpithetInformation.js";
import scrapeItemInformation from "./items/scrapeItemInformation.js";
import bulkScrapeMainFranchises from "./main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./party_dash/scrape_party_dash_information.js";
import scrapeRaceInformation from "./races/scrapeRaceInformation.js";
import scrapeScenarioInformation from "./scenarios/scrapeScenarioInformation.js";
import { scrapeSkillsInformation } from "./skills/scrape_skills_information.js";
import scrapeSupportInformation from "./supports/scrapeSupportInformation.js";
import scrapeTraineeInformation from "./trainees/scrapeTraineeInformation.js";

// no async functions, because they're pretty heavy and it would just destroy the pc, ot the internet making everything slower or directly not work, also it would destroy de console.log() and bar,to faster scrapping just add more pages to each if your internet it's good enough and pc can handle it

//I should put this in the read me
export async function webInformationScrapper(): Promise<void> {
    const browser = await chromium.launch({
        headless: CONFIGURATION_DATA.config.headless
    });

    if (CONFIGURATION_DATA.webInformationScraper.franchiseMedia.scrape) {
        await bulkScrapeMainFranchises(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.partyDash.scrape) {
        await scrapePartyDashInformation(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.supports.scrape) {
        await scrapeSupportInformation(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.items.scrape) {
        await scrapeItemInformation(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.races.scrape) {
        await scrapeRaceInformation(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.scenarios.scrape) {
        await scrapeScenarioInformation(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.epithets.scrape) {
        await scrapeEpithetInformation(browser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.trainees.scrape) {
        // yo y los pibes cuando se nos olvida una parte del scrapper
        await scrapeTraineeInformation(browser);
    }
    if (CONFIGURATION_DATA.webInformationScraper.skills.scrape) {
        await scrapeSkillsInformation(browser);
    }

    await browser.close();
}
