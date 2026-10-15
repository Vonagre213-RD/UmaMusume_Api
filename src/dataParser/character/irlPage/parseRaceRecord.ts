import type { TRaceRecordEntry, TRaceRecordEntry_Character } from "../../../types/dataParser/character/irlPage/raceRecord.js";
import type { RaceRecordEntry } from "../../../types/models/irl_page/race_record.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "./irlPageTables.js";

export function parseRaceRecord(raceRecord: RaceRecordEntry[]): void {
    for (const entry of raceRecord) {
        const row: TRaceRecordEntry = {
            id: `race_record_entry-${irlPageTables.tables.raceRecordEntries.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
            date: entry.date,
            raceCourse: entry.raceCourse,
            race: entry.race,
            grade: entry.grade,
            distance: entry.distance,
            trackType: entry.trackType,
            gate: entry.gate,
            odds: entry.odds,
            fav: entry.fav,
            fin: entry.fin,
            time: entry.time,
            margin: entry.margin,
            jockey: entry.jockey,
            winnerRunnerUp: entry.winnerRunnerUp
        };

        insertToTable(irlPageTables.tables.raceRecordEntries, row.id, row);

        if (entry.otherUmamusume.length === 1) {
            continue;
        }
        for (const otherUma of entry.otherUmamusume) {

            const umaId = charactersIdReference.get(otherUma === 'Mr. C. B.'? "Mr. C.B." : otherUma);

            if (!umaId) {
                throw Error(otherUma);
            }
            const raceRecordEntry_Character: TRaceRecordEntry_Character = {
                id: `raceRecordEntry_Character-${irlPageTables.tables.raceRecordEntry_Characters.rows.length}`,
                characterId: umaId,
                racingRecordId: row.id
            };

            insertToTable(irlPageTables.tables.raceRecordEntry_Characters, raceRecordEntry_Character.id, raceRecordEntry_Character);
        }
    }
}
