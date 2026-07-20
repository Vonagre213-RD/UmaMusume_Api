import {type Result } from "../types/result.js";

export const errors_report: Report_Error[] = []

export type Error_Level =
    | "Intended"
    | "warning"
    | "error"

export type Report_Error = {

    level: Error_Level;
    module: string;
    url: string;
    error: Error
}


export function add_error_to_report<E>(level: Error_Level, module: string, url: string, error: Result<never, E>): void {

    const err: Report_Error = {
        level,
        module,
        url,
        error: (error as {success: false, error: Error}).error
    }
    errors_report.push(err)


}
