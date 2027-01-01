import type { TBiography, TBiographyBackground, TWikitableEntry, TWikitableDescription } from "../../../types/dataParser/character/mainPage/biography.js";
import type { TIntroduction, TIntroductionDescriptionParagraph } from "../../../types/dataParser/character/mainPage/introduction.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseBiography(mainPage: CharacterMainPage, parsedMainPage: Partial<TMainPage>): void {
	if (mainPage.biography) {
		const biography: Partial<TBiography> = {
			id: `biography-${mainPageTables.tables.biographies.rows.length}`,
			mainPageId: parsedMainPage.id!,
			quote: mainPage.biography.quote
		};

		if (mainPage.biography.background) {
			for (const paragraph of mainPage.biography.background) {
				const biographyBackground: TBiographyBackground = {
					id: `biography_background-${mainPageTables.tables.biographyBackgrounds.rows.length}`,
					biographyId: biography.id!,
					text: paragraph
				};

				insertToTable(mainPageTables.tables.biographyBackgrounds, biographyBackground.id, biographyBackground);
			}
		}

		if (mainPage.biography.introduction) {
			const introduction: TIntroduction = { id: `introductions-${mainPageTables.tables.introductions.rows.length}`, franchise: mainPage.biography.introduction.franchise };
			biography.introductionId = introduction.id;

			insertToTable(mainPageTables.tables.introductions, introduction.id, introduction);

			for (const paragraph of mainPage.biography.introduction.description) {
				const introductionParagraph: TIntroductionDescriptionParagraph = {
					id: `introduction_description_paragraph-${mainPageTables.tables.introductionDescriptions.rows.length}`,
					text: paragraph,
					introductionId: introduction.id
				};

				insertToTable(mainPageTables.tables.introductionDescriptions, introductionParagraph.id, introductionParagraph);
			}
		}

		if (mainPage.biography.wikitable) {
			for (const wikitableEntry of mainPage.biography.wikitable) {
				const twikitableEntry: TWikitableEntry = {
					id: `wikitable_entry-${mainPageTables.tables.wikitableEntries.rows.length}`,
					biographyId: biography.id!,
					trait: wikitableEntry.trait
				};

				for (const description of wikitableEntry.description) {
					const descriptionEntry: TWikitableDescription = {
						id: `wikitable_description-${mainPageTables.tables.wikitableDescriptions.rows.length}`,
						wikitableEntryId: twikitableEntry.id,
						text: description
					};

					insertToTable(mainPageTables.tables.wikitableDescriptions, descriptionEntry.id, descriptionEntry);
				}

				insertToTable(mainPageTables.tables.wikitableEntries, twikitableEntry.id, twikitableEntry);
			}
		}

		insertToTable(mainPageTables.tables.biographies, biography.id!, biography as TBiography);

		parsedMainPage.biographyId = biography.id!;
	}
}
