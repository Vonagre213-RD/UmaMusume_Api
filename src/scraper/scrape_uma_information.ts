import type { Page } from "playwright";
import type { Character } from "../types/models/character.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { UMAMUSUME_WIKI_BASE_URL } from "../variables/globals.js";
import { scrapeGalleryPage } from "./gallery_page/scrape_gallery_page.js";
import { createCharacterPlaceholderObject } from "./helpers/create_character_placeholder.js";
import scrapeIrlPage from "./irl_page/scrape_irl_page.js";
import { scrapeMainPage } from "./main_page/scrape_main_page.js";
import he from "he";

export async function scrapeUmaInformation(uma_page_url: string, mainSite: Page, gallerySite: Page, realLifeSite: Page): Promise<Character> {
    const character: Character = createCharacterPlaceholderObject();

    await mainSite.goto(`${UMAMUSUME_WIKI_BASE_URL}${uma_page_url}`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });
    await gallerySite.goto(`${UMAMUSUME_WIKI_BASE_URL}${uma_page_url}/Gallery`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });
    await realLifeSite.goto(`${UMAMUSUME_WIKI_BASE_URL}/IRL:${uma_page_url.replace("/", "")}`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

    const tasks = [];

    const getMainPage = (async () => {
        character.name = uma_page_url.replace("/", "").replaceAll("_", " ").replaceAll("%27", "'");

        if (character.name === "Trainer") {
            character.name = "Team Spica Trainer";
        }

        character.main_page = await scrapeMainPage(mainSite);
    })();

    const getGalleryPage = (async () => {
        character.gallery_page = await scrapeGalleryPage(gallerySite);
    })();

    const getIrlPage = (async () => {
        character.irl_page = await scrapeIrlPage(realLifeSite);
    })();

    tasks.push(getMainPage);
    tasks.push(getGalleryPage);
    tasks.push(getIrlPage);

    await Promise.all(tasks);
    return character;
}
