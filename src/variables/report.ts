import { type Result } from "../types/result.js";

export const errorsReport: ReportError[] = []

export type ErrorLevel =
    | "Intended"
    | "warning"
    | "error"



export class ReportError extends Error {

    level: ErrorLevel = "error"
    url: string = ""
    module: string = ""
    cause: unknown;


    constructor(message: string, module: string, level: ErrorLevel, url: string, cause: unknown) {
        super(message);

        this.level = level
        this.url = url
        this.module = module
        this.cause = cause
        this.message = message
    }

}
export function addErrorToReport(message: string, level: ErrorLevel, module: string, url: string, error: Error): void {

    const err: ReportError = new ReportError(
        message,
        module,
        level,
        url,
        error.cause
    )


    err.name = error.name

    errorsReport.push(err)


}

export function addReportErrorToReport(report_error: ReportError) {
    errorsReport.push(report_error)
}
