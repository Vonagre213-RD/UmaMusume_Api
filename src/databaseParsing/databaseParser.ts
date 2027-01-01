import * as fs from "node:fs";
import type { QueryType } from "../types/database/query.js";
import type { TTable } from "../variables/dataParserTables/tableTypes.js";
import printReportError from "../scraper/helpers/print_report_error.js";
import { PATHS } from "../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import createDatabase from "./createDatabase.js";
import { databaseRowInserter } from "./helpers/databaseRowInserter.js";
import { queryCreator } from "./helpers/queryCreator.js";

const parsedDataPaths: string[] = [
    `${PATHS.parsedPaths.basicImages}/basicImages.json`,
    `${PATHS.parsedPaths.characters}/characters.json`,
    `${PATHS.parsedPaths.characters}/mainPage.json`,
    `${PATHS.parsedPaths.characters}/galleryPage.json`,
    `${PATHS.parsedPaths.characters}/irlPage.json`,
    `${PATHS.parsedPaths.partyDash}/mainPage.json`,
    `${PATHS.parsedPaths.partyDash}/stories.json`,
    `${PATHS.parsedPaths.partyDash}/teams.json`,
    `${PATHS.parsedPaths.partyDash}/gamemodes.json`,
    `${PATHS.parsedPaths.supports}/supports.json`,
    `${PATHS.parsedPaths.items}/items.json`,
    `${PATHS.parsedPaths.races}/races.json`,
    `${PATHS.parsedPaths.scenarios}/scenarios.json`,
    `${PATHS.parsedPaths.epithets}/epithets.json`,
    `${PATHS.parsedPaths.skills}/skills.json`,
    `${PATHS.parsedPaths.trainees}/trainees.json`
];

export const tables: TTable<object>[] = [];

export function databaseParser(): void {
    try {
        const queries = queryCreator(tables, parsedDataPaths);

        databaseRowInserter(tables, queries);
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
