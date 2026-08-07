import type { Locator, Page } from "playwright";
import { BASE_URL, SELECTORS, REGEX } from "../../variables/globals.js";
import { type Result, error, ok, parseError, isOk } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import getImageUrlInBestQuality from "../helpers/get_img_url_in_best_quality.js";
import { createRacehorseInfoboxPlaceholder } from "../helpers/create_racehorse_infobox_placeholder.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import type { IrlHorseProfileInformation, RacehorseInfobox, RacehorseInfoboxImageEntry } from "../../types/models/irl_page/irl_page.js";
import type { BasicMediaData } from "../../types/models/basic_media_data.js";



export async function scrapeHorseInfobox(page: Page): Promise<Result<RacehorseInfobox, Error>> {
    try {

        const hasSection = await page.locator(SELECTORS.infoboxTableBody).locator(`${SELECTORS.sectionHasContent}`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseInfobox.ts', 'warning', page.url(), "section not found")
        }


        const infoboxElement = page.locator(SELECTORS.infoboxTableBody)
        const trElements = infoboxElement.locator("tr")

        const characterInfoboxTable = await getInfoboxTableInformation(trElements)

        const infobox: RacehorseInfobox = createRacehorseInfoboxPlaceholder()

        characterInfoboxTable.forEach(row => updateInfoboxProfileSectionInformation(infobox, row as [string, string]))
        infobox.infoboxImages = await scrapeCharacterInfoboxImages(page)
        infobox.profileInformation.silks = await getSilksData(page)

        const hasMayorWins = await infoboxElement.locator('b').getByText('Major wins').isVisible({ timeout: 5000 })
        const hasInfoboxExternalLinks = await infoboxElement.locator('th').getByText('External Links').isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })


        if (hasMayorWins) {
            infobox.mayorWins = (await infoboxElement.locator(SELECTORS.infoboxMayorWins).innerHTML()).split('<br>')
        }

        if (hasInfoboxExternalLinks) {
            await getExternalLinks(infoboxElement, infobox)
        }

        infobox.title = await getCharacterTitle(page)

        infobox.umaName = (await page.locator("#firstHeading").innerText()).replaceAll('IRL:', '').replaceAll("__", '_')





        return ok(infobox)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseInfobox.ts", page.url(), err)
            return error(err)
        }

        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseInfobox.ts", page.url(), Error(String(err)))
        return error(parseError(err))
    }
}

async function getExternalLinks(infoboxElement: Locator, infobox: RacehorseInfobox) {

    const trElements = infoboxElement.locator(SELECTORS.infoboxExternalLinksRows)

    const data = await trElements.evaluateAll(elements => {

        const rows: RowType[] = elements.map(element => {

            const td_elements = [...element.querySelectorAll('td')]


            const anchorElementUrl = element.querySelector('a')
            let value = ""

            if (anchorElementUrl) {
                value = anchorElementUrl.getAttribute('href') as string
                if (td_elements.length === 2) {
                    return {
                        header: td_elements[0]!.textContent,
                        value
                    }
                }
            }
            return {
                header: "single",
                value
            }
        })

        type RowType = {

            header: string,
            value: string
        }
        return rows



    })

    infobox.externalLinks = { others: [] }

    data.forEach(row => {

        if (row.header === "single") {

            infobox.externalLinks!.others!.push(row.value)
            return
        }

        infobox.externalLinks![row.header] = row.value

    })

}

async function getSilksData(page: Page): Promise<BasicMediaData | null> {


    const has_silk_element = await page.locator(SELECTORS.infoboxSilk).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

    if (!has_silk_element) {
        return null
    }


    const silksElement = page.locator(SELECTORS.infoboxSilk)

    let imageUrl = await silksElement.locator('img').getAttribute('src')

    let name = imageUrl!.match(REGEX.selectFParameter)![1]!.replaceAll('&', '')

    if (!name) {
        return null
    }
    const anchorElementFileUrl = await silksElement.locator('a').getAttribute('href')

    if (anchorElementFileUrl) {

        const result = await getImageUrlInBestQuality(page, anchorElementFileUrl, CONFIGURATION_DATA.config.imageQuality)

        if (isOk(result) && result.value !== null) {
            imageUrl = result.value as string
        }

    }

    return {
        name: name.replaceAll('.png', '').replaceAll('.', ''),
        url: `${BASE_URL}${imageUrl}`,
        path: `/resources/real_life/silks/${name}`
    }

}


