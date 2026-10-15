import * as fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { finished } from "node:stream/promises";
import type { ReadableStream } from "node:stream/web";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "./print_report_error.js";

const MODULE = "src/scraper/helpers/download_file.ts";

export async function downloadFile(url: string, filePath: string): Promise<Result<string, Error>> {
    let actualTries = 0;
    let status: Result<string, Error> = error(Error("no downloading done"));

    while (actualTries < CONFIGURATION_DATA.config.fileDownloadingAttempts) {
        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new ReportError(`HTTP ${res.status} ${res.statusText}`, MODULE, "warning", url, new Error(`HTTP ${res.status} ${res.statusText}`), "network_request");
            }

            if (!res.body) {
                throw new ReportError("response body is empty", MODULE, "warning", url, new Error(`HTTP ${res.status} ${res.statusText} has no body`), "network_request");
            }

            const fileDir = path.dirname(filePath);
            if (!fs.existsSync(fileDir)) {
                fs.mkdirSync(fileDir, { recursive: true });
            }

            const writeStream = fs.createWriteStream(filePath);

            await finished(Readable.fromWeb(res.body as ReadableStream).pipe(writeStream));

            status = ok(filePath);

            break;
        } catch (err) {
            if (err instanceof ReportError) {
                printReportError(err);
                addReportErrorToReport(err);
                status = error(err);
                actualTries++;
                continue;
            }
            if (err instanceof Error) {
                addErrorToReport(err.message, "warning", MODULE, url, err, "network_request");
                status = error(err);
                actualTries++;
                continue;
            }
            addErrorToReport(Error(String(err)).message, "warning", MODULE, url, Error(String(err)), "network_request");
            status = error(parseError(err));
            actualTries++;
        }
    }

    return status;
}
