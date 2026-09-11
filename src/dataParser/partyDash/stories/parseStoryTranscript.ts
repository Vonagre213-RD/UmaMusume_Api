import type { TStoryDialogue, TStoryTranscript, TStoryTranscriptEntry } from "../../../types/dataParser/partyDash/stories/story.js";
import type { StoryTranscriptBlock } from "../../../types/models/party_dash/story.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parseStoryTranscript(transcript: StoryTranscriptBlock[]): void {
	const storyId = `story-${storyTables.tables.stories.rows.length}`;

	for (const transcriptBlock of transcript) {
		const parsedTranscript: TStoryTranscript = {
			id: `story_transcript-${storyTables.tables.storyTranscripts.rows.length}`,
			storyId,
			title: transcriptBlock.title,
			chapter: transcriptBlock.chapter
		};

		insertToTable(storyTables.tables.storyTranscripts, parsedTranscript.id, parsedTranscript);

		for (const entry of transcriptBlock.transcript) {
			const parsedEntry: TStoryTranscriptEntry = {
				id: `story_transcript_entry-${storyTables.tables.storyTranscriptEntries.rows.length}`,
				transcriptId: parsedTranscript.id,
				prologueImageId: entry.prologueImage ? InsertImage(null, entry.prologueImage.name, entry.prologueImage.path, entry.prologueImage.url) : null
			};

			insertToTable(storyTables.tables.storyTranscriptEntries, parsedEntry.id, parsedEntry);

			for (const dialogue of entry.dialogues) {
				const parsedDialogue: TStoryDialogue = {
					id: `story_dialogue-${storyTables.tables.storyDialogues.rows.length}`,
					transcriptEntryId: parsedEntry.id,
					speaker: dialogue.speaker ? (charactersIdReference.get(dialogue.speaker) ?? null) : null,
					dialogue: dialogue.dialogue
				};

				insertToTable(storyTables.tables.storyDialogues, parsedDialogue.id, parsedDialogue);
			}
		}
	}
}
