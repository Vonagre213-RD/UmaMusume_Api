import chalk from "chalk";
import type { BasicImageType } from "../types/models/party_dash/shared_types.js";



export const errorsReport: ReportErrorEntryType[] = [];
export const imagesReport: ImagesReportType = {
    errors: [],
    success: []
};
export type ReportErrorEntryType = {
    sectionName: string,
    errors: ReportError[]
}

export type ImagesReportType = {
    errors: BasicImageType[];
    success: BasicImageType[];
};

export const ERROR_TYPES = [
    "section_not_found",
    "empty_section",
    "element_not_found",
    "page_navigation",
    "tooltip_timeout",
    "scrape_generic",
    "image_download_http",
    "image_download_write",
    "image_convert",
    "image_url_resolve",
    "data_parse",
    "data_insert",
    "db_query",
    "db_write",
    "network_timeout",
    "network_request",
    "unknown",
] as const;

export type ErrorLevel = "Intended" | "warning" | "error";
export type ErrorTypes = typeof ERROR_TYPES[number]


export class ReportError extends Error {
    level: ErrorLevel = "error";
    type: ErrorTypes = "unknown";
    url: string = "";
    module: string = "";
    cause: unknown;
    message: string = "";

    constructor(message: string, module: string, level: ErrorLevel, url: string, cause: unknown, type: ErrorTypes) {
        super(message);

        this.level = level;
        this.type = type;
        this.url = url;
        this.module = module;
        this.cause = cause;
        this.message = message;
    }
}

export function initializeErrorReport() {
    ERROR_TYPES.forEach(errorType => {

        errorsReport.push({
            sectionName: errorType,
            errors: []

        })

    })

}

export function printErrorsAmount() {

    errorsReport.forEach(section => {
        console.log(chalk.green("[===============================]"))
        console.log(`${chalk.red("Section:")} ${chalk.yellow(section.sectionName)}`);
        console.log(`${chalk.red("Errors:")} ${chalk.yellow(section.errors.length)}`);
        console.log(chalk.green("[===============================]"))
    })
}

export function addErrorToReport(message: string, level: ErrorLevel, module: string, url: string, error: Error, type: ErrorTypes): void {
    const err: ReportError = new ReportError(message, module, level, url, error.cause, type);

    err.name = error.name;
    err.message = error.message;

    const section = errorsReport.find(section => section.sectionName === err.type);

    if (!section) {
        return
    }
    section.errors.push(err);
}

export function addReportErrorToReport(report_error: ReportError): void {

    const section = errorsReport.find(section => section.sectionName === report_error.type);

    if (!section) {
        return
    }
    section.errors.push(report_error);
}

export function addImageToReport(status: "error" | "success", image: BasicImageType) {
    if (status === "error") {
        imagesReport.errors.push(image);
    }
    else {
        imagesReport.errors.push(image)
    }
}
