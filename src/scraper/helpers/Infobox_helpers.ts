import type { Locator, Page } from "playwright";
import type { ColumnWithHeaderAndSection } from "../../types/models/uma_main_page/column_with_header_and_section.js";
import { SELECTORS } from "../../variables/globals.js";

//This is a really tuff implementation, I'm trully the goat ::Alucin::
export async function createPageInfobox<T>(infobox: T, table: ColumnWithHeaderAndSection[], page: Page, updateFn: (infobox: T, row: ColumnWithHeaderAndSection) => void): Promise<T> {
    for (const row of table) {
        updateFn(infobox, row);
    }

    const title = await getPageInfoboxTitle(page);

    if (title) {
        (infobox as object & { title: string }).title = title;
    }
    return infobox;
}

export async function getPageInfoboxTitle(page: Page): Promise<string | null> {
    const title = page.locator(SELECTORS.characterTitleRow);

    if ((await title.isVisible()) === false) {
        return null;
    }
    return (await title.innerText()).replaceAll('"', "");
}

export async function getInfoboxTableInformation(trElements: Locator): Promise<ColumnWithHeaderAndSection[]> {
    return await trElements.evaluateAll((elements) => {
        return elements.map((e) => getElementColumns(e as HTMLElement)).filter((e) => e !== null);

        function getElementColumns(element: HTMLElement): ColumnWithHeaderAndSection | null {
            const columns = element.querySelectorAll("td");
            const sectionElement = getElementSection(element);
            let section: string | null = null;

            if (!sectionElement) {
                return null;
            }

            section = sectionElement.innerText.toLowerCase().trim();
            if (section === undefined || columns[0] === undefined || columns[1] === undefined) {
                return null;
            }

            const firstColumn = columns[0].textContent.toLowerCase().replaceAll(" ", "_").replaceAll(/[()]/g, "");

            if (firstColumn === "soloSong") {
                const songs = [];
                const anchors = columns[1].querySelectorAll("a");

                for (const anchor of anchors) {
                    songs.push(anchor.innerText);
                }
                return {
                    section: section,
                    header: firstColumn,
                    columnData: songs.join(",")
                };
            }
            return {
                section: section,
                header: firstColumn,
                columnData: columns[1].textContent!
            };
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
    });
}
