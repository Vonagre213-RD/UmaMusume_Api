import type { TStoryTranscriptLineBlock, TStoryTranscriptLineCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { StoryTranscriptLineBlock } from "../../../types/models/party_dash/story.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";

export function parseStoryTranscriptLines(transcriptLines: StoryTranscriptLineBlock[]): void {
	const storyId = `story-${storyTables.tables.stories.rows.length}`;

	for (const line of transcriptLines) {
		const parsedLine: TStoryTranscriptLineBlock = {
			id: `story_transcript_line_block-${storyTables.tables.storyTranscriptLineBlocks.rows.length}`,
			storyId,
			amountOfDialogues: line.amountOfDialogues
		};

		insertToTable(storyTables.tables.storyTranscriptLineBlocks, parsedLine.id, parsedLine);

		for (const character of line.characters) {
			const parsedCharacter: TStoryTranscriptLineCharacter = {
				id: `story_transcript_line_character-${storyTables.tables.storyTranscriptLineCharacters.rows.length}`,
				transcriptLineBlockId: parsedLine.id,
				name: character
			};

			insertToTable(storyTables.tables.storyTranscriptLineCharacters, parsedCharacter.id, parsedCharacter);
		}
	}
}
