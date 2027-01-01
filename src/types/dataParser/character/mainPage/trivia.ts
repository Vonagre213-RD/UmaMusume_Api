// many to one (TMainPage) — supports recursive nesting via triviaEntryId
export type TTriviaEntry = {
	id: string;
	mainPageId: string | null;
	description: string;
	triviaEntryId: string | null; // parent entry id for nested facts
};

// many to one (TTriviaEntry)
export type TRelationshipTriviaLink = {
	id: string;
	triviaEntryId: string;
	relationshipEntryId: string;
};
