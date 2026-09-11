import type { TStoryPrologueCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { PrologueStory } from "../../../types/models/party_dash/story.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parsePrologueCharacters(characters: PrologueStory["characters"]): void {
	const storyId = `story-${storyTables.tables.stories.rows.length}`;

	for (const character of characters) {
		const parsedCharacter: TStoryPrologueCharacter = {
			id: `story_prologue_character-${storyTables.tables.storyPrologueCharacters.rows.length}`,
			storyId,
			characterId: charactersIdReference.get(character.characterName)!,
			profileImageId: InsertImage(null, character.profileImage.name, character.profileImage.path, character.profileImage.url)
		};

		insertToTable(storyTables.tables.storyPrologueCharacters, parsedCharacter.id, parsedCharacter);
	}
}
