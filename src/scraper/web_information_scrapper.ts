import * as fs from "node:fs/promises";
import { type Browser, chromium } from "playwright";
import loadTemporalData from "../helpers/loadTemporalData.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { PATHS } from "../variables/globals.js";
import downloadGametoraData from "./downloadGametoraData.js";
import getEpithetData from "./epithets/getEpithetData.js";
import getItemData from "./items/getItemData.js";
import bulkScrapeMainFranchises from "./main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./party_dash/scrape_party_dash_information.js";
import getRaceData from "./races/getRaceData.js";
import getSkillData from "./skills/getSkillData.js";
import getSupportData from "./supports/getSupportData.js";
import getTraineeData from "./trainees/getTraineeData.js";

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


	await downloadGametoraData();
	
	await loadTemporalData();

	await getSkillData();

	const scrapedData = [
		{ path: `${PATHS.webScrapper.supports}/supports.json`, data: await getSupportData() },
		{ path: `${PATHS.webScrapper.skills}/skills.json`, data: await getSkillData() },
		{ path: `${PATHS.webScrapper.trainees}/trainees.json`, data: getTraineeData() },
		{ path: `${PATHS.webScrapper.epithets}/epithets.json`, data: getEpithetData() },
		{ path: `${PATHS.webScrapper.races}/races.json`, data: getRaceData() },
		{ path: `${PATHS.webScrapper.items}/items.json`, data: await getItemData() }
	];

	for (const entry of scrapedData) {
		await fs.writeFile(entry.path, JSON.stringify(entry.data, null, 2));
	}

	await webInformationScrapperBrowser.close();
}
