import type { Locator } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { SELECTORS } from "../../variables/globals.js";
import type { RawDomImgData } from "./get_image.js";
import { stringToCamelCase } from "./string_to_camel_case.js";

export async function basicTableScrapper<T extends object>(tableElement: Locator, emptyHeaderReplacement: string, customHeaders?: string[], multiIcon?: boolean, withText?: boolean, customPath?: string) {
    const thElementsText = await tableElement.locator("tr").first().locator("th").allInnerTexts();
    let headers = thElementsText.map((header) => (header === "\n" || header === "" ? emptyHeaderReplacement : stringToCamelCase(header.replaceAll("\n", ""), " ").replace("JP", "")));

    const tr_elements = tableElement.locator(SELECTORS.tableRowsExcludingHeader);

    if (!customHeaders && headers.length === 0) {
        const tdCount = await tr_elements.first().locator("td").count();

        for (let i = 0; i < tdCount; i++) {
            headers.push(`header_${i}`);
        }
    }

    if (customHeaders && customHeaders.length > 0) {
        headers = customHeaders;
    }

    const table: T[] = await tr_elements.evaluateAll(
        (tr_elements, [headers, multiIcon, withText, customPath]) => {
            function getRawImgData(element: HTMLElement): RawDomImgData {
                const imgElement = element.querySelector("img");
                const anchorElement = element.querySelector("a");
                let imageAlt = imgElement!.getAttribute("alt");

                const parent = element.parentElement;

if (parent && parent.tagName === "a") {
                imageAlt = parent!.getAttribute("href")!.replaceAll("/File:", "");
            }

                const customPath = null;
                const fileHeight = imgElement!.getAttribute("data-file-height");
                let href = null;

                if (anchorElement) {
                    href = anchorElement!.getAttribute("href");
                }
                const data: RawDomImgData = {
                    src: (imgElement as HTMLImageElement).currentSrc,
                    alt: imageAlt,
                    href: href,
                    fileHeight: fileHeight,
                    customName: null,
                    customPath: customPath
                };
                return data;
            }
            const table_data: T[] = [];

            for (const tr_element of tr_elements) {
                if (tr_element.childElementCount === 1 && tr_element.textContent === "") {
                    continue;
                }

                const data: {
                    [key: string]: string | string[] | RawDomImgData | RawDomImgData[] | { text: string; image: BasicImageType }[];
                } = {};
                const rowFieldsElements = [...tr_element.querySelectorAll("td")];

                rowFieldsElements.forEach((td_element, index) => {
                    const imgElement = td_element.querySelector("img");
                    if (imgElement) {
                        if (multiIcon) {
                            data[headers[index]!] = [];

                            td_element.querySelectorAll(":scope > span > a > img").forEach((element) => {
                                const imgParent = element.parentElement!;

                                const imgData = getRawImgData(imgParent);
                                imgData.customPath = customPath ?? null;

                                if (withText) {
                                    const text = imgParent.parentElement!.nextElementSibling!.querySelector("a")!.innerText;
                                    imgData.payload = { text };
                                }

                                (data[headers[index]!] as RawDomImgData[]).push(imgData);
                            });
                        } else {
                            const imgData = getRawImgData(td_element);

                            if (withText) {
                                const text = imgElement.parentElement!.nextElementSibling!.querySelector("a")!.innerText;
                                imgData.payload = { text };
                            }
                            imgData.customPath = customPath ?? null;
                            data[headers[index]!] = imgData;
                        }
                    } else {
                        data[headers[index]!] = td_element.innerText;
                    }
                });

                table_data.push(data as T);
            }

            return table_data.filter((row) => Object.entries(row).length > 0);
        },
        [headers, multiIcon, withText, customPath] as const
    );

    return table;
}
