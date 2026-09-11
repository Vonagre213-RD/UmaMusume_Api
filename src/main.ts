import * as fs from "node:fs/promises";
import chalk from "chalk";
import { databaseParser } from "./databaseParsing/databaseParser.js";
import { webDataParser } from "./dataParser/webDataParser.js";
import { initialize } from "./scraper/helpers/initialize.js";
import { testScrapeSkill } from "./scraper/skills/test_scrape_skill.js";
import { webInformationScrapper } from "./scraper/web_information_scrapper.js";
import { CONFIGURATION_DATA } from "./variables/configuration_data.js";
import { errors } from "./variables/globals.js";
import { errorsReport } from "./variables/report.js";
import { imagesDownloader } from "./imagesDownloader/imagesDownloader.js";
import { testScrapeUma } from "./scraper/helpers/test_scrape_uma.js";

async function main(): Promise<void> {
    const test = false;

    await initialize();

    if (!test) {
        if (CONFIGURATION_DATA.webInformationScraper.enabled) {
            console.log(chalk.cyan("[Start] Scraping web information data..."));
            await webInformationScrapper();
            console.log(chalk.cyan("[Done] Scraping web information data..."));
        }

        if (CONFIGURATION_DATA.dataParser.enabled) {
            webDataParser();
        }

        if (CONFIGURATION_DATA.databaseCreator.enabled) {
            databaseParser();
        }

        if (CONFIGURATION_DATA.imagesDownloader.enabled) {
            await imagesDownloader();
        }
    } else {
        //        await scrapeScenarioInformation();
        //        await testScrapeScenario()
        //        await testScrapeTrainee()
        // testScrapeSkill();
        await testScrapeUma("/Buena_Vista", "./j.json");
    }

    await fs.writeFile(errors, JSON.stringify(errorsReport, null, 2));
    console.log(chalk.green("[Done] Error report saved."));
    console.log(chalk.green.bold("\n[Finished] All done."));
}

await main();
