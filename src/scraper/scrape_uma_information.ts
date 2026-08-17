import type { Page } from "playwright";
import type { Character } from "../types/models/character.js";
import { UMAMUSUME_WIKI_BASE_URL } from "../variables/globals.js";
import { scrapeGalleryPage } from "./gallery_page/scrape_gallery_page.js";
import { createCharacterPlaceholderObject } from "./helpers/create_character_placeholder.js";
import scrapeIrlPage from "./irl_page/scrape_irl_page.js";
import { scrapeMainPage } from "./main_page/scrape_main_page.js";

export async function scrapeUmaInformation(uma_page_url: string, page: Page): Promise<Character> {
	await page.goto(`${UMAMUSUME_WIKI_BASE_URL}${uma_page_url}`);

	const character: Character = createCharacterPlaceholderObject();

	character.name = uma_page_url.replace("/", "").replaceAll("_", " ");
	character.main_page = await scrapeMainPage(page);

	await page.goto(`${UMAMUSUME_WIKI_BASE_URL}${uma_page_url}/Gallery`);
	character.gallery_page = await scrapeGalleryPage(page);

	await page.goto(`${UMAMUSUME_WIKI_BASE_URL}/IRL:${uma_page_url.replace("/", "")}`);
	character.irl_page = await scrapeIrlPage(page);
	return character;
}
