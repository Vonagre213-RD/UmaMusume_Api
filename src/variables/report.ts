import type { BasicImageType } from "../types/models/party_dash/shared_types.js";

export const errorsReport: ReportError[] = [];
export const imagesReport: ImagesReportType = {
    errors: [],
    success: []
};

export type ImagesReportType = {
    errors: BasicImageType[];
    success: BasicImageType[];
};
export type ErrorLevel = "Intended" | "warning" | "error";

export class ReportError extends Error {
    level: ErrorLevel = "error";
    url: string = "";
    module: string = "";
    cause: unknown;
    message: string = "";

    constructor(message: string, module: string, level: ErrorLevel, url: string, cause: unknown) {
        super(message);

        this.level = level;
        this.url = url;
        this.module = module;
        this.cause = cause;
        this.message = message;
    }
}
export function addErrorToReport(message: string, level: ErrorLevel, module: string, url: string, error: Error): void {
    const err: ReportError = new ReportError(message, module, level, url, error.cause);

    err.name = error.name;
    err.message = error.message;

    errorsReport.push(err);
}

export function addReportErrorToReport(report_error: ReportError): void {
    errorsReport.push(report_error);
}

export function addImageToReport(status: "error" | "success", image: BasicImageType) {
    if (status === "error") {
        imagesReport.errors.push(image);
    }
    else{
        imagesReport.errors.push(image)
    }
}
