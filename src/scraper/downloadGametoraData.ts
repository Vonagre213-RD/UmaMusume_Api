import { isOk } from "../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import printReportError from "./helpers/print_report_error.js";
import * as fs from "node:fs";
import { PATHS, downloadedFilesList } from "../variables/globals.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import path from "node:path";
import { downloadFile } from "./helpers/download_file.js";

export default async function downloadGametoraData() {
    try {
        const databaseFileNames_FilePath = await downloadFile("https://gametora.com/data/manifests/umamusume.json", `${PATHS.databasePaths.tempData}/gametoraUmamusumeFileNames.json`);

        if (!isOk(databaseFileNames_FilePath)) {
            return databaseFileNames_FilePath;
        }
        const databaseFileNames = JSON.parse(fs.readFileSync(databaseFileNames_FilePath.value, "utf8"));

        await downloadDatabaseFiles(databaseFileNames);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/downloadGametoraData.ts", "https://gametora.com/data/manifests/umamusume.json", err, "network_request");
            return;
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/downloadGametoraData.ts", "https://gametora.com/data/manifests/umamusume.json", Error(String(err)), "network_request");
    }
}

async function downloadDatabaseFiles(databaseFileNames: Record<string, string>): Promise<void> {
    const paths = []
    for (const [key, values] of Object.entries(databaseFileNames)) {
        const folderName = path.dirname(key).replaceAll(" ", "_");
        const folderPath = `${PATHS.databasePaths.tempData}/${folderName}`;
        
        if (!CONFIGURATION_DATA.config.updateGametoraData && fs.existsSync(folderPath)) {
            continue
        }
        const url = `https://gametora.com/data/umamusume/${key}.${values}.json`;

        try {
            

            if (!fs.existsSync(folderPath)) {
                try {
                    fs.mkdirSync(folderPath, { recursive: true });
                } catch (err) {
                    throw new ReportError(`could not create folder ${folderPath}`, "src/scraper/downloadGametoraData.ts", "warning", url, err, "db_write");
                }
            }

            const filePath = `${folderPath}/${path.basename(key)}.json`;

            const res = await downloadFile(url, filePath);

            if (!isOk(res)) {
                throw new ReportError(`failed to download ${url}`, "src/scraper/downloadGametoraData.ts", "warning", url, res.error, "network_request");
            }

            paths.push(res)
        } catch (err) {
            if (err instanceof ReportError) {
                printReportError(err);
                addReportErrorToReport(err);
                continue;
            }
            if (err instanceof Error) {
                addErrorToReport(err.message, "warning", "src/scraper/downloadGametoraData.ts", url, err, "network_request");
                continue;
            }
            addErrorToReport(Error(String(err)).message, "warning", "src/scraper/downloadGametoraData.ts", url, Error(String(err)), "network_request");
        }
    }

    fs.writeFileSync(downloadedFilesList, JSON.stringify(paths, null, 2));
}
