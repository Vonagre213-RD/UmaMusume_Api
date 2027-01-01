import type { Page } from "playwright";
import type { Character } from "../types/models/character.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { UMAMUSUME_WIKI_BASE_URL } from "../variables/globals.js";
import { scrapeGalleryPage } from "./gallery_page/scrape_gallery_page.js";
import { createCharacterPlaceholderObject } from "./helpers/create_character_placeholder.js";
import scrapeIrlPage from "./irl_page/scrape_irl_page.js";
import { scrapeMainPage } from "./main_page/scrape_main_page.js";

export async function scrapeUmaInformation(uma_page_url: string, mainSite: Page, gallerySite: Page, realLifeSite: Page): Promise<Character> {
    const character: Character = createCharacterPlaceholderObject();
    const fixedUrl = uma_page_url.startsWith("https//") ? uma_page_url.replace("https//", "https://") : uma_page_url;
    const baseUrl = fixedUrl.startsWith("http") ? fixedUrl : `${UMAMUSUME_WIKI_BASE_URL}${fixedUrl}`;
    const pageSlug = baseUrl.replace(`${UMAMUSUME_WIKI_BASE_URL}/`, "");

    await mainSite.goto(baseUrl, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });
    await gallerySite.goto(`${baseUrl}/Gallery`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });
    await realLifeSite.goto(`${UMAMUSUME_WIKI_BASE_URL}/IRL:${pageSlug}`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

    const tasks = [];

    const getMainPage = (async () => {
        character.name = pageSlug.replaceAll("_", " ").replaceAll("%27", "'");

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
