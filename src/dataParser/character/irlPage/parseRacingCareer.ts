import type { TRacingCareer, TRacingCareerMedia, TRacingCareerParagraph, TRacingCareerParagraphLine, TRacingCareerQuote } from "../../../types/dataParser/character/irlPage/racingCareer.js";
import type { RacingCareer } from "../../../types/models/irl_page/racing_career.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseRacingCareer(racingCareer: RacingCareer): string {
	const parsedRacingCareer: TRacingCareer = {
		id: `racing_career-${irlPageTables.tables.racingCareers.rows.length}`,
		irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`
	};

	insertToTable(irlPageTables.tables.racingCareers, parsedRacingCareer.id, parsedRacingCareer);

	if (racingCareer.paragraphs) {
		for (const racingCareerParagraph of racingCareer.paragraphs) {
			const parsedRacingCareerParagraph: TRacingCareerParagraph = {
				id: `racing_career_paragraph-${irlPageTables.tables.racingCareerParagraphs.rows.length}`,
				racingCareerId: parsedRacingCareer.id,
				title: racingCareerParagraph.title
			};

			insertToTable(irlPageTables.tables.racingCareerParagraphs, parsedRacingCareerParagraph.id, parsedRacingCareerParagraph);

			if (racingCareerParagraph.paragraphs) {
				for (const paragraph of racingCareerParagraph.paragraphs) {
					const parsedParagraph: TRacingCareerParagraphLine = {
						id: `racing_career_paragraph_line-${irlPageTables.tables.racingCareerParagraphLines.rows.length}`,
						content: paragraph,
						paragraphId: parsedRacingCareerParagraph.id
					};

					insertToTable(irlPageTables.tables.racingCareerParagraphLines, parsedParagraph.id, parsedParagraph);
				}
			}
		}
	}

	if (racingCareer.quotes) {
		for (const quote of racingCareer.quotes) {
			const parsedQuote: TRacingCareerQuote = {
				id: `racing_career_quote-${irlPageTables.tables.racingCareerQuotes.rows.length}`,
				content: quote.content,
				reference: quote.reference,
				racingCareerId: parsedRacingCareer.id
			};

			insertToTable(irlPageTables.tables.racingCareerQuotes, parsedQuote.id, parsedQuote);
		}
	}

	if (racingCareer.media) {
		for (const media of racingCareer.media) {
			const imageId = InsertImage(null, media.name, media.path, media.url);

			const parsedMedia: TRacingCareerMedia = {
				id: `racing_career_media-${irlPageTables.tables.racingCareerMedia.rows.length}`,
				racingCareerId: parsedRacingCareer.id,
				caption: media.caption,
				basicImageId: imageId
			};

			insertToTable(irlPageTables.tables.racingCareerMedia, parsedMedia.id, parsedMedia);
		}
	}

	return parsedRacingCareer.id;
}
