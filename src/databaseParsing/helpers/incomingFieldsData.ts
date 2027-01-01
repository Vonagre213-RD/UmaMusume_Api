import type { DatabaseSync } from "node:sqlite";
import type { IncomingFieldData } from "../../types/database/incomingFieldsData.js";
import type { ForeignKeyListRow } from "../../types/database/foreignKeyList.js";
import type { TableInfoRow } from "../../types/database/tableInfo.js";

export const incomingFieldsData: Map<string, IncomingFieldData[]> = new Map();

export const oneToOneTables = new Set<string>([
    "baskets",
    "character_info_boxes",
    "dodgeball",
    "epithet_conditions",
    "epithet_names",
    "gauntlet",
    "grand_prixes",
    "hurdles",
    "item_descriptions",
    "item_names",
    "racehorse_earnings",
    "racehorse_race_records",
    "skill_names",
    "skill_obtentions",
    "skill_variants",
    "stories",
    "support_names",
    "support_release_dates",
    "support_titles",
    "trainee_aptitudes",
    "trainee_event_statuses",
    "trainee_evolutions",
    "trainee_initial_stats_bonuses",
    "trainee_names",
    "trainee_releases",
    "trainee_skills",
    "trainee_titles"
]);

const getTablesQuery = `SELECT name
FROM sqlite_master
WHERE type = 'table'
AND name NOT LIKE 'sqlite_%';`

export function indexIncomingFields(database: DatabaseSync): void {
    const tableNames = database.prepare(getTablesQuery).all()

    for (const tableName of tableNames.flatMap(n => n.name)) {

        
        if (!incomingFieldsData.get(String(tableName))) {
            incomingFieldsData.set(String(tableName), [])
        }

        const tableForeignKeyData = database.prepare(`pragma foreign_key_list(${tableName})`).all() as ForeignKeyListRow[]

        for (const foreignRow of tableForeignKeyData) {
            if (foreignRow.table === "basic_images") { continue }
            const otherTableRows = database.prepare(`pragma foreign_key_list(${foreignRow.table})`).all() as ForeignKeyListRow[]


            if (!otherTableRows.some(fk => fk.table === String(tableName))) {
                const data = { incomingTableName: String(tableName), from: foreignRow.from }

                const selectedTable = incomingFieldsData.get(foreignRow.table)
                if (!selectedTable) {
                    incomingFieldsData.set(foreignRow.table, [data])
                    continue
                }
                selectedTable.push(data)
            }


        }


    }
}