async function scrapeCharacterInfoboxImages(page: Page): Promise<RacehorseInfoboxImageEntry[]> {


    const infobox = await page.locator(".infobox").first().locator(SELECTORS.tabberPanel).all()
    const characterInfoboxImages: RacehorseInfoboxImageEntry[] = []
    const tabs = await page.locator(SELECTORS.tabberTabs).all()

    for (const [index, article] of infobox.entries()) {

        await tabs[index]!.click({ button: "left" })

        const type = (await article.getAttribute('id'))!.split(' ')[0]!.replace(REGEX.selectBeforeLastDash, '')

        const hasDescription = await page.locator(SELECTORS.infoboxImageDescription).isVisible({ timeout: 5000 })

        let description = null

        if (hasDescription) {
            description = await page.locator(SELECTORS.infoboxImageDescription).textContent()


            if (description == '') {
                description = null
            }
        }

        let imageUrl = await article.locator("img").getAttribute("src")

        const anchorElementFileUrl = await article.locator('a').getAttribute('href')

        if (anchorElementFileUrl) {
            const result = await getImageUrlInBestQuality(page, anchorElementFileUrl, CONFIGURATION_DATA.config.imageQuality)

            if (isOk(result) && result.value !== null) {
                imageUrl = result.value as string
            }
        }

        const umaName = (await page.locator("#firstHeading").innerText()).replaceAll(REGEX.selectDotsAndSpaces, '_').replaceAll('IRL:', '').replaceAll("__", '_')

        if (!type || !imageUrl) {
            continue;
        }

        let imagePath = `/resources/infoboxImages/${umaName}/irl_${umaName}_${type}.jpg`

        if (description) {
            imagePath = `/resources/infoboxImages/${umaName}/${description.replaceAll(REGEX.selectDotsAndSpaces, '_').replaceAll('IRL:', '').replaceAll('__', '_')}.jpg`

        }

        characterInfoboxImages.push(
            {
                type: type,
                description,
                imageUrl: `${BASE_URL}${imageUrl}`,
                imagePath
            }

        )

    }

    return characterInfoboxImages

}


async function getCharacterTitle(page: Page): Promise<string | null> {

    const title = page.locator(SELECTORS.characterTitleRow)

    if (await title.isVisible() == false) {
        return null
    }

    return (await title.innerText()).replaceAll('"', "")
}


async function updateInfoboxProfileSectionInformation(infobox: RacehorseInfobox, row: [string, string]): Promise<void> {

    const profileInformationSections: Exclude<keyof IrlHorseProfileInformation, "silk">[] = ["birthday", "agency", "silks",
        "foaled",
        "sire",
        "dam",
        "damsire",
        "sex",
        "color",
        "owner",
        "trainer",
        "race_record",
        "earnings"]

    const namesLanguages = ["kanji", "romanji"]


    if (row[1] == '') {
        return
    }

    if (row[0] === 'earnings') {

        const splitData = row[1].split(' ') as [string, string]

        infobox.profileInformation.earnings = {
            amount: Number(splitData[0].replaceAll(',', '')),
            currency: splitData[1]
        }

        return
    }

    if (row[0] == 'race_record') {

        const starts = row[1].match(REGEX.selectTextBeforeColon)![1]
        const raceData = row[1].replace(REGEX.selectTextBeforeColon, '').trim().split('-')

        infobox.profileInformation.race_record = {
            starts: Number(starts),
            wins: Number(raceData[0]),
            places: Number(raceData[1]),
            shows: Number(raceData[2])
        }

        return
    }

    if (row[0] == 'owner' || row[0] == 'trainer') {

        infobox.profileInformation[row[0]] = row[1].split(',').map(t => t.trim())
        return
    }

    if (profileInformationSections.includes(row[0] as Exclude<keyof IrlHorseProfileInformation, "silk">) && row[0] !== "silks") {

        infobox.profileInformation[row[0]] = row[1]
        return

    }

}

export async function getInfoboxTableInformation(trElements: Locator): Promise<string[][]> {

    return await trElements.evaluateAll(elements => {
        return elements
            .map((e) => getElementColumns(e as HTMLElement))
            .filter((e) => e !== null);

        function getElementColumns(element: HTMLElement): [string, string] | null {
            const columns = element.querySelectorAll("td");
            if (
                columns[0] === undefined ||
                columns[1] === undefined
            ) {
                return null;
            }

            const firstColumn = columns[0].textContent
                .toLowerCase()
                .replaceAll(" ", "_")
                .replaceAll(/[()]/g, "");

            if (firstColumn == "trainer") {


                const childNodes = [...columns[1].childNodes]

                const text = childNodes.filter(n => n.nodeType === n.TEXT_NODE).map(n => n.textContent).join(',')

                return [firstColumn, text]

            }
            return [firstColumn, columns[1].textContent!];
        }

    })
}
