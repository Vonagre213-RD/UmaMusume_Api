import { chromium } from "playwright";
import type { Franchise_Media } from "../../types/misc_types.js";


export default async function get_characters_urls(franchise_media: Franchise_Media) {
    const browser = await chromium.launch()
    const page = await browser.newPage()
    await page.goto("https://umamusu.wiki/List_of_Characters")

    const uma_musume_section = page.locator(`div:has(#${franchise_media}) + div`).first()
    const character_cards = await uma_musume_section.locator("div[class*='icon-box']").all()

    const data = await Promise.all(character_cards.map(c => c.locator('a').first().getAttribute('href')))
    
    return data

}
