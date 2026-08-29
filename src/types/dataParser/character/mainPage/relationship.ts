// many to one(TMainPage)
export type TRelationshipEntry = {
    id: string;
};

// many to many(TRelationshipEntry, TCharacter)
export type TRelationship_Character = {
    id: string;
    relationshipEntryId: string;
    characterId: string;
};
