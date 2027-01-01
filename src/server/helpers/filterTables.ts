import type { DatabaseSync } from "node:sqlite";
import type { Condition } from "../../types/database/filterTables.js";
import parseTableToObject from "./ParseTablesToObject.js";

export function filterTables(database: DatabaseSync, tableName: string, conditions: Condition[]) {
    const where = conditions.map((condition) => `${condition.column} = ?`).join(" and ");
    const rows = database.prepare(`select id from ${tableName} where ${where}`).all(...conditions.map((condition) => condition.value)) as { id: string }[];

    return rows.map((row) => parseTableToObject(database, tableName, "OneToONe", { column: "id", value: row.id }));
}
