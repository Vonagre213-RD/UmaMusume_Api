import type { TPrologueStoryCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { PrologueStory } from "../../../types/models/party_dash/story.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";

export function parsePrologueCharacters(characters: PrologueStory["characters"], prologueStoryId: string): void {
	for (const character of characters) {
		const parsedCharacter: TPrologueStoryCharacter = {
			id: `prologue_story_character-${storyTables.tables.prologueStoryCharacters.rows.length}`,
			prologueStoryId,
			characterName: character.characterName,
			profileImageId: InsertImage(null, character.profileImage.name, character.profileImage.path, character.profileImage.url)
		};

		insertToTable(storyTables.tables.prologueStoryCharacters, parsedCharacter.id, parsedCharacter);
	}
}
