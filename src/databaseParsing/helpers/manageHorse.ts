import type { TTable } from "../../variables/dataParserTables/tableTypes.js";
import type { QueryType } from "../../types/database/query.js";
import { toSqlValue } from "./toSqlValue.js";

export function manageHorse(table: TTable<object>, row: object): QueryType {
    const fields = Object.keys(row).filter((r) => r !== "sireId" && r !== "damId");

    const filteredValues = Object.fromEntries(Object.entries(row).filter(([key, _value]) => key !== "sireId" && key !== "damId"));
    const values = Object.values(filteredValues).map((v) => toSqlValue(v));

    const queryString = `insert into ${table.sqlTableName} (${fields.map((f) => `"${f}"`).join(",")}) values (${fields.map((_f) => "?").join(",")})`;

    return {
        values: values,
        query: queryString
    };
}

