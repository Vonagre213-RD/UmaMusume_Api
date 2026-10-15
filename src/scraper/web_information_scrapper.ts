import { chromium, type Browser } from "playwright";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import bulkScrapeMainFranchises from "./main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./party_dash/scrape_party_dash_information.js";
import loadTemporalData from "../helpers/loadTemporalData.js";
import getSupportData from "./supports/getSupportData.js";

// no async functions, because they're pretty heavy and it would just destroy the pc, ot the internet making everything slower or directly not work, also it would destroy de console.log() and bar,to faster scrapping just add more pages to each if your internet it's good enough and pc can handle it

//I should put this in the read me

export let webInformationScrapperBrowser: Browser | null = null;
export async function webInformationScrapper(): Promise<void> {
    webInformationScrapperBrowser = await chromium.launch({
        headless: CONFIGURATION_DATA.config.headless
    });

    if (CONFIGURATION_DATA.webInformationScraper.franchiseMedia.scrape) {
        await bulkScrapeMainFranchises(webInformationScrapperBrowser);
    }

    if (CONFIGURATION_DATA.webInformationScraper.partyDash.scrape) {
        await scrapePartyDashInformation(webInformationScrapperBrowser);
    }

    //       await downloadGametoraData();
    await loadTemporalData();

    //    await getSkillData();
    await getSupportData();
    await webInformationScrapperBrowser.close();
}
