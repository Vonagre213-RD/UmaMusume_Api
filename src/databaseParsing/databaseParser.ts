import * as fs from "node:fs";
import type { TTable, TTablesContainer } from "../dataParser/character/mainPage/tables.js";
import printReportError from "../scraper/helpers/print_report_error.js";
import { notAllowedDataBaseParserSections, PATHS } from "../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import createDatabase from "./createDatabase.js";

const parsedDataPaths: string[] = [
    `${PATHS.parsedPaths.characters}/characters.json`,
    `${PATHS.parsedPaths.characters}/mainPage.json`,
    `${PATHS.parsedPaths.characters}/galleryPage.json`,
    `${PATHS.parsedPaths.characters}/irlPage.json`,
    `${PATHS.parsedPaths.basicImages}/basicImages.json`,
    `${PATHS.parsedPaths.partyDash}/mainPage.json`,
    `${PATHS.parsedPaths.partyDash}/stories.json`,
    `${PATHS.parsedPaths.partyDash}/teams.json`,
    `${PATHS.parsedPaths.partyDash}/gamemodes.json`,
    `${PATHS.parsedPaths.supports}/supports.json`,
    `${PATHS.parsedPaths.items}/items.json`,
    `${PATHS.parsedPaths.races}/races.json`,
    `${PATHS.parsedPaths.scenarios}/scenarios.json`,
    `${PATHS.parsedPaths.epithets}/epithets.json`,
    `${PATHS.parsedPaths.skills}/skills.json`
];

export const tables: TTable<object>[] = [];

export type QueryType = {
    query: string;
    values: (string | number | null)[];
};

function toSqlValue(value: unknown): string | number | null {
    if (value === null || value === undefined) {
        return null;
    }
    const number = Number(value);
    if (Number.isNaN(number)) {
        return value as string;
    }
    return number;
}

export function databaseParser(): void {
    try {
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

        tables.sort((a, b) => (a.order > b.order ? 1 : -1));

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

                const queryString = `insert into ${table.sqlTableName} (${fields.join(",")}) values (${fields.map((_f) => "?").join(",")})`;

                const query = {
                    values: values,
                    query: queryString
                };

                queries.push(query);
            }
        }
        fs.writeFileSync(`${PATHS.databasePaths.queries}/queries.json`, JSON.stringify(queries));

        createDatabase();
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/databaseParsing/databaseParser.ts", "", err, "data_parse");
            return;
        }
addErrorToReport(Error(String(err)).message, "warning", "src/databaseParsing/databaseParser.ts", "", Error(String(err)), "data_parse");
    }
}

function manageHorse(table: TTable<object>, row: object): QueryType {
    const fields = Object.keys(row).filter((r) => r !== "sireId" && r !== "damId");

    const filteredValues = Object.fromEntries(Object.entries(row).filter(([key, _value]) => key !== "sireId" && key !== "damId"));
    const values = Object.values(filteredValues).map((v) => toSqlValue(v));

    const queryString = `insert into ${table.sqlTableName} (${fields.join(",")}) values (${fields.map((_f) => "?").join(",")})`;

    return {
        values: values,
        query: queryString
    };
}
