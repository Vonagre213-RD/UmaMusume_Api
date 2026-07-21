import type { Page } from "playwright"
import { scrape_biography } from "./scrape_biography.js";
import { isOk } from "../../types/result.js";
import { scrape_appearance } from "./scrape_appearance.js";
import { scrape_uma_relationships } from "./scrape_uma_relationships.js";
import scrape_media_appearances from "./scrape_media_appearances.js";
import scrape_event_appearances from "./scrape_event_appearances.js";
import { scrape_song_discography } from "./scrape_song_discography.js";
import { scrape_trivia } from "./scrape_trivia.js";
import scrape_external_links from "./scrape_external_links.js";
import scrape_categories from "./scrape_categories.js";
import scrape_student_introduction from "./scrape_student_introduction.js";
import { scrape_character_infobox } from "../helpers/scrape_character_infobox.js";
import { scrape_name_in_other_languages } from "./scrape_names_in_other_languages.js";
import type { Character_Main_Page } from "../../types/models/character.js";

export async function scrape_main_page(page: Page): Promise<Character_Main_Page | null> {

    let brief_introduction: null | string = null

    if (await page.locator("table.infobox + p").isVisible({ timeout: 1000 })) {
       brief_introduction = await page.locator("table.infobox + p").innerText()
    }
    const biography_section = await scrape_biography(page)

    if (!isOk(biography_section)) {
        return null
    }

    const appearance = await scrape_appearance(page)

    if (!isOk(appearance)) {
        return null
    }

    const relationships = await scrape_uma_relationships(page)

    if (!isOk(relationships)) {
        return null
    }

    const media_appearances = await scrape_media_appearances(page)
    if (!isOk(media_appearances)) {
        return null
    }

    const event_appearances = await scrape_event_appearances(page)

    if (!isOk(event_appearances)) {
        return null
    }
    const song_discography = await scrape_song_discography(page)

    if (!isOk(song_discography)) {
        return null
    }

    const names_in_other_languages = await scrape_name_in_other_languages(page)

    if (!isOk(names_in_other_languages)) {
        return null
    }

    const trivia = await scrape_trivia(page)

    if (!isOk(trivia)) {
        return null
    }

    const external_links = await scrape_external_links(page)

    if (!isOk(external_links)) {
        return null
    }

    const categories = await scrape_categories(page)

    if (!isOk(categories)) {
        return null
    }
    const student_introduction = await scrape_student_introduction(page)

    if (!isOk(student_introduction)) {
        return null
    }

    const infobox = await scrape_character_infobox(page)

    if (!isOk(infobox)) {

        return null
    }


    const character: Character_Main_Page = {

        brief_introduction: brief_introduction,
        biography: biography_section.value,
        appearance: appearance.value,
        event_appearances: event_appearances.value,
        relationships: relationships.value,
        song_discography: song_discography.value,
        trivia: trivia.value,
        external_links: external_links.value,
        page_categories: categories.value,
        infobox: infobox.value,
        student_introduction: student_introduction.value,
        names_in_other_languages: names_in_other_languages.value


    }

    return character
}
