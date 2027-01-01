import * as fs from "node:fs";
import path from "node:path";
import sqlite from "node:sqlite";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { CentralizedMultiBar } from "../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../helpers/classes/task_processor.js";
import { downloadFile } from "../scraper/helpers/download_file.js";
import printReportError from "../scraper/helpers/print_report_error.js";
import type { BasicImageType } from "../types/models/party_dash/shared_types.js";
import { isOk } from "../types/result.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { PATHS } from "../variables/globals.js";
import { addErrorToReport, addImageToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import sharp from "sharp";

const format = `Image: {imageName}  | Progress: ${chalk.red("{bar}")} | {percentage}% | {value}/{total} urls`;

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

    imagesMultiBar.clearBars();
    imagesMultiBar.stopMultibar();
}

async function downloadImage(image: BasicImageType) {
    try {
        const forbbidenExts = [".webp", ".gif"];
        imagesMultiBar.updateBarPayload("imagesBar", { imageName: image.name });

        const res = await downloadFile(image.url.replaceAll("'", ""), image.path.replaceAll("'", ""));

        if (!isOk(res)) {
            addImageToReport("error", image);
            imagesMultiBar.incrementBar("imagesBar", 1);
            return;
        }

        const pathExt = path.extname(image.path);
        if (CONFIGURATION_DATA.config.convertImagesToWebp && !forbbidenExts.includes(pathExt) && fs.existsSync(image.path)) {
            convertToWebp(image.path);
        }

        addImageToReport("success", image);
        imagesMultiBar.incrementBar("imagesBar", 1);
    } catch (err) {
        addImageToReport("error", image);
        imagesMultiBar.incrementBar("imagesBar", 1);
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/imagesDownloader/imagesDownloader.ts", image.url, err, "image_download_write");
            return;
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/imagesDownloader/imagesDownloader.ts", image.url, Error(String(err)), "image_download_write");
    }
}

function convertToWebp(imagePath: string) {
    const convertedPath = `${imagePath.replaceAll(path.extname(imagePath), "")}.webp`;
    sharp(imagePath)
        .webp({ quality: 100 })
        .toFile(convertedPath, (err) => {
            if (err) {
                addErrorToReport(err.message, "warning", "src/imagesDownloader/imagesDownloader.ts", imagePath, err, "image_convert");
                return;
            }
            try {
                fs.unlinkSync(imagePath);
            } catch (delErr) {
                const reportErr = delErr instanceof Error ? delErr : Error(String(delErr));
                addErrorToReport(reportErr.message, "warning", "src/imagesDownloader/imagesDownloader.ts", imagePath, reportErr, "image_convert");
            }
        });
}

function extractDataBaseImages() {
    const database = new sqlite.DatabaseSync(`${PATHS.databasePaths.database}/database.sqlite`);
    try {
        const data: BasicImageType[] = database.prepare("select name, url, path from basic_images").all() as BasicImageType[];

        return data;
    } finally {
        database.close();
    }
}
