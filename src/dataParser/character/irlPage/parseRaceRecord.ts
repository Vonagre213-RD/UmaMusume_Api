import type { TRaceRecordEntry, TRaceRecordEntry_OtherUmamusume } from "../../../types/dataParser/character/irlPage/raceRecord.js";
import type { RaceRecordEntry } from "../../../types/models/irl_page/race_record.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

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
            const raceRecordEntryOther: TRaceRecordEntry_OtherUmamusume = {
                id: `race_record_entry_other_umamusume-${irlPageTables.tables.raceRecordEntry_OtherUmamusume.rows.length}`,
                raceRecordEntryId: row.id,
                characterName: otherUma
            };

            insertToTable(irlPageTables.tables.raceRecordEntry_OtherUmamusume, raceRecordEntryOther.id, raceRecordEntryOther);
        }
    }
}
