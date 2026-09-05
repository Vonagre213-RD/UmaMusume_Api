import type { TStoryTranscriptLine, TStoryTranscriptLineCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { StoryTranscriptLineBlock } from "../../../types/models/party_dash/story.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parseStoryTranscriptLines(transcriptLines: StoryTranscriptLineBlock[]): void {
    const storyId = `story-${storyTables.stories.rows.length}`;

    for (const line of transcriptLines) {
        const parsedLine: TStoryTranscriptLine = {
            id: `story_transcript_line-${storyTables.storyTranscriptLines.rows.length}`,
            storyId,
            amountOfDialogues: line.amountOfDialogues
        };

        insertToTable(storyTables.storyTranscriptLines, parsedLine.id, parsedLine);

        for (const character of line.characters) {
            const parsedCharacter: TStoryTranscriptLineCharacter = {
                id: `story_transcript_line_character-${storyTables.storyTranscriptLineCharacters.rows.length}`,
                transcriptLineId: parsedLine.id,
                name: character
            };

            insertToTable(storyTables.storyTranscriptLineCharacters, parsedCharacter.id, parsedCharacter);
        }
    }
}
