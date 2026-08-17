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
import scrapeHorseRetirementAndDeath from "./scrape_horse_retirement_and_death.js";
import scrapeHorseRetirementAndBreedingCareer from "./scrape_horse_retirement_breeding_career.js";

export default async function scrapeIrlPage(page: Page): Promise<IrlPage | null> {
	const isNotAPage = await page.locator(SELECTORS.noArticleText).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	if (isNotAPage === true) {
		return null;
	}

	const irlData: IrlPage = {};

	const horseQuote = await scrapeHorseQuote(page);
	if (isOk(horseQuote)) {
		irlData.irlHorseQuote = horseQuote.value;
	}

	const horseIntroduction = await scrapeHorseIntroduction(page);
	if (isOk(horseIntroduction)) {
		irlData.introduction = horseIntroduction.value;
	}

	const horseNameOrigin = await scrapeHorseNameOrigin(page);
	if (isOk(horseNameOrigin)) {
		irlData.nameOrigin = horseNameOrigin.value;
	}

	const horseRacingCareer = await scrapeHorseRacingCareer(page);
	if (isOk(horseRacingCareer)) {
		irlData.racingCareer = horseRacingCareer.value;
	}

	const horseDeathAndRetirement = await scrapeHorseRetirementAndDeath(page);
	if (isOk(horseDeathAndRetirement)) {
		irlData.deathAndRetirement = horseDeathAndRetirement.value;
	}

	const horseHonors = await scrapeHorseHonors(page);
	if (isOk(horseHonors)) {
		irlData.honors = horseHonors.value;
	}

	const relationships = await scrapeHorseRelationships(page);
	if (isOk(relationships)) {
		irlData.relationships = relationships.value;
	}

	const raceRecords = await scrapeHorseRaceRecords(page);
	if (isOk(raceRecords)) {
		irlData.raceRecord = raceRecords.value;
	}

	const pedigree = await scrapeHorsePedigree(page);
	if (isOk(pedigree)) {
		irlData.pedigree = pedigree.value;
	}

	const trivia = await scrapeTrivia(page);
	if (isOk(trivia)) {
		irlData.trivia = trivia.value;
	}

	const references = await scrapeExternalLinks(page);
	if (isOk(references)) {
		irlData.externalReferences = references.value;
	}

	const pageCategories = await scrapeCategories(page);
	if (isOk(pageCategories)) {
		irlData.categories = pageCategories.value;
	}

	const notes = await scrapeHorseNotes(page);
	if (isOk(notes)) {
		irlData.notes = notes.value;
	}

	const infobox = await scrapeHorseInfobox(page);
	if (isOk(infobox)) {
		irlData.infobox = infobox.value;
	}

	const background = await scrapeHorseBackground(page);
	if (isOk(background)) {
		irlData.background = background.value;
	}

	const breedingCareer = await scrapeHorseBreedingCareer(page);
	if (isOk(breedingCareer)) {
		irlData.breedingCareer = breedingCareer.value;
	}

	const breeding_record = await scrapeHorseBreedingRecord(page);
	if (isOk(breeding_record)) {
		irlData.breedingRecord = breeding_record.value;
	}

	const retirement_and_breedingCareerParagraphs = await scrapeHorseRetirementAndBreedingCareer(page);

	if (isOk(retirement_and_breedingCareerParagraphs)) {
		irlData.retirementAndBreedingCareer = retirement_and_breedingCareerParagraphs.value;
	}

	return irlData;
}
