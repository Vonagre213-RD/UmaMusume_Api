import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TBiography, TBiographyBackground, TWikitable_Entry, TWikitableDescription } from "../../../types/dataParser/character/mainPage/biography.js";
import type { TIntroduction, TIntroductionDescriptionParagraph } from "../../../types/dataParser/character/mainPage/introduction.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseBiography(mainPage: CharacterMainPage, parsedMainPage: Partial<TMainPage>): void {
    if (mainPage.biography) {
        const biography: Partial<TBiography> = {
            id: `biography-${mainPageTables.biographies.rows.length}`,
            quote: mainPage.biography.quote
        };

        if (mainPage.biography.background) {
            for (const paragraph of mainPage.biography.background) {
                const biographyBackground: TBiographyBackground = {
                    id: `biography_background-${mainPageTables.biographyBackgrounds.rows.length}`,
                    biographyId: biography.id!,
                    text: paragraph
                };

                insertToTable(mainPageTables.biographyBackgrounds, biographyBackground.id, biographyBackground);
            }
        }

        if (mainPage.biography.introduction) {
            const introduction: TIntroduction = { id: `introductions-${mainPageTables.introductions.rows.length}`, franchise: mainPage.biography.introduction.franchise };
            biography.introductionId = introduction.id;

            insertToTable(mainPageTables.introductions, introduction.id, introduction);

            for (const paragraph of mainPage.biography.introduction.description) {
                const introductionParagraph: TIntroductionDescriptionParagraph = {
                    id: `introduction_description_paragraph-${mainPageTables.introductionDescriptions.rows.length}`,
                    text: paragraph,
                    introductionId: introduction.id
                };

                insertToTable(mainPageTables.introductionDescriptions, introductionParagraph.id, introductionParagraph);
            }
        }

        if (mainPage.biography.wikitable) {
            for (const wikitableEntry of mainPage.biography.wikitable) {
                const twikitableEntry: TWikitable_Entry = {
                    id: `wikitable_entry-${mainPageTables.wikitableEntries.rows.length}`,
                    biographyId: biography.id!,
                    trait: wikitableEntry.trait
                };

                for (const description of wikitableEntry.description) {
                    const descriptionEntry: TWikitableDescription = {
                        id: `wikitable_description-${mainPageTables.wikitableDescriptions.rows.length}`,
                        wikitableEntryId: twikitableEntry.id,
                        text: description
                    };

                    insertToTable(mainPageTables.wikitableDescriptions, descriptionEntry.id, descriptionEntry);
                }

                insertToTable(mainPageTables.wikitableEntries, twikitableEntry.id, twikitableEntry);
            }
        }

        insertToTable(mainPageTables.biographies, biography.id!, biography as TBiography);

        parsedMainPage.biographyId = biography.id!;
    }
}
