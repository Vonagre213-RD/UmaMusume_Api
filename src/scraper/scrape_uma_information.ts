import { BASE_URL } from "../variables/globals.js"
import { type Page } from "playwright"
import { scrape_main_page } from "./main_page/scrape_main_page.js";
import type { Character } from "../types/models/character.js";
import { create_character_placeholder_object } from "./helpers/create_character_placeholder.js";

export async function scrape_uma_information(uma_page_url: string, page: Page ) {
    await page.goto(`${BASE_URL}${uma_page_url}`)

    const character: Character = create_character_placeholder_object()
    
    character.name = uma_page_url.replace("/","").replaceAll("_", " ")
    character.main_page = await scrape_main_page(page)

    return character
}
