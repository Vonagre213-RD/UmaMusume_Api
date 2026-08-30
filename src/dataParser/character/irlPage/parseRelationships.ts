import type { HorseIrlRelationship } from "../../../types/models/irl_page/horse_irl_relationship.js";
import type { HorseRelationshipEntry } from "../../../types/models/irl_page/horse_relationship_entry.js";
import type { THorseIrlRelationship, THorseRelationshipEntry } from "../../../types/dataParser/character/irlPage/horseRelationship.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseRelationships(relationships: HorseIrlRelationship[]): void {
    for (const relationship of relationships) {
        const parsedRelationship: THorseIrlRelationship = {
            id: `horse_irl_relationship-${irlPageTables.horseIrlRelationships.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            type: relationship.type
        };

        insertToTable(irlPageTables.horseIrlRelationships, parsedRelationship.id, parsedRelationship);

        for (const entry of relationship.relationships) {
            parseHorseRelationshipEntry(entry, parsedRelationship.id, null);
        }
    }
}

function parseHorseRelationshipEntry(entry: HorseRelationshipEntry, horseRelationshipId: string, parentId: string | null) {
    const TEntry: THorseRelationshipEntry = {
        id: `horse_relationship_entry-${irlPageTables.horseRelationshipEntries.rows.length}`,
        horseRelationshipId,
        parentEntryId: parentId,
        name: entry.name,
        relationshipType: entry.relationshipType
    };

    insertToTable(irlPageTables.horseRelationshipEntries, TEntry.id, TEntry);

    if (entry.subRelationships) {
        for (const subRelationship of entry.subRelationships) {
            parseHorseRelationshipEntry(subRelationship, horseRelationshipId, TEntry.id);
        }
    }
}
