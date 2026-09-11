import type { Page } from "playwright";
import type { IrlPage } from "../../types/models/irl_page/irl_page.js";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import scrapeCategories from "../main_page/scrape_categories.js";
import scrapeExternalLinks from "../main_page/scrape_external_links.js";
import { scrapeTrivia } from "../main_page/scrape_trivia.js";
import scrapeHorseBackground from "./scrape_horse_background.js";
import scrapeHorseBreedingCareer from "./scrape_horse_breeding_career.js";
import scrapeHorseBreedingRecord from "./scrape_horse_breeding_records.js";
import scrapeHorseHonors from "./scrape_horse_honors.js";
import { scrapeHorseInfobox } from "./scrape_horse_infobox.js";
import scrapeHorseIntroduction from "./scrape_horse_introduction.js";
import scrapeHorseNameOrigin from "./scrape_horse_name_origin.js";
import scrapeHorseNotes from "./scrape_horse_notes.js";
import scrapeHorsePedigree from "./scrape_horse_pedigree.js";
import scrapeHorseQuote from "./scrape_horse_quote.js";
import scrapeHorseRaceRecords from "./scrape_horse_race_records.js";
import scrapeHorseRacingCareer from "./scrape_horse_racing_career.js";
import scrapeHorseRelationships from "./scrape_horse_relationships.js";
import scrapeHorseRetirement from "./scrape_horse_retirement.js";
import scrapeHorseRetirementAndDeath from "./scrape_horse_retirement_and_death.js";
import scrapeHorseRetirementAndBreedingCareer from "./scrape_horse_retirement_breeding_career.js";

export default async function scrapeIrlPage(page: Page): Promise<IrlPage | null> {
    const isNotAPage = await page.locator(SELECTORS.noArticleText).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (isNotAPage === true) {
        return null;
    }

    const irlData: IrlPage = {};

    const [horseQuote, horseIntroduction, horseNameOrigin, horseRacingCareer, horseDeathAndRetirement, horseHonors, relationships, raceRecords, pedigree, trivia, references, pageCategories, notes, infobox, background, breedingCareer, breeding_record, retirement_and_breedingCareerParagraphs, retirement] =
        await Promise.all([
            scrapeHorseQuote(page),
            scrapeHorseIntroduction(page),
            scrapeHorseNameOrigin(page),
            scrapeHorseRacingCareer(page),
            scrapeHorseRetirementAndDeath(page),
            scrapeHorseHonors(page),
            scrapeHorseRelationships(page),
            scrapeHorseRaceRecords(page),
            scrapeHorsePedigree(page),
            scrapeTrivia(page),
            scrapeExternalLinks(page),
            scrapeCategories(page),
            scrapeHorseNotes(page),
            scrapeHorseInfobox(page),
            scrapeHorseBackground(page),
            scrapeHorseBreedingCareer(page),
            scrapeHorseBreedingRecord(page),
            scrapeHorseRetirementAndBreedingCareer(page),
            scrapeHorseRetirement(page)
        ]);
    if (isOk(horseQuote)) {
        irlData.irlHorseQuote = horseQuote.value;
    }

    if (isOk(horseIntroduction)) {
        irlData.introduction = horseIntroduction.value;
    }

    if (isOk(horseNameOrigin)) {
        irlData.nameOrigin = horseNameOrigin.value;
    }

    if (isOk(horseRacingCareer)) {
        irlData.racingCareer = horseRacingCareer.value;
    }

    if (isOk(horseDeathAndRetirement)) {
        irlData.deathAndRetirement = horseDeathAndRetirement.value;
    }

    if (isOk(horseHonors)) {
        irlData.honors = horseHonors.value;
    }

    if (isOk(relationships)) {
        irlData.relationships = relationships.value;
    }

    if (isOk(raceRecords)) {
        irlData.raceRecord = raceRecords.value;
    }

    if (isOk(pedigree)) {
        irlData.pedigree = pedigree.value;
    }

    if (isOk(trivia)) {
        irlData.trivia = trivia.value;
    }

    if (isOk(references)) {
        irlData.externalReferences = references.value;
    }

    if (isOk(pageCategories)) {
        irlData.categories = pageCategories.value;
    }

    if (isOk(notes)) {
        irlData.notes = notes.value;
    }

    if (isOk(infobox)) {
        irlData.infobox = infobox.value;
    }

    if (isOk(background)) {
        irlData.background = background.value;
    }

    if (isOk(breedingCareer)) {
        irlData.breedingCareer = breedingCareer.value;
    }

    if (isOk(breeding_record)) {
        irlData.breedingRecord = breeding_record.value;
    }

    if (isOk(retirement_and_breedingCareerParagraphs)) {
        irlData.retirementAndBreedingCareer = retirement_and_breedingCareerParagraphs.value;
    }
    if (isOk(retirement)) {
        irlData.retirement = retirement.value;
    }

    return irlData;
}
