import get_characters_urls from "./get_characters_urls.js";
import { scrape_uma_information } from "./scrape_uma_information.js";
import type { Franchise_Media } from "../../types/misc_types.js";
import { chromium } from "playwright";


export default async function bulk_scrape_umas_data(franchise_media: Franchise_Media) {

    const urls = await get_characters_urls(franchise_media)
    const browser = await chromium.launch({ headless: false })
    const page = await browser.newPage()



    const characters = []
    for (const url of urls) {
        const c = await scrape_uma_information(url!, page)
        characters.push(c)
    }

    await browser.close()

    return {
        franchise: franchise_media,
        characters

    }

}
