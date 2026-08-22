import * as fs from "node:fs/promises";
import chalk from "chalk";
import getCharacterUrls from "./scraper/get_characters_urls.js";
import { initialize } from "./scraper/helpers/initialize.js";
import bulkScrapeMainFranchises from "./scraper/main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./scraper/party_dash/scrape_party_dash_information.js";
import { scrapeSkillsInformation } from "./scraper/skills/scrape_skills_information.js";
import scrapeSupportInformation from "./scraper/supports/scrapeSupportInformation.js";
import scrapeTraineeInformation from "./scraper/trainees/scrapeTraineeInformation.js";
import { CONFIGURATION_DATA } from "./variables/configuration_data.js";
import { FRANCHISES_URLS, PATHS } from "./variables/globals.js";
import { errorsReport } from "./variables/report.js";
import { testScrapeTrainee } from "./scraper/trainees/test_scrape_trainee.js";
import { testScrapeItem } from "./scraper/items/testScrapeItem.js";
import scrapeItemInformation from "./scraper/items/scrapeItemInformation.js";
import { testScrapeRace } from "./scraper/races/testScrapeRace.js";
import { optimizedGetRaceInformation } from "./scraper/races/optimizedRaceScrapper.js";
import scrapeRaceInformation from "./scraper/races/scrapeRaceInformation.js";
import { testScrapeEpithet } from "./scraper/epithets/testScrapeEpithet.js";
import scrapeEpithetInformation from "./scraper/epithets/scrapeEpithetInformation.js";

async function main(): Promise<void> {
    const test = true;

    await initialize();

    if (!test) {
        console.log(chalk.cyan("[Start] Collecting character URLs..."));
        const urls = await getCharacterUrls(CONFIGURATION_DATA.scrappingSection.franchiseMedia);

        FRANCHISES_URLS.push(...urls);

        console.log(chalk.cyan("[Start] Scraping franchise data..."));
        await bulkScrapeMainFranchises();
        console.log(chalk.green("[Done] All franchises scraped."));

        console.log(chalk.cyan("[Start] Scraping Party Dash..."));
        await scrapePartyDashInformation();
        console.log(chalk.green("[Done] Party Dash scraped."));

        console.log(chalk.cyan("[Start] Scraping Skills..."));
        await scrapeSkillsInformation();
        console.log(chalk.green("[Done] skills scraped."));

        console.log(chalk.cyan("[Start] Scraping Supports..."));
        await scrapeSupportInformation();
        console.log(chalk.green("[Done] Supports scraped..."));

        console.log(chalk.cyan("[Start] Scraping Trainees..."));
        await scrapeTraineeInformation();
        console.log(chalk.green("[Done] Trainees scraped..."));

        console.log(chalk.cyan("[Start] Scraping items..."));
        await scrapeItemInformation();
        console.log(chalk.cyan("[Done] Items scraper..."));

        console.log(chalk.cyan("[Start] Scraping races..."));
        await scrapeRaceInformation();
        console.log(chalk.cyan("[Done] Races scraper..."));
    } else {
        //
        //        await testScrapeTrainee();
        //
        //        await testScrapeItem()
        await scrapeEpithetInformation();
        //    await testScrapeEpithet()
    }

    await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2));
    console.log(chalk.green("[Done] Error report saved."));
    console.log(chalk.green.bold("\n[Finished] All done."));
}

await main();
