// many to one(TIrlPage)
export type THorseIrlRelationship = {
    id: string;
    irlPageId: string;
    type: string;
};

// many to one(THorseIrlRelationship)
export type THorseRelationshipEntry = {
    id: string;
    horseRelationshipId: string;
    parentEntryId: string | null;
    name: string;
    relationshipType: string;
};
