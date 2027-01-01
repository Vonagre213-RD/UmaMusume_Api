import type { TTable } from "../../variables/dataParserTables/tableTypes.js";
import type { QueryType } from "../../types/database/query.js";
import { manageHorse } from "./manageHorse.js";
import { toSqlValue } from "./toSqlValue.js";

export function databaseRowInserter(tables: TTable<object>[], queries: QueryType[]): void {
    for (const table of tables) {
        if (!table.rows) {
            continue;
        }
        for (const row of table.rows) {
            if (table.sqlTableName === "horses") {
                const query = manageHorse(table, row);
                queries.push(query);
                continue;
            }

            const fields = Object.keys(row);

            const values = Object.values(row).map((v) => toSqlValue(v));

            const queryString = `insert into ${table.sqlTableName} (${fields.map((f) => `"${f}"`).join(",")}) values (${fields.map((_f) => "?").join(",")})`;

            const query = {
                values: values,
                query: queryString
            };

            queries.push(query);
        }
    }
}

