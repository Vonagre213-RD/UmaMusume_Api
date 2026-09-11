import type { Page } from "playwright";
import type { BasicImageType, PrologueStory, TranscriptEntry, TranscriptEntryRawExtractedData } from "../../types/models/party_dash/party_dash.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { buildImageData, getImage } from "../helpers/get_image.js";
import { getLines } from "../helpers/get_lines.js";
import printReportError from "../helpers/print_report_error.js";
import scrapeCategories from "../main_page/scrape_categories.js";

export async function scrapePrologueStory(page: Page, url: string): Promise<Result<PrologueStory>> {
    try {
        await page.goto(`${UMAMUSUME_WIKI_BASE_URL}${url}`);
        const sypnosis = await page.locator(SELECTORS.prologueSynopsisParagraph).innerText();
        const transcript = await getTranscript(page, 0);
        const characters = await getCharacters(page);
        const lines = await getLines(page);
        const categories = await scrapeCategories(page);

        const prologue: PrologueStory = {
            sypnosis: sypnosis,
            transcript: transcript,
            characters: characters,
            lines: lines,
            categories: isOk(categories) ? categories.value : []
        };
        return ok(prologue);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_prologue_story.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_prologue_story.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

async function getCharacters(page: Page): Promise<{ characterName: string; profileImage: BasicImageType }[]> {
    const charactersElements = await page.locator(SELECTORS.prologueCharactersDivs).all();

    const characters: { characterName: string; profileImage: BasicImageType }[] = await Promise.all(
        charactersElements.map(async (element) => {
            const characterName = (await element.locator("a").getAttribute("href"))!.replaceAll("_", " ").replace("/", "");

            const image = await getImage(page, element, UMAMUSUME_WIKI_BASE_URL, `${characterName}_Profile`, RESOURCESPATHS.game.characters);
            return {
                characterName,
                profileImage: image!
            };
        })
    );

    return characters;
}

export async function getTranscript(page: Page, child: number): Promise<TranscriptEntry[]> {
    const dialoguesTable = page.locator(".wikitable").nth(child);

    const rawTranscript = await dialoguesTable.evaluate((table, storyPaths) => {
        function getRawImgData(element: HTMLElement) {
            const imgElement = element.querySelector("img");
            const anchorElement = element.querySelector("a");
            const imageAlt = imgElement!.getAttribute("alt");

            const customPath = storyPaths;
            const fileHeight = imgElement!.getAttribute("data-file-height");

            let href = null;
            if (anchorElement) {
                href = anchorElement.getAttribute("href");
            }
            const data = {
                src: imgElement!.getAttribute("src"),
                alt: imageAlt,
                href: href,
                fileHeight: fileHeight,
                customName: null,
                customPath: customPath
            };
            return data;
        }

        const tr_elements = table!.querySelectorAll("tr");

        const prologueTrasncript: TranscriptEntryRawExtractedData[] = [];

        let currentEntry: TranscriptEntryRawExtractedData | null = null;

        for (const [index, tr] of tr_elements.entries()) {
            const tdElement = tr.querySelector("td");
            const thElement = tr.querySelector("th");

            if (index === 0) {
                currentEntry = {
                    prologueImage: null,
                    dialogues: []
                };
                continue;
            }

            if (tdElement && tdElement.className === "background") {
                if (currentEntry) {
                    prologueTrasncript.push(currentEntry);
                }

                const imgElement = tdElement.querySelector("img")!.parentElement;

                const img = getRawImgData(imgElement!);

                const newEntry = {
                    prologueImage: img,
                    dialogues: []
                };

                currentEntry = newEntry;
                continue;
            }

            const dialogue = tdElement!.innerText;
            let speaker = null;
            if (thElement) {
                speaker = thElement.innerText!.replaceAll("\n", "");
            }

            if (currentEntry) {
                currentEntry.dialogues.push({
                    dialogue,
                    speaker
                });
            }
        }

        prologueTrasncript.push(currentEntry!);

        return prologueTrasncript;
    }, RESOURCESPATHS.party_dash.stories);

    const transcript: TranscriptEntry[] = [];

    for (const rawEntry of rawTranscript!) {
        if (rawEntry.prologueImage) {
            const parsedImage = await buildImageData(page, rawEntry.prologueImage, UMAMUSUME_WIKI_BASE_URL);

            const parsedEntry: TranscriptEntry = {
                prologueImage: parsedImage,
                dialogues: rawEntry.dialogues
            };

            transcript.push(parsedEntry);
            continue;
        }

        transcript.push({
            prologueImage: null,
            dialogues: rawEntry.dialogues
        });
    }

    return transcript;
}
