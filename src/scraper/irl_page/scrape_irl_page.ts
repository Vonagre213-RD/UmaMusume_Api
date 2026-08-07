import type { Page } from "playwright";
import scrapeHorseQuote from "./scrape_horse_quote.js";
import { isOk } from "../../types/result.js";
import scrapeHorseRacingCareer from "./scrape_horse_racing_career.js";
import scrapeHorseIntroduction from "./scrape_horse_introduction.js";
import scrapeHorseRetirementAndDeath from "./scrape_horse_retirement_and_death.js";
import scrapeHorseHonors from "./scrape_horse_honors.js";
import scrapeHorseRaceRecords from "./scrape_horse_race_records.js";
import scrapeHorsePedigree from "./scrape_horse_pedigree.js";
import scrapeHorseRelationships from "./scrape_horse_relationships.js";
import { scrapeTrivia } from "../main_page/scrape_trivia.js";
import scrapeExternalLinks from "../main_page/scrape_external_links.js";
import scrapeCategories from "../main_page/scrape_categories.js";
import scrapeHorseNotes from "./scrape_horse_notes.js";
import { SELECTORS } from "../../variables/globals.js";
import { scrapeHorseInfobox } from "./scrape_horse_infobox.js";
import type { IrlPage } from "../../types/models/irl_page/irl_page.js";
import scrapeHorseNameOrigin from "./scrape_horse_name_origin.js";
import scrapeHorseBackground from "./scrape_horse_background.js";
import scrapeHorseBreedingCareer from "./scrape_horse_breeding_career.js";
import scrapeHorseBreedingRecord from "./scrape_horse_breeding_records.js";
import scrapeHorseRetirementAndBreedingCareer from "./scrape_horse_retirement_breeding_career.js";


export default async function scrapeIrlPage(page: Page): Promise<IrlPage | null> {

    const isNotAPage = await page.locator(SELECTORS.noArticleText).isVisible({ timeout: 3000 })

    if (isNotAPage == true) {
        return null
    }


    const irlData: IrlPage = {
    }

    let horseQuote = await scrapeHorseQuote(page)
    if (isOk(horseQuote)) {
        irlData.irlHorseQuote = horseQuote.value
    }

    let horseIntroduction = await scrapeHorseIntroduction(page)
    if (isOk(horseIntroduction)) {
        irlData.introduction = horseIntroduction.value
    }

    let horseNameOrigin = await scrapeHorseNameOrigin(page)
    if (isOk(horseNameOrigin)) {
        irlData.nameOrigin = horseNameOrigin.value
    }

    let horseRacingCareer = await scrapeHorseRacingCareer(page)
    if (isOk(horseRacingCareer)) {
        irlData.racingCareer = horseRacingCareer.value
    }

    let horseDeathAndRetirement = await scrapeHorseRetirementAndDeath(page)
    if (isOk(horseDeathAndRetirement)) {
        irlData.deathAndRetirement = horseDeathAndRetirement.value
    }

    let horseHonors = await scrapeHorseHonors(page)
    if (isOk(horseHonors)) {
        irlData.honors = horseHonors.value
    }

    let relationships = await scrapeHorseRelationships(page)
    if (isOk(relationships)) {
        irlData.relationships = relationships.value
    }

    let raceRecords = await scrapeHorseRaceRecords(page)
    if (isOk(raceRecords)) {
        irlData.raceRecord = raceRecords.value
    }

    let pedigree = await scrapeHorsePedigree(page)
    if (isOk(pedigree)) {
        irlData.pedigree = pedigree.value
    }

    let trivia = await scrapeTrivia(page)
    if (isOk(trivia)) {
        irlData.trivia = trivia.value
    }

    let references = await scrapeExternalLinks(page)
    if (isOk(references)) {
        irlData.externalReferences = references.value
    }

    let pageCategories = await scrapeCategories(page)
    if (isOk(pageCategories)) {
        irlData.categories = pageCategories.value
    }

    let notes = await scrapeHorseNotes(page)
    if (isOk(notes)) {
        irlData.notes = notes.value
    }

    let infobox = await scrapeHorseInfobox(page)
    if (isOk(infobox)) {
        irlData.infobox = infobox.value
    }

    let background = await scrapeHorseBackground(page)
    if (isOk(background)) {
        irlData.background = background.value
    }

    let breedingCareer = await scrapeHorseBreedingCareer(page)
    if (isOk(breedingCareer)) {
        irlData.breedingCareer = breedingCareer.value
    }

    let breeding_record = await scrapeHorseBreedingRecord(page)
    if (isOk(breeding_record)) {
        irlData.breedingRecord = breeding_record.value
    }


    let retirement_and_breedingCareerParagraphs = await scrapeHorseRetirementAndBreedingCareer(page)

    if (isOk(retirement_and_breedingCareerParagraphs)) {

        irlData.retirementAndBreedingCareer = retirement_and_breedingCareerParagraphs.value

    }

    return irlData

}

