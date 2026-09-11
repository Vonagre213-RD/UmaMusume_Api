import type { TRelationship_Character, TRelationshipEntry } from "../../../types/dataParser/character/mainPage/relationship.js";
import type { TRelationshipTriviaLink, TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { CharacterMainPage, TriviaEntry } from "../../../types/models/character.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "./mainPageTables.js";

export function parseRelationships(mainPage: CharacterMainPage): void {
	if (mainPage.relationships) {
		for (const entry of mainPage.relationships) {
			const relationshipEntry = { id: `relationship_entry-${mainPageTables.tables.relationshipEntries.rows.length}` };
			insertToTable<TRelationshipEntry>(mainPageTables.tables.relationshipEntries, relationshipEntry.id, relationshipEntry);

			for (const name of entry.characterName) {
				const characterId = charactersIdReference.get(name.trim());

				const relationship_character: TRelationship_Character = {
					id: `relationship_character-${mainPageTables.tables.relationshipCharacters.rows.length}`,
					relationshipEntryId: relationshipEntry.id,
					characterId: characterId ?? "character-0"
				};

				insertToTable<TRelationship_Character>(mainPageTables.tables.relationshipCharacters, relationship_character.id, relationship_character);

				for (const fact of entry.facts) {
					parseRelationShipTriviaEntry(fact, relationshipEntry.id, null);
				}
			}
		}
	}
}

function parseRelationShipTriviaEntry(fact: TriviaEntry, relationshipId: string, parentId: string | null) {
	const TFact: TTriviaEntry = { id: `trivia_entry-${mainPageTables.tables.triviaEntries.rows.length}`, mainPageId: null, description: fact.description, triviaEntryId: parentId };

	const link: TRelationshipTriviaLink = {
		id: `relationship_trivialink-${mainPageTables.tables.relationshipTriviaLinks.rows.length}`,
		relationshipEntryId: relationshipId,
		triviaEntryId: TFact.id
	};

	insertToTable<TRelationshipTriviaLink>(mainPageTables.tables.relationshipTriviaLinks, link.id, link);

	insertToTable<TTriviaEntry>(mainPageTables.tables.triviaEntries, TFact.id!, TFact);

	if (fact.facts) {
		for (const subFact of fact.facts) {
			parseRelationShipTriviaEntry(subFact, relationshipId, TFact.id);
		}
	}
}
