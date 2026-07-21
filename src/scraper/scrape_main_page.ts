import type { Page } from "playwright"
import { scrape_biography } from "./main_page/scrape_biography.js";
import { isOk } from "../types/result.js";
import { scrape_appearance } from "./main_page/scrape_appearance.js";
import { scrape_uma_relationships } from "./main_page/scrape_uma_relationships.js";
import scrape_media_appearances from "./main_page/scrape_media_appearances.js";
import scrape_event_appearances from "./main_page/scrape_event_appearances.js";

export async function scrape_main_page(page: Page) {
    const biography_section = await scrape_biography(page)

    if (!isOk(biography_section)) {
        return
    }

    const appearance = await scrape_appearance(page)

    if (!isOk(appearance)) {
        return
    }

    const relationships = await scrape_uma_relationships(page)

    if (!isOk(relationships)) {
        return
    }

    const media_appearances = await scrape_media_appearances(page)
    if (!isOk(media_appearances)) {
        return
    }

    const event_appearances = await scrape_event_appearances(page)

    if (!isOk(event_appearances)) {
        return
    }
}

