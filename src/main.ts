import * as fs from "node:fs/promises";
import chalk from "chalk";
import wtf from "wtfnode";
import getCharacterUrls from "./scraper/get_characters_urls.js";
import { initialize } from "./scraper/helpers/initialize.js";
import bulkScrapeMainFranchises from "./scraper/main_page/Bulk_Scrape_Franchises.js";
import scrapePartyDashInformation from "./scraper/party_dash/scrape_party_dash_information.js";
import { scrapeSkillsInformation } from "./scraper/skills/scrape_skills_information.js";
import { CONFIGURATION_DATA } from "./variables/configuration_data.js";
import { FRANCHISES_URLS, PATHS } from "./variables/globals.js";
import { errorsReport } from "./variables/report.js";

async function main(): Promise<void> {
    const test = false;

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
    } else {
        await scrapePartyDashInformation();
    }

    await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2));
    console.log(chalk.green("[Done] Error report saved."));
    console.log(chalk.green.bold("\n[Finished] All done."));
}

await main();
wtf.dump();
