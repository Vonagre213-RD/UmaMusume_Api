import { chromium } from "playwright";
import type { FranchiseMedia } from "../types/misc_types.js";
import type { Character } from "../types/models/character.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import getCharacterUrls from "./get_characters_urls.js";
import { scrapeUmaInformation } from "./scrape_uma_information.js";

export default async function bulkScrapeUmasData(franchiseMedia: FranchiseMedia): Promise<{ franchise: FranchiseMedia; characters: Character[] }> {
    const urls = await getCharacterUrls([franchiseMedia]);
    const browser = await chromium.launch({
        headless: CONFIGURATION_DATA.config.headless
    });

    const page = await browser.newPage();

    const characters = [];
    for (const url of urls[0]!.urls) {
        const c = await scrapeUmaInformation(url!, page);
        characters.push(c);
    }

    await browser.close();

    return {
        franchise: franchiseMedia,
        characters
    };
}
