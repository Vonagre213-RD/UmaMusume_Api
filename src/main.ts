import bulkScrapeUmasData from "./scraper/bulk_scrape_umas_data.js"
import type { FranchiseMedia } from "./types/misc_types.js"
import * as fs from "fs/promises"
import { errorsReport } from "./variables/report.js"
import { initialize } from "./scraper/helpers/initialize.js"
import { FRANCHISES_DATA, FRANCHISES_URLS, PATHS } from "./variables/globals.js"
import { testScrapeUma } from "./scraper/helpers/test_scrape_uma.js"
import optimized_bulkScrapeUmasData from "./scraper/optimized_bulk_umas_data.js"
import getCharacterUrls from "./scraper/get_characters_urls.js"
import addCharacterTask, { processCharacterTasks } from "./helpers/add_character_task.js"
import wtf from "wtfnode"


async function main(): Promise<void> {

    const test = true;

    await initialize()

    const franchises: FranchiseMedia[] = ["Anime-exclusive", "Cinderella_Gray", "Star_Blossom"]

    await initializeFranchises(franchises)

    if (!test) {

        for (const franchise of FRANCHISES_URLS) {

            addCharacterTask(optimized_bulkScrapeUmasData(franchise.franchise, franchise.urls))

        }

        await processCharacterTasks()


        for (const franchiseData of FRANCHISES_DATA) {

            await fs.writeFile(`${PATHS.umasData}/${franchiseData.franchise}.json`, JSON.stringify(franchiseData.characters))
        }
    }
    else {
        testScrapeUma("/Yayoi_Akikawa", `./data/reports/test_scrape_uma.json`)
    }

    await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2))
}


async function initializeFranchises(franchises: FranchiseMedia[]) {

    for (const franchise of franchises) {

        const franchiseUrls = {
            franchise: franchise,
            urls: await getCharacterUrls(franchise)
        }

        FRANCHISES_DATA.push({ franchise, characters: [] })
        FRANCHISES_URLS.push(franchiseUrls)
    }

}

await main()
wtf.dump()
