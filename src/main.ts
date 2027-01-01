import "./helpers/mapPrototypes.js";
import * as fs from "node:fs/promises";
import chalk from "chalk";
import { webDataParser } from "./dataParser/webDataParser.js";
import { databaseParser } from "./databaseParsing/databaseParser.js";
import { imagesDownloader } from "./imagesDownloader/imagesDownloader.js";
import { initialize } from "./scraper/helpers/initialize.js";
import { webInformationScrapper } from "./scraper/web_information_scrapper.js";
import { CONFIGURATION_DATA } from "./variables/configuration_data.js";
import { errors } from "./variables/globals.js";
import { errorsReport, printErrorsAmount } from "./variables/report.js";
import loadTemporalData from "./helpers/loadTemporalData.js";
import server from "./server/server.js";

async function main(): Promise<void> {
    const test = false;

    await initialize();

    if (!test) {
        if (!CONFIGURATION_DATA.config.onlyServer) {
            if (CONFIGURATION_DATA.webInformationScraper.enabled) {
                console.log(chalk.cyan("[Start] Scraping web information data..."));
                await webInformationScrapper();
                console.log(chalk.cyan("[Done] Scraping web information data..."));
            }

            if (CONFIGURATION_DATA.dataParser.enabled) {
                console.log(chalk.cyan("[Start] Parsing data..."));
                webDataParser();
                console.log(chalk.cyan("[Done] Parsing data complete."));
            }

            if (CONFIGURATION_DATA.databaseCreator.enabled) {
                console.log(chalk.cyan("[Start] Creating database..."));
                databaseParser();
                console.log(chalk.cyan("[Done] Database created."));
            }

            if (CONFIGURATION_DATA.imagesDownloader.enabled) {
                console.log(chalk.cyan("[Start] Downloading images..."));
                await imagesDownloader();
                console.log(chalk.cyan("[Done] Downloading images complete."));
            }
        }

        server();
    } else {
        //        await scrapeScenarioInformation();
        //        await testScrapeTrainee()
        await loadTemporalData();
        //        await testScrapeSupport();
        //        await testScrapeUma("/Oguri_Cap", "./j.json");
    }

    if (!CONFIGURATION_DATA.config.onlyServer) {
        await fs.writeFile(errors, JSON.stringify(errorsReport, null, 2));
        console.log(chalk.green("[Done] Error report saved."));

        //    printErrorsAmount();
        console.log(chalk.green.bold("\n[Finished] All done."));
    }
}

await main();
