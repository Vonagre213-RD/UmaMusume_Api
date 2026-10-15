import chalk from "chalk";
import type { Page } from "playwright";
import type { Gamemodes } from "../../types/models/party_dash/gamemodes.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeSlapdashGrandPrix } from "./scrape_slapdash_grand_prix.js";

export async function scrapePartyDashGamemodes(page: Page): Promise<Result<Gamemodes>> {
    try {
        console.log(chalk.cyan("[Gamemode] Slapdash Grand Prix"));
        const slapDashGrandPrix = await scrapeSlapdashGrandPrix(page);

        const gamemodes = { slapDashGrandPrix: isOk(slapDashGrandPrix) ? slapDashGrandPrix.value : null };
        return ok(gamemodes);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_party_dash_gamemodes.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_party_dash_gamemodes.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}
