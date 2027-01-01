import type { TIrlPage } from "../../../types/dataParser/character/irlPage/irlPage.js";
import type { Character } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";
import { parseBackground } from "./parseBackground.js";
import { parseBreedingCareer } from "./parseBreedingCareer.js";
import { parseBreedingRecord } from "./parseBreedingRecord.js";
import { parseDeathAndRetirement } from "./parseDeathAndRetirement.js";
import { parseExternalReferences } from "./parseExternalReferences.js";
import { parseHonors } from "./parseHonors.js";
import { parseInfobox } from "./parseInfobox.js";
import { parseIrlQuote } from "./parseIrlQuote.js";
import { parseNotes } from "./parseNotes.js";
import { parsePageCategoriesIrl } from "./parsePageCategoriesIrl.js";
import { parsePedigree } from "./parsePedigree.js";
import { parseRaceRecord } from "./parseRaceRecord.js";
import { parseRacingCareer } from "./parseRacingCareer.js";
import { parseRelationships } from "./parseRelationships.js";
import { parseRetirement } from "./parseRetirement.js";
import { parseRetirementAndBreedingCareer } from "./parseRetirementAndBreedingCareer.js";
import { parseTriviaIrl } from "./parseTriviaIrl.js";

export function parseIrlPage(character: Character, characterId: string): string | null {
    if (!character.irl_page) {
        return null;
    }

    const parsedIrlPage: TIrlPage = {
        id: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
        characterId,
        introduction: null,
        nameOrigin: null,
        quoteId: null,
        racingCareerId: null,
        horseId: null,
        breedingRecordId: null,
        infoboxId: null
    };
    parsedIrlPage.introduction = character.irl_page.introduction ?? null;
    parsedIrlPage.nameOrigin = character.irl_page.nameOrigin ?? null;
    if (character.irl_page.irlHorseQuote) {
        const id = parseIrlQuote(character.irl_page.irlHorseQuote);

        parsedIrlPage.quoteId = id;
    }

    if (character.irl_page.racingCareer) {
        parsedIrlPage.racingCareerId = parseRacingCareer(character.irl_page.racingCareer);
    }

    if (character.irl_page.deathAndRetirement) {
        parseDeathAndRetirement(character.irl_page.deathAndRetirement);
    }

    if (character.irl_page.retirementAndBreedingCareer) {
        parseRetirementAndBreedingCareer(character.irl_page.retirementAndBreedingCareer);
    }

    if (character.irl_page.retirement) {
        parseRetirement(character.irl_page.retirement);
    }

    if (character.irl_page.background) {
        parseBackground(character.irl_page.background);
    }

    if (character.irl_page.breedingCareer) {
        parseBreedingCareer(character.irl_page.breedingCareer);
    }

    if (character.irl_page.honors) {
        parseHonors(character.irl_page.honors);
    }

    if (character.irl_page.relationships) {
        parseRelationships(character.irl_page.relationships);
    }

    if (character.irl_page.raceRecord) {
        parseRaceRecord(character.irl_page.raceRecord);
    }

    if (character.irl_page.pedigree) {
        parsedIrlPage.horseId = parsePedigree(character.irl_page.pedigree);
    }

    if (character.irl_page.trivia) {
        parseTriviaIrl(character.irl_page);
    }

    if (character.irl_page.breedingRecord) {
        const id = parseBreedingRecord(character.irl_page.breedingRecord);
        parsedIrlPage.breedingRecordId = id;
    }

    if (character.irl_page.externalReferences) {
        parseExternalReferences(character.irl_page.externalReferences);
    }

    if (character.irl_page.notes) {
        parseNotes(character.irl_page.notes);
    }

    if (character.irl_page.categories) {
        parsePageCategoriesIrl(character.irl_page);
    }

    if (character.irl_page.infobox) {
        const id = parseInfobox(character.irl_page.infobox);
        parsedIrlPage.infoboxId = id;
    }

    insertToTable(irlPageTables.tables.irlPages, parsedIrlPage.id!, parsedIrlPage);

    return parsedIrlPage.id!;
}
