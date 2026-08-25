import * as fs from "node:fs/promises";
import chalk from "chalk";
import { chromium } from "playwright";
import { initialize } from "./scraper/helpers/initialize.js";
import scrapeItemInformation from "./scraper/items/scrapeItemInformation.js";
import bulkScrapeMainFranchises from "./scraper/main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./scraper/party_dash/scrape_party_dash_information.js";
import scrapeRaceInformation from "./scraper/races/scrapeRaceInformation.js";
import scrapeScenarioInformation from "./scraper/scenarios/scrapeScenarioInformation.js";
import { scrapeSkillsTypes } from "./scraper/scrape_skills_types.js";
import { scrapeSkillsInformation } from "./scraper/skills/scrape_skills_information.js";
import scrapeSupportInformation from "./scraper/supports/scrapeSupportInformation.js";
import scrapeTraineeInformation from "./scraper/trainees/scrapeTraineeInformation.js";
import { PATHS } from "./variables/globals.js";
import { errorsReport } from "./variables/report.js";
import { webInformationScrapper } from "./scraper/web_information_scrapper.js";
import { testScrapeTrainee } from "./scraper/trainees/test_scrape_trainee.js";
import { testScrapeUma } from "./scraper/helpers/test_scrape_uma.js";
import { testScrapeSupport } from "./scraper/supports/testScrapeSupport.js";

async function main(): Promise<void> {
    const test = false;

    await initialize();

    if (!test) {
        await webInformationScrapper();
    } else {
        //        await scrapeScenarioInformation();
        //        await testScrapeScenario()
        //        await testScrapeTrainee()
        await testScrapeSupport()
    }

    await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2));
    console.log(chalk.green("[Done] Error report saved."));
    console.log(chalk.green.bold("\n[Finished] All done."));
}

await main();
