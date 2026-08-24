import type { Page } from "playwright";
import type {
    BasicImageType,
    PartyDashMainPage,
} from "../../types/models/party_dash/party_dash.js";
import {
    error,
    isOk,
    ok,
    parseError,
    type Result,
} from "../../types/result.js";
import {
    RESOURCESPATHS,
    SELECTORS,
    UMAMUSUME_WIKI_BASE_URL,
} from "../../variables/globals.js";
import {
    addErrorToReport,
    addReportErrorToReport,
    ReportError,
} from "../../variables/report.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { scrapeTrivia } from "../main_page/scrape_trivia.js";
import { scrapePartyDashMainPageInfobox } from "./scrape_party_dash_main_page_infobox.js";

export async function scrapePartyDashMainPage(
    page: Page,
): Promise<Result<PartyDashMainPage, Error>> {
    try {
        await page.goto(
            `${UMAMUSUME_WIKI_BASE_URL}/Umamusume:_Pretty_Derby_%E2%80%93_Party_Dash`,
        );

        const mainPage: PartyDashMainPage = {
            infobox: null,
            introduction: "",
            about: "",
            trivia: null,
            gamePicture: null!,
        };

        const infobox = await scrapePartyDashMainPageInfobox(page);
        if (isOk(infobox)) {
            mainPage.infobox = infobox.value;
        }

        mainPage.introduction = await page.locator(".infobox + p").innerText();
        mainPage.about = await page.locator(SELECTORS.aboutParagraph).innerText();

        const trivia = await scrapeTrivia(page);
        if (isOk(trivia)) {
            mainPage.trivia = trivia.value;
        }

        mainPage.gamePicture = (await getImage(
            page,
            page.locator("figure"),
            UMAMUSUME_WIKI_BASE_URL,
            "All the events in the game, pictured from the release trailer.",
            RESOURCESPATHS.party_dash.gamemodes,
        )) as BasicImageType;

        await page.goto(
            `${UMAMUSUME_WIKI_BASE_URL}/Umamusume:_Pretty_Derby_%E2%80%93_Party_Dash`,
        );

        return ok(mainPage);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(
                err.message,
                "warning",
                "src/scraper/party_dash/scrape_party_dash_main_page.ts",
                page.url(),
                err,
            );
            return error(err);
        }
        addErrorToReport(
            Error(String(err)).message,
            "warning",
            "src/scraper/party_dash/scrape_party_dash_main_page.ts",
            page.url(),
            Error(String(err)),
        );
        return error(parseError(err));
    }
}
