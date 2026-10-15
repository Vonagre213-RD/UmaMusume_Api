import * as fs from "node:fs/promises";
import printReportError from "../scraper/helpers/print_report_error.js";
import type { GameTemporalData } from "../variables/gameTemporalData.js";
import { gameTemporalData } from "../variables/gameTemporalData.js";
import { PATHS } from "../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import { temporalDataFiles } from "../variables/temporalDataFiles.js";


export default async function loadTemporalData(): Promise<GameTemporalData> {
    for (const { filePath, name } of temporalDataFiles) {
        const fullPath = `${PATHS.databasePaths.tempData}/${filePath}`;

        try {
            gameTemporalData[name] = JSON.parse(await fs.readFile(fullPath, "utf-8"));
        } catch (err) {
            if (err instanceof ReportError) {
                printReportError(err);
                addReportErrorToReport(err);
                continue;
            }
            if (err instanceof Error) {
                addErrorToReport(err.message, "warning", "src/helpers/loadTemporalData.ts", fullPath, err, "data_parse");
                continue;
            }
           addErrorToReport(Error(String(err)).message, "warning", "src/helpers/loadTemporalData.ts", fullPath, Error(String(err)), "data_parse");
        }
    }

    return gameTemporalData;
}
