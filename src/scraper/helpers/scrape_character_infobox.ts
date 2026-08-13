import type { Page } from "playwright";
import type { CharacterInfoBox, InfoboxImageEntry } from "../../types/models/character.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASE_URL, REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { createCharacterInfoboxPlaceholder } from "./create_character_infobox_placeholder.js";
import getImageUrlInBestQuality from "./get_img_url_in_best_quality.js";
import { createPageInfobox, getInfoboxTableInformation } from "./Infobox_helpers.js";
import printReportError from "./print_report_error.js";

export type ColumnWithHeaderAndSection = {
    section: string;
    header: string;
    columnData: string;
};

export async function scrapeCharacterInfobox(page: Page): Promise<Result<CharacterInfoBox, Error>> {
    try {
        const hasSection = await page.locator(SELECTORS.infoboxTableBody).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/helpers/scrape_character_infobox.ts", "warning", page.url(), "section not found");
        }

        const infoboxElement = page.locator(SELECTORS.infoboxTableBody);
        const trElements = infoboxElement.locator("tr");

        const characterInfoboxTable = await getInfoboxTableInformation(trElements);

        console.log(characterInfoboxTable);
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

export async function scrapeCharacterInfoboxImages(page: Page): Promise<InfoboxImageEntry[]> {
    const infobox = await page.locator(".infobox").first().locator(SELECTORS.tabberPanel).all();
    const characterInfoboxImages: InfoboxImageEntry[] = [];

    for (const article of infobox) {
        const name = (await article.locator("a").getAttribute("href"))?.match(REGEX.selectTextInsideParentheses);
        let imageUrl = await article.locator("img").getAttribute("src");

        const anchorElementFileUrl = await article.locator("a").getAttribute("href");

        if (anchorElementFileUrl) {
            const result = await getImageUrlInBestQuality(page, anchorElementFileUrl, CONFIGURATION_DATA.config.imageQuality);

            if (isOk(result) && result.value !== null) {
                imageUrl = result.value as string;
            }
        }

        const umaName = (await page.locator("#firstHeading").innerText()).replaceAll(" ", "_");

        if (!name || !imageUrl || !name[1]) {
            const fallbackName = (await article.locator("a").getAttribute("href"))?.replace("#tabber-", "").trim() ?? null;

            characterInfoboxImages.push({
                name: fallbackName!,
                url: `${BASE_URL}${imageUrl}`,
                path: `/resources/infoboxImages/${umaName}/${fallbackName}.jpg`
            });

            continue;
        }

        characterInfoboxImages.push({
            name: name[1],
            url: `${BASE_URL}${imageUrl}`,
            path: `/resources/infoboxImages/${umaName}/${name[1]}.jpg`
        });
    }

    return characterInfoboxImages;
}

//CharacterExclusive
export function updateCharacterInfobox(infobox: CharacterInfoBox, row: ColumnWithHeaderAndSection): void {
    if (row === null || infobox.profile === null) {
        return;
    }

    if (row.header === "threeSizes") {
        const numericThreeSizes = row.columnData!.replaceAll(REGEX.selectLetters, "").split(" ");

        const bust = Number(numericThreeSizes[0]) ?? null;
        const waist = Number(numericThreeSizes[1]) ?? null;
        const hips = Number(numericThreeSizes[2]) ?? null;

        infobox.profile.threeSizes = { bust, waist, hips };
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
