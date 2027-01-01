import type { TBreedingRecord, TBreedingRecord_Owner, TBreedingRecord_Trainer, TBreedingRecordEntry } from "../../../types/dataParser/character/irlPage/breedingRecord.js";
import type { TRacehorseOwner, TRacehorseTrainer } from "../../../types/dataParser/character/irlPage/infobox.js";
import type { BreedingRecord } from "../../../types/models/irl_page/breeding_record.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseBreedingRecord(breedingRecord: BreedingRecord): string {
	const parsedBreedingRecord: TBreedingRecord = {
		id: `breeding_record-${irlPageTables.tables.breedingRecords.rows.length}`,
		description: breedingRecord.description
	};

	insertToTable(irlPageTables.tables.breedingRecords, parsedBreedingRecord.id, parsedBreedingRecord);

	for (const breedingRecordEntry of breedingRecord.records) {
		const parsedBreedingRecordEntry: TBreedingRecordEntry = {
			id: `breeding_record_entry-${irlPageTables.tables.breedingRecordEntries.rows.length}`,
			breedingRecordId: parsedBreedingRecord.id,
			foalNumber: breedingRecordEntry.foalNumber,
			name: breedingRecordEntry.name,
			dateOfBirth: breedingRecordEntry.dateOfBirth,
			sex: breedingRecordEntry.sex,
			color: breedingRecordEntry.color,
			sire: breedingRecordEntry.sire ?? null,
			dam: breedingRecordEntry.dam ?? null,
			races: breedingRecordEntry.raceRecord?.races ?? 0,
			wins: breedingRecordEntry.raceRecord?.wins ?? 0,
			mayorWin: breedingRecordEntry.raceRecord?.mayorWin ?? null
		};

		insertToTable(irlPageTables.tables.breedingRecordEntries, parsedBreedingRecordEntry.id, parsedBreedingRecordEntry);

		if (breedingRecordEntry.owner) {
			for (const owner of breedingRecordEntry.owner) {
				const parsedOwner: TRacehorseOwner = {
					id: `racehorse_owner-${irlPageTables.tables.racehorseOwners.rows.length}`,
					profileId: parsedBreedingRecordEntry.id,
					name: owner
				};

				const id = insertToTable(irlPageTables.tables.racehorseOwners, owner, parsedOwner);

				const parsedBreedingRecordOwner: TBreedingRecord_Owner = {
					id: `breedingRecord_Owner-${irlPageTables.tables.breedingRecordOwners.rows.length}`,
					ownerId: id,
					breedingRecordEntryId: parsedBreedingRecordEntry.id
				};

				insertToTable(irlPageTables.tables.breedingRecordOwners, parsedBreedingRecordOwner.id, parsedBreedingRecordOwner);
			}
		}

		if (breedingRecordEntry.trainer) {
			for (const trainer of breedingRecordEntry.trainer) {
				const parsedTrainer: TRacehorseTrainer = {
					id: `racehorse_trainer-${irlPageTables.tables.racehorseTrainers.rows.length}`,
					profileId: parsedBreedingRecordEntry.id,
					name: trainer
				};

				const id = insertToTable(irlPageTables.tables.racehorseTrainers, trainer, parsedTrainer);

				const parsedBreedingRecordTrainer: TBreedingRecord_Trainer = {
					id: `breedingRecord_Trainer-${irlPageTables.tables.breedingRecordTrainers.rows.length}`,
					traineerId: id,
					breedingRecordEntryId: parsedBreedingRecordEntry.id
				};

				insertToTable(irlPageTables.tables.breedingRecordTrainers, parsedBreedingRecordTrainer.id, parsedBreedingRecordTrainer);
			}
		}
	}

	return parsedBreedingRecord.id;
}
