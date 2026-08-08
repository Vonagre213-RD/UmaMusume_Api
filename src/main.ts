import type { FranchiseMedia } from "./types/misc_types.js"
import * as fs from "fs/promises"
import { errorsReport } from "./variables/report.js"
import { initialize } from "./scraper/helpers/initialize.js"
import { FRANCHISES_URLS, PATHS } from "./variables/globals.js"
import wtf from "wtfnode"
import bulkScrapeMainFranchises from "./scrapper/Bulk_Scrape_Franchises.js"
import getCharacterUrls from "./scraper/get_characters_urls.js"

async function main(): Promise<void> {

    const test =false;

    await initialize()

    const franchises: FranchiseMedia[] = ["Umamusume","Supporting","Anime-exclusive", "Cinderella_Gray", "Star_Blossom"]

      const urls = await getCharacterUrls(franchises)
      FRANCHISES_URLS.push(...urls)

    if (!test) {

        await bulkScrapeMainFranchises()



    }
    else {
        const d = await getCharacterUrls(franchises)
        console.log(d)
    }

    await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2))
}




await main()
wtf.dump()
