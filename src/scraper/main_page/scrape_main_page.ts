import type { Page } from "playwright";
import type { CharacterMainPage } from "../../types/models/character.js";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { scrapeCharacterInfobox } from "../helpers/scrape_character_infobox.js";
import { scrapeAppearance } from "./scrape_appearance.js";
import { scrapeBiography } from "./scrape_biography.js";
import scrapeCategories from "./scrape_categories.js";
import scrapeEventAppearances from "./scrape_event_appearances.js";
import scrapeExternalLinks from "./scrape_external_links.js";
import scrapeMediaAppearances from "./scrape_media_appearances.js";
import { scrapeNameInOtherLanguages } from "./scrape_names_in_other_languages.js";
import { scrapeSongDiscography } from "./scrape_song_discography.js";
import scrapeStudentIntroduction from "./scrape_student_introduction.js";
import { scrapeTrivia } from "./scrape_trivia.js";
import { scrapeUmaRelationships } from "./scrape_uma_relationships.js";

export async function scrapeMainPage(page: Page): Promise<CharacterMainPage | null> {
    const character: CharacterMainPage = {};

    if (await page.locator(SELECTORS.infoboxFollowingParagraph).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
        const briefIntroduction = await page.locator(SELECTORS.infoboxFollowingParagraph).innerText();

        character.briefIntroduction = briefIntroduction;
    }
    const [biographySection, appearance, relationships, mediaAppearances, eventAppearances, songDiscography, namesInOtherLanguages, trivia, externalLinks, categories] = await Promise.all([
        scrapeBiography(page),
        scrapeAppearance(page),
        scrapeUmaRelationships(page),
        scrapeMediaAppearances(page),
        scrapeEventAppearances(page),
        scrapeSongDiscography(page),
        scrapeNameInOtherLanguages(page),
        scrapeTrivia(page),
        scrapeExternalLinks(page),
        scrapeCategories(page)
    ]);

    if (isOk(biographySection)) {
        character.biography = biographySection.value;
    }

    if (isOk(appearance)) {
        character.appearance = appearance.value;
    }

    if (isOk(relationships)) {
        character.relationships = relationships.value;
    }

    if (isOk(mediaAppearances)) {
        character.mediaAppearances = mediaAppearances.value;
    }

    if (isOk(eventAppearances)) {
        character.eventAppearances = eventAppearances.value;
    }

    if (isOk(songDiscography)) {
        character.songDiscography = songDiscography.value;
    }

    if (isOk(namesInOtherLanguages)) {
        character.namesInOtherLanguages = namesInOtherLanguages.value;
    }

    if (isOk(trivia)) {
        character.trivia = trivia.value;
    }

    if (isOk(externalLinks)) {
        character.externalLinks = externalLinks.value;
    }

    if (isOk(categories)) {
        character.pageCategories = categories.value;
    }
    const studentIntroduction = await scrapeStudentIntroduction(page);
    const infobox = await scrapeCharacterInfobox(page);
    if (isOk(studentIntroduction)) {
        character.studentIntroduction = studentIntroduction.value;
    }

    if (isOk(infobox)) {
        character.infobox = infobox.value;
    }

    return character;
}
