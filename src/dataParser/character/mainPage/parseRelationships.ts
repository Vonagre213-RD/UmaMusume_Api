import type { CharacterMainPage, TriviaEntry } from "../../../types/models/character.js";
import type { TRelationship_Character, TRelationshipEntry } from "../../../types/dataParser/character/mainPage/relationship.js";
import type { TRelationshipTriviaLink, TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";

export function parseRelationships(mainPage: CharacterMainPage): void {
    if (mainPage.relationships) {
        for (const entry of mainPage.relationships) {
            const relationshipEntry = { id: `relationship_entry-${mainPageTables.relationshipEntries.rows.length}` };
            insertToTable<TRelationshipEntry>(mainPageTables.relationshipEntries, relationshipEntry.id, relationshipEntry);

            for (const name of entry.characterName) {
                const characterId = charactersIdReference.get(name.trim());

                const relationship_character: TRelationship_Character = {
                    id: `relationship_character-${mainPageTables.relationshipCharacters.rows.length}`,
                    relationshipEntryId: relationshipEntry.id,
                    characterId: characterId ?? "character-0"
                };

                insertToTable<TRelationship_Character>(mainPageTables.relationshipCharacters, relationship_character.id, relationship_character);

                for (const fact of entry.facts) {
                    parseRelationShipTriviaEntry(fact, relationshipEntry.id, null);
                }
            }
        }
    }
}

function parseRelationShipTriviaEntry(fact: TriviaEntry, relationshipId: string, parentId: string | null) {
    const TFact: TTriviaEntry = { id: `trivia_entry-${mainPageTables.triviaEntries.rows.length}`, mainPageId: null, description: fact.description, triviaEntryId: parentId };

    const link: TRelationshipTriviaLink = {
        id: `relationship_trivialink-${mainPageTables.relationshipTriviaLinks.rows.length}`,
        relationshipEntryId: relationshipId,
        triviaEntryId: TFact.id
    };

    insertToTable<TRelationshipTriviaLink>(mainPageTables.relationshipTriviaLinks, link.id, link);

    insertToTable<TTriviaEntry>(mainPageTables.triviaEntries, TFact.id!, TFact);

    if (fact.facts) {
        for (const subFact of fact.facts) {

            parseRelationShipTriviaEntry(subFact, relationshipId, TFact.id);
        }
    }
}
