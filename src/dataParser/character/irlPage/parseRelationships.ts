import type { THorseIrlRelationship, THorseRelationshipEntry } from "../../../types/dataParser/character/irlPage/horseRelationship.js";
import type { HorseIrlRelationship } from "../../../types/models/irl_page/horse_irl_relationship.js";
import type { HorseRelationshipEntry } from "../../../types/models/irl_page/horse_relationship_entry.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseRelationships(relationships: HorseIrlRelationship[]): void {
	for (const relationship of relationships) {
		const parsedRelationship: THorseIrlRelationship = {
			id: `horse_irl_relationship-${irlPageTables.tables.horseIrlRelationships.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			type: relationship.type
		};

		insertToTable(irlPageTables.tables.horseIrlRelationships, parsedRelationship.id, parsedRelationship);

		for (const entry of relationship.relationships) {
			parseHorseRelationshipEntry(entry, parsedRelationship.id, null);
		}
	}
}

function parseHorseRelationshipEntry(entry: HorseRelationshipEntry, horseRelationshipId: string, parentId: string | null) {
	const TEntry: THorseRelationshipEntry = {
		id: `horse_relationship_entry-${irlPageTables.tables.horseRelationshipEntries.rows.length}`,
		horseRelationshipId,
		parentEntryId: parentId,
		name: entry.name,
		relationshipType: entry.relationshipType ?? null
	};

	insertToTable(irlPageTables.tables.horseRelationshipEntries, TEntry.id, TEntry);

	if (entry.subRelationships) {
		for (const subRelationship of entry.subRelationships) {
			parseHorseRelationshipEntry(subRelationship, horseRelationshipId, TEntry.id);
		}
	}
}
