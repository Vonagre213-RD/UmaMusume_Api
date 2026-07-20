import { chromium } from "playwright"
import bulk_scrape_umas_data from "./scraper/uma_page/bulk_scrape_umas_data.js"
import { scrape_uma_information } from "./scraper/uma_page/scrape_uma_information.js"
import type { Franchise_Media } from "./types/misc_types.js"
import * as fs from "fs/promises"


async function main() {

    const franchices: Franchise_Media[] = ["Umamusume", "Supporting", "Anime-exclusive", "Cinderella_Gray", "Star_Blossom"]
  
    const browser = await chromium.launch({ headless: false })
    const page = await browser.newPage()
   

    // const test = await scrape_uma_information("/Admire_Groove", page)
    // const string_test = await JSON.stringify(test)

    // await fs.writeFile(`./data/umas_data/test.json`, string_test)



    const umas_data_tasks = []

    for (const franchise of franchices) {

        umas_data_tasks.push((async () => {
            const umas = await bulk_scrape_umas_data(franchise)
            const umas_string = JSON.stringify(umas)
            await fs.writeFile(`./data/umas_data/${franchise}.json`, umas_string)
        })())
    }

    await Promise.all(umas_data_tasks)
}

main()
