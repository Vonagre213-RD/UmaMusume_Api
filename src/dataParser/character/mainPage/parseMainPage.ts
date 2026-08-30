import type { Character } from "../../../types/models/character.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { parseAppearance } from "./parseAppearance.js";
import { parsePageCategories } from "../../helpers/parsePageCategories.js";
import { parseStudentIntroduction } from "./parseStudentIntroduction.js";
import { parseNamesInOtherLanguages } from "./parseNamesInOtherLanguages.js";
import { parseExternalLinks } from "./parseExternalLinks.js";
import { parseSongDiscography } from "./parseSongDiscography.js";
import { parseRelationships } from "./parseRelationships.js";
import { parseMediaAppearances } from "./parseMediaAppearances.js";
import { parseEventAppearances } from "./parseEventAppearances.js";
import { parseBiography } from "./parseBiography.js";
import { parseTrivia } from "../../helpers/parseTrivia.js";
import { parseBriefIntroduction } from "./parseBriefIntroduction.js";
import { parseInfobox } from "./parseInfobox.js";

export function parseMainPage(character: Character): void {
    if (!character.main_page) {
        return;
    }

    const parsedMainPage: Partial<TMainPage> = {
        id: `main_page-${mainPageTables.mainPages.rows.length}`
    };

    if (character.main_page.appearance) {
        parseAppearance(character.main_page);
    }

    if (character.main_page.pageCategories) {
        parsePageCategories(character.main_page);
    }

    if (character.main_page.studentIntroduction) {
        parseStudentIntroduction(character.main_page);
    }

    if (character.main_page.namesInOtherLanguages) {
        parseNamesInOtherLanguages(character.main_page);
    }

    if (character.main_page.externalLinks) {
        parseExternalLinks(character.main_page);
    }

    if (character.main_page.songDiscography) {
        parseSongDiscography(character.main_page);
    }

    if (character.main_page.relationships) {
        parseRelationships(character.main_page);
    }

    if (character.main_page.mediaAppearances) {
        parseMediaAppearances(character.main_page);
    }

    if (character.main_page.eventAppearances) {
        parseEventAppearances(character.main_page);
    }

    if (character.main_page.biography) {
        parseBiography(character.main_page, parsedMainPage);
    }

    if (character.main_page.trivia) {
        parseTrivia(character.main_page);
    }

    if (character.main_page.briefIntroduction) {
        parseBriefIntroduction(character.main_page, parsedMainPage);
    }

    if (character.main_page.infobox) {
        parseInfobox(character.name, character.main_page);
    }

    insertToTable(mainPageTables.mainPages, parsedMainPage.id!, parsedMainPage as TMainPage);
}
