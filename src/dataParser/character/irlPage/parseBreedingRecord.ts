import type { TBreedingRecord, TBreedingRecord_Owner, TBreedingRecord_Trainer, TBreedingRecordEntry } from "../../../types/dataParser/character/irlPage/breedingRecord.js";
import type { TOwner, TTrainer } from "../../../types/dataParser/character/irlPage/infobox.js";
import type { BreedingRecord } from "../../../types/models/irl_page/breeding_record.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "./irlPageTables.js";

export function parseBreedingRecord(breedingRecord: BreedingRecord): string {
    const parsedBreedingRecord: TBreedingRecord = {
        id: `breeding_record-${irlPageTables.breedingRecords.rows.length}`,
        description: breedingRecord.description
    };

    insertToTable(irlPageTables.breedingRecords, parsedBreedingRecord.id, parsedBreedingRecord);

    for (const breedingRecordEntry of breedingRecord.records) {
        const parsedBreedingRecordEntry: TBreedingRecordEntry = {
            id: `breeding_record_entry-${irlPageTables.breedingRecordEntries.rows.length}`,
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

        insertToTable(irlPageTables.breedingRecordEntries, parsedBreedingRecordEntry.id, parsedBreedingRecordEntry);

        if (breedingRecordEntry.owner) {
            for (const owner of breedingRecordEntry.owner) {
                const parsedOwner: TOwner = {
                    id: `owner-${irlPageTables.owners.rows.length}`,
                    name: owner
                };

                const id = insertToTable(irlPageTables.owners, parsedOwner.id, parsedOwner);

                const parsedBreedingRecordOwner: TBreedingRecord_Owner = {
                    id: `breedingRecord_Owner-${irlPageTables.breedingRecordOwners.rows.length}`,
                    ownerId: id,
                    breedingRecordEntryId: parsedBreedingRecordEntry.id
                };

                insertToTable(irlPageTables.breedingRecordOwners, parsedBreedingRecordOwner.id, parsedBreedingRecordOwner);
            }
        }

        if (breedingRecordEntry.trainer) {
            for (const trainer of breedingRecordEntry.trainer) {
                const parsedTrainer: TTrainer = {
                    id: `trainer-${irlPageTables.trainers.rows.length}`,
                    name: trainer
                };

                const id = insertToTable(irlPageTables.trainers, parsedTrainer.id, parsedTrainer);

                const parsedBreedingRecordTrainer: TBreedingRecord_Trainer = {
                    id: `breedingRecord_Trainer-${irlPageTables.breedingRecordTrainers.rows.length}`,
                    traineerId: id,
                    breedingRecordEntryId: parsedBreedingRecordEntry.id
                };

                insertToTable(irlPageTables.breedingRecordTrainers, parsedBreedingRecordTrainer.id, parsedBreedingRecordTrainer);
            }
        }
    }


    return parsedBreedingRecord.id
}
