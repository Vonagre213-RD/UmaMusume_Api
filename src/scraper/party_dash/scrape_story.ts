import type { Page } from "playwright";
import { BASE_URL, SELECTORS } from "../../variables/globals.js";
import { type RewardsEntry, type Chapter, type Episode, type EventsInEveryChapterEntry, type TranscriptEntry, type Story } from "../../types/models/party_dash/party_dash.js";
import { getLines, getTranscript } from "./scrape_prologue_story.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { ok, type Result, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { getImage } from "../helpers/get_image.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";

export { getImage } from "../helpers/get_image.js";
export { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
export { stringToCamelCase } from "../helpers/string_to_camel_case.js";
export { stringToPascalCase } from "../helpers/string_to_pascal_case.js";

export default async function scrapeStory(page: Page, url: string): Promise<Result<Story, Error>> {
    try {

        await page.goto(`${BASE_URL}${url}`)

        const sypnosis = await page.locator(SELECTORS.synopsisParagraph).innerText()

        const noTranscription = (await page.locator(SELECTORS.transcriptParagraph).locator("a").getAttribute('title'))!.includes('(page does not exist)')
        let transcriptData = null

        if (!noTranscription) {
            const transcription_link = await page.locator(SELECTORS.transcriptParagraph).locator("a").getAttribute('href')
            transcriptData = await scrapeChaptersTranscription(page, `${transcription_link!}`)
        }

        const episodes_elements = await page.locator(SELECTORS.storyEpisodesDivs).all()

        const episodes: Episode[] = await Promise.all(episodes_elements.map(async (element, index) => {

            const episode = index + 1
            const episodeName = (await element.innerText()).match(/- (.*)/)![1]!.trim()
            let text = null

            if (await element.locator('+ p').isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
                text = await element.locator('+ p').innerText()
            }

            return {
                episode,
                name: episodeName,
                text

            }
        }))


        const character_elements = await page.locator("//div[h2[@id='Characters']]/following-sibling::p[preceding::h2[@id='Characters']]").all()


        const characters: Chapter[] = await Promise.all(character_elements.map(async (element) => {

            const elementText = await element.innerText()

            const chapter = Number(elementText.match(/([0-9]):/)![1]!)
            const characters = elementText.match(/:(.*)/)![1]!.split(',').map(c => c.trim())

            return {
                chapter,
                characters
            }

        }))


        const tableElement = page.locator(SELECTORS.eventsInEveryChapterTable)

        const eventsInEveryChapter = await basicTableScrapper<EventsInEveryChapterEntry>(tableElement, "chapter")

        const rewardsElement = page.locator(SELECTORS.rewardsDiv)
        const rewards = await basicTableScrapper<RewardsEntry>(rewardsElement, "chapter")
        const figure = await page.locator('figure').isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })
        let storyImage = null


        if (figure) {
            storyImage = await getImage(page, page.locator('figure').first())

        }

        const story: Story = {
            sypnosis: sypnosis,
            transcript: null,
            episodes: episodes,
            chapters: characters,
            eventsInEveryChapter: eventsInEveryChapter,
            rewards: rewards,
            storyImage: storyImage,
            transcriptLines: null
        }

        if (transcriptData) {
            story.transcript = transcriptData[0]
            story.transcriptLines = transcriptData[1]
        }

        return ok(story)

    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_story.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_story.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}


async function scrapeChaptersTranscription(page: Page, url: string): Promise<[{
    title: string
    chapter: number,
    transcript: TranscriptEntry[]
}[], {
    characters: string[],
    amountOfDialogues: number
}[]]> {

    await page.goto(`${BASE_URL}${url}`)

    const chaptersButtons = await page.locator(SELECTORS.tabberNav).locator('a').all()


    const chaptersTranscript = []


    for (const [index, button] of chaptersButtons.entries()) {

        await button.click({ button: "left" })

        const chapter = Number((await button.innerText()).replaceAll("Chapter", "").trim())
        const transcript = await getTranscript(page, index)
        const title = await page.locator('.wikitable').nth(index).locator('tr').first().innerText()

        const chapterTranscript = {

            title: title,
            chapter: chapter,
            transcript: transcript
        }


        chaptersTranscript.push(chapterTranscript)
    }


    const lines = await getLines(page)

    await page.goBack()
    return [chaptersTranscript, lines] as const
}
