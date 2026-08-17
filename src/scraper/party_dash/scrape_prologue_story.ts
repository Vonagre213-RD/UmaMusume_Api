import type { Page } from "playwright";
import type { BasicImageType, PrologueStory, TranscriptEntry } from "../../types/models/party_dash/party_dash.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { getLines } from "../helpers/get_lines.js";
import printReportError from "../helpers/print_report_error.js";
import scrapeCategories from "../main_page/scrape_categories.js";
import { getImage } from "../helpers/get_image.js";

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

async function getCharacters(page: Page) {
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

export async function getTranscript(page: Page, child: number) {
    const dialoguesTable = page.locator(".wikitable").nth(child);

    const transcript = await dialoguesTable.evaluate(
        (table, [UMAMUSUME_WIKI_BASE_URL, RESOURCESPATHS_party_dash_stories]) => {
            const tr_elements = table!.querySelectorAll("tr");

            const prologueTrasncript: TranscriptEntry[] = [];

            let currentEntry: TranscriptEntry | null = null;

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

                    const img = window.getDomImage(imgElement!, UMAMUSUME_WIKI_BASE_URL, undefined, RESOURCESPATHS_party_dash_stories);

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
        },
        [UMAMUSUME_WIKI_BASE_URL, RESOURCESPATHS.party_dash.stories] as const
    );

    return transcript;
}
