import type { TStoryChapter, TStoryChapterCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { Chapter } from "../../../types/models/party_dash/story.js";
import { charactersIdReference, partyDashTeamsCharactersId } from "../../dataIndexing/dataIndexing.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";

export function parseStoryChapters(chapters: Chapter[]): void {
	const storyId = `story-${storyTables.tables.stories.rows.length}`;

	for (const chapter of chapters) {
		const parsedChapter: TStoryChapter = {
			id: `story_chapter-${storyTables.tables.storyChapters.rows.length}`,
			storyId,
			chapter: chapter.chapter
		};

		insertToTable(storyTables.tables.storyChapters, parsedChapter.id, parsedChapter);

		for (const character of chapter.characters) {
			let characterId = charactersIdReference.get(character)!;

			if (!character) {
				continue;
			}

			if (character === "Kitazan Black") {
				characterId = charactersIdReference.get("Kitasan Black")!;
			}

			if (partyDashTeamsCharactersId.get(character)) {
				const teamMembers = partyDashTeamsCharactersId.get(character)!;
				for (const member of teamMembers) {
					const parsedCharacter: TStoryChapterCharacter = {
						id: `story_chapter_character-${storyTables.tables.storyChapterCharacters.rows.length}`,
						chapterId: parsedChapter.id,
						characterName: member
					};
					insertToTable(storyTables.tables.storyChapterCharacters, parsedCharacter.id, parsedCharacter);
				}
				continue;
			}

			const parsedCharacter: TStoryChapterCharacter = {
				id: `story_chapter_character-${storyTables.tables.storyChapterCharacters.rows.length}`,
				chapterId: parsedChapter.id,
				characterName: characterId ?? character
			};

			insertToTable(storyTables.tables.storyChapterCharacters, parsedCharacter.id, parsedCharacter);
		}
	}
}
