import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { parseAppearance } from "./parseAppearance.js";
import { parsePageCategories } from "./parsePageCategories.js";
import { parseStudentIntroduction } from "./parseStudentIntroduction.js";
import { parseNamesInOtherLanguages } from "./parseNamesInOtherLanguages.js";
import { parseExternalLinks } from "./parseExternalLinks.js";
import { parseSongDiscography } from "./parseSongDiscography.js";
import { parseRelationships } from "./parseRelationships.js";
import { parseMediaAppearances } from "./parseMediaAppearances.js";
import { parseEventAppearances } from "./parseEventAppearances.js";
import { parseBiography } from "./parseBiography.js";
import { parseTrivia } from "./parseTrivia.js";
import { parseBriefIntroduction } from "./parseBriefIntroduction.js";
import { parseInfobox } from "./parseInfobox.js";

export function parseMainPage(mainPage: CharacterMainPage): void {
    const parsedMainPage: Partial<TMainPage> = {
        id: `main_page-${mainPageTables.mainPages.rows.length}`
    };

    if (mainPage.appearance) {
        parseAppearance(mainPage);
    }

    if (mainPage.pageCategories) {
        parsePageCategories(mainPage);
    }

    if (mainPage.studentIntroduction) {
        parseStudentIntroduction(mainPage);
    }

    if (mainPage.namesInOtherLanguages) {
        parseNamesInOtherLanguages(mainPage);
    }

    if (mainPage.externalLinks) {
        parseExternalLinks(mainPage);
    }

    if (mainPage.songDiscography) {
        parseSongDiscography(mainPage);
    }

    if (mainPage.relationships) {
        parseRelationships(mainPage);
    }

    if (mainPage.mediaAppearances) {
        parseMediaAppearances(mainPage);
    }

    if (mainPage.eventAppearances) {
        parseEventAppearances(mainPage);
    }

    if (mainPage.biography) {
        parseBiography(mainPage, parsedMainPage);
    }

    if (mainPage.trivia) {
        parseTrivia(mainPage);
    }

    if (mainPage.briefIntroduction) {
        parseBriefIntroduction(mainPage, parsedMainPage);
    }

    if (mainPage.infobox) {
        parseInfobox(mainPage);
    }

    insertToTable(mainPageTables.mainPages, parsedMainPage.id!, parsedMainPage as TMainPage);
}
