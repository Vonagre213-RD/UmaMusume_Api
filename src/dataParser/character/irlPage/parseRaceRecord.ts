import type { RaceRecordEntry } from "../../../types/models/irl_page/race_record.js";
import type { TRaceRecordEntry, TRaceRecordEntry_Character } from "../../../types/dataParser/character/irlPage/raceRecord.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";

export function parseRaceRecord(raceRecord: RaceRecordEntry[]): void {
    for (const entry of raceRecord) {
        const row: TRaceRecordEntry = {
            id: `race_record_entry-${irlPageTables.raceRecordEntries.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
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

        insertToTable(irlPageTables.raceRecordEntries, row.id, row);

        for (const otherUma of entry.otherUmamusume) {
            const umaId = charactersIdReference.get(otherUma);

            const raceRecordEntry_Character: TRaceRecordEntry_Character = {
                id: `raceRecordEntry_Character-${irlPageTables.raceRecordEntry_Characters.rows.length}`,
                characterId: umaId!,
                racingRecordId: row.id
            };

            insertToTable(irlPageTables.raceRecordEntry_Characters, raceRecordEntry_Character.id, raceRecordEntry_Character);
        }
    }
}
