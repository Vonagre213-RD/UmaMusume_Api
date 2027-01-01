import * as fs from "node:fs";
import type { TTable, TTablesContainer } from "../../variables/dataParserTables/tableTypes.js";
import { notAllowedDataBaseParserSections } from "../../variables/globals.js";
import type { QueryType } from "../../types/database/query.js";

export function queryCreator(tables: TTable<object>[], parsedDataPaths: string[]): QueryType[] {
    tables.length = 0;
    const queries: QueryType[] = [];

    for (const path of parsedDataPaths) {
        if (!fs.existsSync(path)) {
            continue;
        }
        const data: TTablesContainer = JSON.parse(fs.readFileSync(path, "utf8"));

        if (notAllowedDataBaseParserSections.includes(data.sectionName)) {
            continue;
        }

        for (const table of Object.values(data.tables) as TTable<object>[]) {
            tables.push(table);
        }
    }

    tables.sort((a, b) => a.order - b.order);

    return queries;
}

