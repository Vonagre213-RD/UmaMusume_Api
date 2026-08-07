import type { Locator, Page } from "playwright";
import { type CharacterInfoBox, type InfoboxImageEntry } from "../../types/models/character.js";
import { createCharacterInfoboxPlaceholder } from "./create_character_infobox_placeholder.js";
import { BASE_URL, SELECTORS, REGEX } from "../../variables/globals.js";
import { type Result, error, ok, parseError, isOk } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "./print_report_error.js";
import getImageUrlInBestQuality from "./get_img_url_in_best_quality.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export type ColumnWithHeaderAndSection = {
    section: string,
    header: string,
    columnData: string
}

export async function scrapeCharacterInfobox(page: Page): Promise<Result<CharacterInfoBox, Error>> {
    try {

        const hasSection = await page.locator(SELECTORS.infoboxTableBody).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/helpers/scrapeCharacterInfobox.ts', 'warning', page.url(), "section not found")
        }


        const infoboxElement = page.locator(SELECTORS.infoboxTableBody)

        const trElements = infoboxElement.locator("tr")

        const characterInfoboxTable = await getInfoboxTableInformation(trElements)

        const infobox = await createCharacterInfobox(characterInfoboxTable, page)

        const infoboxImages = await scrapeCharacterInfoboxImages(page)
        infobox.infoboxImages = infoboxImages
        return ok(infobox)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeCharacterInfobox.ts", page.url(), err)
            return error(err)
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeCharacterInfobox.ts", page.url(), Error(String(err)))
        return error(parseError(err))
    }
}

async function scrapeCharacterInfoboxImages(page: Page): Promise<InfoboxImageEntry[]> {

    const infobox = await page.locator(".infobox").first().locator(SELECTORS.tabberPanel).all()
    const characterInfoboxImages: InfoboxImageEntry[] = []

    for (const article of infobox) {

        const name = (await article.locator("a").getAttribute("href"))?.match(REGEX.selectTextInsideParentheses)
        let imageUrl = await article.locator("img").getAttribute("src")

        const anchorElementFileUrl = await article.locator('a').getAttribute('href')

        if (anchorElementFileUrl) {
            const result = await getImageUrlInBestQuality(page, anchorElementFileUrl, CONFIGURATION_DATA.config.imageQuality)

            if (isOk(result) && result.value !== null) {
                imageUrl = result.value as string
            }
        }

        const umaName = (await page.locator("#firstHeading").innerText()).replaceAll(" ", "_")


        if (!name || !imageUrl || !name[1]) {
            continue;
        }

        characterInfoboxImages.push(
            {
                name: name[1],
                imageUrl: `${BASE_URL}${imageUrl}`,
                imagePath: `/resources/infoboxImages/${umaName}/${name[1]}.jpg`
            }
        )

    }

    return characterInfoboxImages

}
async function createCharacterInfobox(table: ColumnWithHeaderAndSection[], page: Page): Promise<CharacterInfoBox> {
    const infobox = createCharacterInfoboxPlaceholder();
    for (const row of table) {
        updateCharacterInfobox(infobox, row);
    }

    const title = await getCharacterTitle(page)

    if (title) {
        infobox.title = title
    }
    return infobox
}

async function getCharacterTitle(page: Page): Promise<string | null> {


    const title = page.locator(SELECTORS.characterTitleRow)

    if (await title.isVisible() == false) {
        return null
    }
    return (await title.innerText()).replaceAll('"', "")
}

function updateCharacterInfobox(infobox: CharacterInfoBox, row: ColumnWithHeaderAndSection): void {

    if (row == null || infobox.profile === null) {

        return
    }


    if (row.header == "threeSizes") {
        const numericThreeSizes = row.columnData!.replaceAll(REGEX.selectLetters, "").split(" ");

        const bust = Number(numericThreeSizes[0]) ?? null;
        const waist = Number(numericThreeSizes[1]) ?? null;
        const hips = Number(numericThreeSizes[2]) ?? null;

        infobox.profile.threeSizes = { bust, waist, hips };
        return;
    }
    if (row.header == "height") {
        const numericHeight = row.columnData!.replaceAll(REGEX.selectLetters, "");
        infobox.profile.height = Number(numericHeight) ?? null;

        return;
    }

    if (row.header == "imageColors") {
        const separatedHex = row.columnData!.split(" ").map(c => c.trim()).filter(c => c !== "")
        infobox.profile.imageColors = separatedHex

        return;
    }

    if (row.header == "shoeSize") {
        const shoeSizes = row.columnData!.replaceAll(REGEX.selectLetters, "").split(",").map(Number);
        infobox.profile.shoeSize = shoeSizes ?? null;

        return;
    }
    if (row.header == "soloSong") {
        infobox.profile.soloSong = row.columnData!.split(",")

        return;
    }

    infobox[row.section][row.header!] = row.columnData

}



export async function getInfoboxTableInformation(trElements: Locator): Promise<ColumnWithHeaderAndSection[]> {

    return await trElements.evaluateAll(elements => {
        return elements
            .map((e) => getElementColumns(e as HTMLElement))
            .filter((e) => e !== null);

        function getElementColumns(element: HTMLElement): ColumnWithHeaderAndSection | null {
            const columns = element.querySelectorAll("td");
            const section = getElementSection(element).innerText.toLowerCase().trim();

            if (
                section === undefined ||
                columns[0] === undefined ||
                columns[1] === undefined
            ) {
                return null;
            }

            const firstColumn = columns[0].textContent
                .toLowerCase()
                .replaceAll(" ", "_")
                .replaceAll(/[()]/g, "");

            if (firstColumn == "soloSong") {

                const songs = []
                const anchors = columns[1].querySelectorAll("a")

                for (const anchor of anchors) {
                    songs.push(anchor.innerText)
                }
                return { section: section, header: firstColumn, columnData: songs.join(',`') }
            }
            return { section: section, header: firstColumn, columnData: columns[1].textContent! }
        }

        function getElementSection(element: HTMLElement): HTMLElement {
            let prev = element;
            while (prev) {

                const th = prev.querySelector("th");

                if (th) {
                    break;
                }
                prev = prev.previousElementSibling as HTMLElement;
            }
            return prev;
        }
    })
}
