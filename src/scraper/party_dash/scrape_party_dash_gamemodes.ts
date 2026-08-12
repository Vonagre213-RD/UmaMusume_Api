import type { Page } from "playwright";
import { scrapeSlapdashGrandPrix } from "./scrape_slapdash_grand_prix.js";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import chalk from "chalk";

export async function scrapePartyDashGamemodes(page: Page) {
    try {
        console.log(chalk.cyan("[Gamemode] Slapdash Grand Prix"))
        const slapDashGrandPrix = await scrapeSlapdashGrandPrix(page)
        return ok(slapDashGrandPrix)
    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_party_dash_gamemodes.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_party_dash_gamemodes.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}
