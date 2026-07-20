import { BASE_URL } from "../../variables/globals.js"
import { chromium, type Browser, type Page } from "playwright"
import { scrape_main_page } from "./scrape_main_page.js";
import { create_character_placeholder_object, type Character } from "../../types/models/character.js";

export async function scrape_uma_information(uma_page_url: string, page: Page ) {
    await page.goto(`${BASE_URL}${uma_page_url}`)

    const character: Character = create_character_placeholder_object()
    
    character.main_page = await scrape_main_page(page)

    return character
}
