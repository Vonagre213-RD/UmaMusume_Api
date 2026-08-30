import type { HorseRelationshipEntry } from "./horse_relationship_entry.js";

export type HorseIrlRelationship = {
    type: string;
    relationships: HorseRelationshipEntry[];
};
