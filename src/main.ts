import { chromium } from "playwright"
import bulk_scrape_umas_data from "./scraper/bulk_scrape_umas_data.js"
import type { Franchise_Media } from "./types/misc_types.js"
import * as fs from "fs/promises"
import { errors_report } from "./variables/report.js"
import { initialize } from "./scraper/helpers/initialize.js"
import { PATHS } from "./variables/globals.js"
import { test_scrape_uma } from "./scraper/helpers/test_scrape_uma.js"


async function main() {

    await initialize()

    const franchices: Franchise_Media[] = ["Umamusume", "Supporting", "Anime-exclusive", "Cinderella_Gray", "Star_Blossom"]

    test_scrape_uma("/Oguri_Cap", "C:\\Users\\Vonagre\\Documents\\Programacion\\Projects\\JS_TS_Projects\\projects_2\\UmaMusumeWiki_Scrapper\\data\\reports\\test.json")

    const umas_data_tasks = []

    for (const franchise of franchices) {

        umas_data_tasks.push((async () => {
            const umas = await bulk_scrape_umas_data(franchise)
            const umas_string = JSON.stringify(umas)
            await fs.writeFile(`${PATHS.umas_data}/${franchise}.json`, umas_string)
        })())
    }

    await Promise.all(umas_data_tasks)

    await fs.writeFile(PATHS.errors, JSON.stringify(errors_report, null, 2))
}

main()
