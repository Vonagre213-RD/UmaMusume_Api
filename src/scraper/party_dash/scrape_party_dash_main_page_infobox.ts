import type { Page } from "playwright";
import type { PartyDashMainPageInfoBox } from "../../types/models/party_dash/party_dash.js";
import type { ColumnWithHeaderAndSection } from "../../types/models/uma_main_page/column_with_header_and_section.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { createPartyDashMainPageInfoBoxPlaceholder } from "../helpers/create_party_dash_main_page_infobox_placeholder.js";
import { getInfoBoxName } from "../helpers/get_infobox_name.js";
import { createPageInfobox, getInfoboxTableInformation } from "../helpers/Infobox_helpers.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeCharacterInfoboxImages } from "../helpers/scrape_character_infobox.js";

export async function scrapePartyDashMainPageInfobox(page: Page): Promise<Result<PartyDashMainPageInfoBox, Error>> {
    try {
        const trElements = page.locator(SELECTORS.partyDashInfoboxRows);

        const infoboxRawInformation = await getInfoboxTableInformation(trElements);

        const infobox = await createPageInfobox(createPartyDashMainPageInfoBoxPlaceholder(), infoboxRawInformation, page, (infobox, row) => updatePartyDashInfobox(page, infobox, row));
        infobox.title = (await getInfoBoxName(page)) as string;
        infobox.gameInformation.platforms = infobox.gameInformation.platforms.filter((f) => f !== "");
        infobox.imageEntries = await scrapeCharacterInfoboxImages(page);

        return ok(infobox);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_party_dash_main_page_infobox.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_party_dash_main_page_infobox.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

async function updatePartyDashInfobox(page: Page, infobox: PartyDashMainPageInfoBox, row: ColumnWithHeaderAndSection): Promise<void> {
    const title = await getInfoBoxName(page);

    if (row.section.toLowerCase() === title!.toLowerCase()) {
        infobox.names[row.header] = row.columnData;
        return;
    }
    if (row.header === "developer") {
        infobox.gameInformation.developer = row.columnData.split("\n").map((text) => text.trim());
        return;
    }
    if (row.header === "platforms") {
        infobox.gameInformation.platforms = row.columnData.split("\n").map((text) => text.trim());
        return;
    }

    infobox.names[row.header] = row.columnData;

    return;
}
