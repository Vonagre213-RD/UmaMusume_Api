import type { Page } from "playwright"
import { scrapeBiography } from "./scrape_biography.js";
import { isOk } from "../../types/result.js";
import { scrapeAppearance } from "./scrape_appearance.js";
import { scrapeUmaRelationships } from "./scrape_uma_relationships.js";
import scrapeMediaAppearances from "./scrape_media_appearances.js";
import scrapeEventAppearances from "./scrape_event_appearances.js";
import { scrapeSongDiscography } from "./scrape_song_discography.js";
import { scrapeTrivia } from "./scrape_trivia.js";
import scrapeExternalLinks from "./scrape_external_links.js";
import scrapeCategories from "./scrape_categories.js";
import scrapeStudentIntroduction from "./scrape_student_introduction.js";
import { scrapeCharacterInfobox } from "../helpers/scrape_character_infobox.js";
import { scrapeNameInOtherLanguages } from "./scrape_names_in_other_languages.js";
import type { CharacterMainPage } from "../../types/models/character.js";
import { SELECTORS } from "../../variables/globals.js";

export async function scrapeMainPage(page: Page): Promise<CharacterMainPage | null> {

    const character: CharacterMainPage = {}

    if (await page.locator(SELECTORS.infoboxFollowingParagraph).isVisible({ timeout: 1000 })) {
        let briefIntroduction = await page.locator(SELECTORS.infoboxFollowingParagraph).innerText()

        character.briefIntroduction = briefIntroduction

    }


    const biographySection = await scrapeBiography(page)
    if (isOk(biographySection)) {
        character.biography = biographySection.value
    }

    const appearance = await scrapeAppearance(page)
    if (isOk(appearance)) {
        character.appearance = appearance.value
    }

    const relationships = await scrapeUmaRelationships(page)
    if (isOk(relationships)) {
        character.relationships = relationships.value
    }

    const mediaAppearances = await scrapeMediaAppearances(page)
    if (isOk(mediaAppearances)) {
        character.mediaAppearances = mediaAppearances.value
    }

    const eventAppearances = await scrapeEventAppearances(page)
    if (isOk(eventAppearances)) {
        character.eventAppearances = eventAppearances.value
    }

    const songDiscography = await scrapeSongDiscography(page)
    if (isOk(songDiscography)) {
        character.songDiscography = songDiscography.value
    }

    const namesInOtherLanguages = await scrapeNameInOtherLanguages(page)
    if (isOk(namesInOtherLanguages)) {
        character.namesInOtherLanguages = namesInOtherLanguages.value
    }

    const trivia = await scrapeTrivia(page)
    if (isOk(trivia)) {
        character.trivia = trivia.value
    }

    const externalLinks = await scrapeExternalLinks(page)
    if (isOk(externalLinks)) {
        character.externalLinks = externalLinks.value
    }

    const categories = await scrapeCategories(page)
    if (isOk(categories)) {
        character.pageCategories = categories.value
    }

    const studentIntroduction = await scrapeStudentIntroduction(page)
    if (isOk(studentIntroduction)) {
        character.studentIntroduction = studentIntroduction.value
    }

    const infobox = await scrapeCharacterInfobox(page)
    if (isOk(infobox)) {
        character.infobox = infobox.value
    }


    return character
}
