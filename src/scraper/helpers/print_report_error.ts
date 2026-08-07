import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { ReportError } from "../../variables/report.js";


export default function printReportError(error: ReportError): void {


    if (CONFIGURATION_DATA.config.errorsPrintLevels !== "All" && CONFIGURATION_DATA.config.errorsPrintLevels.includes(error.level)) {

        console.group(`Error: ${error.name}`);
        console.table({
            Message: error.message,
            Module: error.module,
            Level: error.level,
            Cause: error.cause,
            URL: error.url
        });
        console.groupEnd(); return
    }

    if (CONFIGURATION_DATA.config.errorsPrintLevels === "All") {
        console.group(`Error: ${error.name}`);
        console.table({
            Message: error.message,
            Module: error.module,
            Level: error.level,
            Cause: error.cause,
            URL: error.url
        });
        console.groupEnd(); return

    }

}
