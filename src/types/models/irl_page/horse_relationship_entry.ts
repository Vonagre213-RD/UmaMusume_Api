export type HorseRelationshipEntry = {
    name: string;
    relationshipType: string;
    subRelationships: HorseRelationshipEntry[] | null;
};
