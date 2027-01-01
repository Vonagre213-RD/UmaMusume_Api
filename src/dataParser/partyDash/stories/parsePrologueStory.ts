import type {
	TPrologueDialogue,
	TPrologueStory,
	TPrologueTranscriptEntry,
	TPrologueTranscriptLineBlock,
	TPrologueTranscriptLineCharacter
} from "../../../types/dataParser/partyDash/stories/story.js";
import type { PrologueStory } from "../../../types/models/party_dash/story.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { parsePrologueCategories } from "./parsePrologueCategories.js";
import { parsePrologueCharacters } from "./parsePrologueCharacters.js";

export function parsePrologueStory(prologue: PrologueStory, partyDashId: string): string {
	const prologueStoryId = `prologue_story-${storyTables.tables.prologueStories.rows.length}`;
	const parsedPrologue: TPrologueStory = {
		id: prologueStoryId,
		partyDashId,
		synopsis: prologue.sypnosis
	};

	for (const entry of prologue.transcript) {
		const parsedEntry: TPrologueTranscriptEntry = {
			id: `prologue_transcript_entry-${storyTables.tables.prologueTranscriptEntries.rows.length}`,
			prologueStoryId,
			prologueImageId: entry.prologueImage ? InsertImage(null, entry.prologueImage.name, entry.prologueImage.path, entry.prologueImage.url) : null
		};
		insertToTable(storyTables.tables.prologueTranscriptEntries, parsedEntry.id, parsedEntry);

		for (const dialogue of entry.dialogues) {
			const parsedDialogue: TPrologueDialogue = {
				id: `prologue_dialogue-${storyTables.tables.prologueDialogues.rows.length}`,
				transcriptEntryId: parsedEntry.id,
				speaker: dialogue.speaker ? (charactersIdReference.get(dialogue.speaker) ?? null) : null,
				dialogue: dialogue.dialogue
			};
			insertToTable(storyTables.tables.prologueDialogues, parsedDialogue.id, parsedDialogue);
		}
	}

	for (const line of prologue.lines) {
		const parsedLine: TPrologueTranscriptLineBlock = {
			id: `prologue_transcript_line_block-${storyTables.tables.prologueTranscriptLineBlocks.rows.length}`,
			prologueStoryId,
			amountOfDialogues: line.amountOfDialogues
		};
		insertToTable(storyTables.tables.prologueTranscriptLineBlocks, parsedLine.id, parsedLine);

		for (const character of line.characters) {
			const parsedChar: TPrologueTranscriptLineCharacter = {
				id: `prologue_transcript_line_character-${storyTables.tables.prologueTranscriptLineCharacters.rows.length}`,
				transcriptLineBlockId: parsedLine.id,
				name: character
			};
			insertToTable(storyTables.tables.prologueTranscriptLineCharacters, parsedChar.id, parsedChar);
		}
	}

	parsePrologueCharacters(prologue.characters, prologueStoryId);
	parsePrologueCategories(prologue.categories, prologueStoryId);

	return insertToTable(storyTables.tables.prologueStories, parsedPrologue.id, parsedPrologue);
}
