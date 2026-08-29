// many to one(TMainPage)
export type TTriviaEntry = {
    id: string;
    mainPageId: string | null;
    description: string;
    triviaEntryId: string | null;
};

// many to one(TTriviaEntry)
export type TRelationshipTriviaLink = {
    id: string;
    triviaEntryId: string;
    relationshipEntryId: string;
};
