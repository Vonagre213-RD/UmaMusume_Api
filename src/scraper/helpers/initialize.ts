import * as fs from "fs/promises"
import { PATHS } from "../../variables/globals.js"
import * as sf from "fs"
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js"
import { defineConfig } from "playwright/test"
import type { Config } from "../../types/config.js"
import printReportError from "./print_report_error.js"
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js"


export async function initialize(): Promise<void> {
    await fs.mkdir(PATHS.data, { recursive: true })
    await fs.mkdir(PATHS.reports, { recursive: true })
    await fs.mkdir(PATHS.umasData, { recursive: true })
    await fs.mkdir(PATHS.partyDashData, { recursive: true })

    try {

        if (sf.existsSync('./config.json')) {
            const raw = await fs.readFile('./config.json', { encoding: 'utf-8' })

            const parsedData: Config = JSON.parse(raw)

            if (!parsedData) {
                return
            }

            if (parsedData.config) {
                CONFIGURATION_DATA.config = parsedData.config
            }
            if (parsedData.scrappingSection) {
                CONFIGURATION_DATA.scrappingSection = parsedData.scrappingSection
            }
        }

        defineConfig({
            expect: {
                timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
            }
        })
    }
    catch (err) {
        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/Initialize.ts", "", err)
            return
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/Initialize.ts", "", Error(String(err)))



    }
}

