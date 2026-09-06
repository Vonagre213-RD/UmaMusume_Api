import * as fs from "node:fs/promises";
import chalk from "chalk";
import { initialize } from "./scraper/helpers/initialize.js";
import { testScrapeSupport } from "./scraper/supports/testScrapeSupport.js";
import { webInformationScrapper } from "./scraper/web_information_scrapper.js";
import { errors, PATHS } from "./variables/globals.js";
import { errorsReport } from "./variables/report.js";
import { CONFIGURATION_DATA } from "./variables/configuration_data.js";
import { webDataParser } from "./dataParser/webDataParser.js";

async function main(): Promise<void> {
    const test = false;

    await initialize();

    if (!test) {
        if (CONFIGURATION_DATA.webInformationScraper.enabled) {
            console.log(chalk.cyan("[Start] Scraping web information data..."));
            await webInformationScrapper();
            console.log(chalk.cyan("[Done] Scraping web information data..."));
        }

        webDataParser();
    } else {
        //        await scrapeScenarioInformation();
        //        await testScrapeScenario()
        //        await testScrapeTrainee()
        await testScrapeSupport();
    }

    await fs.writeFile(errors, JSON.stringify(errorsReport, null, 2));
    console.log(chalk.green("[Done] Error report saved."));
    console.log(chalk.green.bold("\n[Finished] All done."));
}

await main();
