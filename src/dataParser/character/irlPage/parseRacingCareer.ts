import type { TRacingCareer, TRacingCareerMedia, TRacingCareerParagraph, TRacingCareerParagraphLine, TRacingCareerQuote } from "../../../types/dataParser/character/irlPage/racingCareer.js";
import type { RacingCareer } from "../../../types/models/irl_page/racing_career.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "./irlPageTables.js";

export function parseRacingCareer(racingCareer: RacingCareer): string {
    const parsedRacingCareer: TRacingCareer = {
        id: `racing_career-${irlPageTables.racingCareers.rows.length}`
    };

    insertToTable(irlPageTables.racingCareers, parsedRacingCareer.id, parsedRacingCareer);

    if (racingCareer.paragraphs) {
        for (const racingCareerParagraph of racingCareer.paragraphs) {
            const parsedRacingCareerParagraph: TRacingCareerParagraph = {
                id: `racing_career_paragraph-${irlPageTables.racingCareerParagraphs.rows.length}`,
                racingCareerId: parsedRacingCareer.id,
                title: racingCareerParagraph.title
            };

            insertToTable(irlPageTables.racingCareerParagraphs, parsedRacingCareerParagraph.id, parsedRacingCareerParagraph);

            if (racingCareerParagraph.paragraphs) {
                for (const paragraph of racingCareerParagraph.paragraphs) {
                    const parsedParagraph: TRacingCareerParagraphLine = {
                        id: `racing_career_paragraph_line-${irlPageTables.racingCareerParagraphLines.rows.length}`,
                        content: paragraph,
                        paragraphId: parsedRacingCareerParagraph.id
                    };

                    insertToTable(irlPageTables.racingCareerParagraphLines, parsedParagraph.id, parsedParagraph);
                }
            }
        }
    }

    if (racingCareer.quotes) {
        for (const quote of racingCareer.quotes) {
            const parsedQuote: TRacingCareerQuote = {
                id: `racing_career_quote-${irlPageTables.racingCareerQuotes.rows.length}`,
                content: quote.content,
                reference: quote.reference,
                racingCareerId: parsedRacingCareer.id
            };

            insertToTable(irlPageTables.racingCareerQuotes, parsedQuote.id, parsedQuote);
        }
    }

    if (racingCareer.media) {
        for (const media of racingCareer.media) {
            const imageId = InsertImage(null, media.caption, media.path, media.url);

            const parsedMedia: TRacingCareerMedia = {
                id: `racing_career_media-${irlPageTables.racingCareerMedia.rows.length}`,
                racingCareerId: parsedRacingCareer.id,
                caption: media.caption,
                basicImageId: imageId
            };

            insertToTable(irlPageTables.racingCareerMedia, parsedMedia.id, parsedMedia);
        }
    }

    return parsedRacingCareer.id
}
