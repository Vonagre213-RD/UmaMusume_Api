import type { Page } from "playwright";
import type { CharacterInfoBox } from "../../types/models/character.js";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { ColumnWithHeaderAndSection } from "../../types/models/uma_main_page/column_with_header_and_section.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { createCharacterInfoboxPlaceholder } from "./create_character_infobox_placeholder.js";
import { getImage } from "./get_image.js";
import { createPageInfobox, getInfoboxTableInformation } from "./Infobox_helpers.js";
import printReportError from "./print_report_error.js";
import { stringToCamelCase } from "./string_to_camel_case.js";

export async function scrapeCharacterInfobox(page: Page): Promise<Result<CharacterInfoBox, Error>> {
    try {
        const hasSection = await page.locator(SELECTORS.infoboxTableBody).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/helpers/scrape_character_infobox.ts", "warning", page.url(), "section not found");
        }

        const infoboxElement = page.locator(SELECTORS.infoboxTableBody);
        const trElements = infoboxElement.locator("tr");

        const characterInfoboxTable = await getInfoboxTableInformation(trElements);

        const infobox = await createPageInfobox(createCharacterInfoboxPlaceholder(), characterInfoboxTable, page, updateCharacterInfobox);

        const infoboxImages = await scrapeCharacterInfoboxImages(page);
        infobox.infoboxImages = infoboxImages;
        return ok(infobox);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/helpers/scrape_character_infobox.ts", page.url(), err);
            return error(err);
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/helpers/scrape_character_infobox.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

export async function scrapeCharacterInfoboxImages(page: Page): Promise<BasicImageType[]> {
    const infobox = await page.locator(".infobox").first().locator(SELECTORS.tabberPanel).all();
    const characterInfoboxImages: BasicImageType[] = [];
    const umaName = await page.locator("h1#firstHeading").textContent();
    for (const article of infobox) {
        const type = (await article.getAttribute("id"))!.match(REGEX.selectBeforeLastDash)![1];

        const image = (await getImage(page, article, UMAMUSUME_WIKI_BASE_URL, type, RESOURCESPATHS.main_page.infobox)) as BasicImageType;
        image.name = `${umaName}_${image.name}`;
        characterInfoboxImages.push(image as BasicImageType);
    }

    return characterInfoboxImages;
}

function updateCharacterInfobox(infobox: CharacterInfoBox, row: ColumnWithHeaderAndSection): void {
    if (row === null || infobox.profile === null) {
        return;
    }

    row.header = stringToCamelCase(row.header, "_");
    if (row.header === "threeSizes") {
        const numericThreeSizes = row.columnData!.replaceAll(REGEX.selectLetters, "").split(" ");

        const bust = Number(numericThreeSizes[0]);
        const waist = Number(numericThreeSizes[1]);
        const hips = Number(numericThreeSizes[2]);

        infobox.profile.threeSizes = {
            bust: Number.isNaN(bust) ? null : bust,
            waist: Number.isNaN(waist) ? null : waist,
            hips: Number.isNaN(hips) ? null : hips
        };
        return;
    }
    if (row.header === "height") {
        const numericHeight = row.columnData!.replaceAll(REGEX.selectLetters, "");
        infobox.profile.height = Number(numericHeight) ?? null;

        return;
    }

    if (row.header === "imageColors") {
        const separatedHex = row
            .columnData!.split(" ")
            .map((c) => c.trim())
            .filter((c) => c !== "");
        infobox.profile.imageColors = separatedHex;

        return;
    }

    if (row.header === "shoeSize") {
        const shoeSizes = row.columnData!.replaceAll(REGEX.selectLetters, "").split(",").map(Number);
        infobox.profile.shoeSize = shoeSizes ?? null;

        return;
    }
    if (row.header === "soloSong") {
        infobox.profile.soloSong = row.columnData!.split(",");

        return;
    }

    type availableSections = Exclude<"names" | "profile" | "voice", "">;
    infobox[row.section as availableSections]![row.header as string] = row.columnData;
}
