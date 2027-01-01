import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import type { Character } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { parsePageCategories } from "../../helpers/parsePageCategories.js";
import { parseTrivia } from "../../helpers/parseTrivia.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";
import { parseAppearance } from "./parseAppearance.js";
import { parseBiography } from "./parseBiography.js";
import { parseBriefIntroduction } from "./parseBriefIntroduction.js";
import { parseEventAppearances } from "./parseEventAppearances.js";
import { parseExternalLinks } from "./parseExternalLinks.js";
import { parseInfobox } from "./parseInfobox.js";
import { parseMediaAppearances } from "./parseMediaAppearances.js";
import { parseNamesInOtherLanguages } from "./parseNamesInOtherLanguages.js";
import { parseRelationships } from "./parseRelationships.js";
import { parseSongDiscography } from "./parseSongDiscography.js";
import { parseStudentIntroduction } from "./parseStudentIntroduction.js";

export function parseMainPage(character: Character): string | null {
	if (!character.main_page) {
		return null;
	}

	const parsedMainPage: Partial<TMainPage> = {
		id: `main_page-${mainPageTables.tables.mainPages.rows.length}`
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

	insertToTable(mainPageTables.tables.mainPages, parsedMainPage.id!, parsedMainPage as TMainPage);

	return parsedMainPage.id!;
}
