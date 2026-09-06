import type { TStoryChapter, TStoryChapterCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { Chapter } from "../../../types/models/party_dash/story.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parseStoryChapters(chapters: Chapter[]): void {
    const storyId = `story-${storyTables.stories.rows.length}`;

    for (const chapter of chapters) {
        const parsedChapter: TStoryChapter = {
            id: `story_chapter-${storyTables.storyChapters.rows.length}`,
            storyId,
            chapter: chapter.chapter
        };

        insertToTable(storyTables.storyChapters, parsedChapter.id, parsedChapter);

        for (const character of chapter.characters) {
            const parsedCharacter: TStoryChapterCharacter = {
                id: `story_chapter_character-${storyTables.storyChapterCharacters.rows.length}`,
                chapterId: parsedChapter.id,
                name: charactersIdReference.get(character)!
            };

            insertToTable(storyTables.storyChapterCharacters, parsedCharacter.id, parsedCharacter);
        }
    }
}
