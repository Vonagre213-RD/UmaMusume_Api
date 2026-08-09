import * as fs from "fs/promises"
import { errorsReport } from "./variables/report.js"
import { initialize } from "./scraper/helpers/initialize.js"
import { FRANCHISES_URLS, PATHS } from "./variables/globals.js"
import wtf from "wtfnode"
import bulkScrapeMainFranchises from "./scrapper/Bulk_Scrape_Franchises.js"
import getCharacterUrls from "./scraper/get_characters_urls.js"
import { CONFIGURATION_DATA } from "./variables/configuration_data.js"

async function main(): Promise<void> {

    const test = false;

    await initialize()
    const urls = await getCharacterUrls(CONFIGURATION_DATA.scrappingSection.franchiseMedia)

    FRANCHISES_URLS.push(...urls)

    if (!test) {

        await bulkScrapeMainFranchises()



    }
    else {
        const d = await getCharacterUrls(CONFIGURATION_DATA.scrappingSection.franchiseMedia)
        console.log(d)
    }

    await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2))
}




await main()
wtf.dump()
