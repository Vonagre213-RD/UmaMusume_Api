import * as fs from "node:fs";
import path from "node:path";
import sqlite from "node:sqlite";
import { Readable } from "node:stream";
import { finished } from "node:stream/promises";
import type { ReadableStream } from "node:stream/web";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { CentralizedMultiBar } from "../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../helpers/classes/task_processor.js";
import printReportError from "../scraper/helpers/print_report_error.js";
import type { BasicImageType } from "../types/models/party_dash/shared_types.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { PATHS } from "../variables/globals.js";
import { addErrorToReport, addImageToReport, addReportErrorToReport, ReportError } from "../variables/report.js";

const format = `Image: {imageName} | Current Url: {current} | Progress: ${chalk.red("{bar}")} | {percentage}% | {value}/{total} urls`;

const imagesMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
const imagesTasksProcesor = new TaskProcessor(CONFIGURATION_DATA.imagesDownloader.maxTasks);

export async function imagesDownloader() {
    imagesTasksProcesor.changeMaxTasks(CONFIGURATION_DATA.imagesDownloader.maxTasks);
    const imagesData = extractDataBaseImages();

    imagesMultiBar.addBar("imagesBar", imagesData.length - 1, 0, {});
    for (const image of imagesData) {
        imagesTasksProcesor.addTask(() => downloadImage(image));
    }

    await imagesTasksProcesor.processTasks();
}

async function downloadImage(image: BasicImageType) {
    try {
        imagesMultiBar.updateBarPayload("imagesBar", { imageName: image.name });
        const res = await fetch(image.url.replaceAll("'", ""));

        const imageDir = path.dirname(image.path.replaceAll("'", ""));
        if (!fs.existsSync(imageDir)) {
            fs.mkdirSync(imageDir, { recursive: true });
        }
        const stream = fs.createWriteStream(image.path.replaceAll("'", ""));

        if (!res.body) {
            return;
        }

        await finished(Readable.fromWeb(res.body as ReadableStream).pipe(stream));

        addImageToReport("success", image);
        imagesMultiBar.incrementBar("imagesBar", 1);
} catch (err) {
        addImageToReport("error", image);
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/imagesDownloader/imagesDownloader.ts", image.url, err);
            return;
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/imagesDownloader/imagesDownloader.ts", image.url, Error(String(err)));
    }
}

function extractDataBaseImages() {
    const database = new sqlite.DatabaseSync(`${PATHS.databasePaths.database}/database.sqlite`);

    const data: BasicImageType[] = database.prepare("select name, url, path from basic_images").all() as BasicImageType[];

    return data;
}
