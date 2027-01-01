import type { TRelationshipEntry, TRelationshipEntryCharacter } from "../../../types/dataParser/character/mainPage/relationship.js";
import type { TRelationshipTriviaLink, TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { CharacterMainPage, TriviaEntry } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseRelationships(mainPage: CharacterMainPage): void {
	if (mainPage.relationships) {
		const mainPageId = `main_page-${mainPageTables.tables.mainPages.rows.length}`;
		for (const entry of mainPage.relationships) {
			const relationshipEntry: TRelationshipEntry = {
				id: `relationship_entry-${mainPageTables.tables.relationshipEntries.rows.length}`,
				mainPageId
			};
			insertToTable<TRelationshipEntry>(mainPageTables.tables.relationshipEntries, relationshipEntry.id, relationshipEntry);

			for (const name of entry.characterName) {
				const relationship_character: TRelationshipEntryCharacter = {
					id: `relationship_entry_character-${mainPageTables.tables.relationshipEntryCharacters.rows.length}`,
					relationshipEntryId: relationshipEntry.id,
					characterName: name.trim()
				};

				insertToTable<TRelationshipEntryCharacter>(mainPageTables.tables.relationshipEntryCharacters, relationship_character.id, relationship_character);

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
