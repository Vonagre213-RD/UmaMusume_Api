// many to one (TMainPage) — a relationship group (can involve multiple characters)
export type TRelationshipEntry = {
	id: string;
	mainPageId: string;
};

// many to many (TRelationshipEntry, TCharacter) — the character names involved
export type TRelationshipEntryCharacter = {
	id: string;
	relationshipEntryId: string;
	characterName: string; // name as it appears on the page (may not map to a TCharacter id)
};

// many to one (TRelationshipEntry) — the trivia/facts for this relationship
export type TRelationshipFact = {
	id: string;
	relationshipEntryId: string;
	description: string;
	factEntryId: string | null;
};
