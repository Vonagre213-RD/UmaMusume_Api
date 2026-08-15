import type { Locator } from "playwright";

export default async function basicKeyValueHeaderTableScraper<T extends Object>(tableElement: Locator, emptyHeaderReplacement: string | null, customHeaders: string[], multiIcon: boolean) {
    let headers = [];

    if (customHeaders.length === 0) {
        const trElementsText = (await tableElement.locator("tr").first().locator("th").allInnerTexts()).filter((text) => text !== "").map((text) => text.replace("JP", "").trim());

        headers = trElementsText;
        if (emptyHeaderReplacement) {
            headers = [emptyHeaderReplacement, ...headers];
        }

        console.log(headers);
    }
    if (customHeaders) {
        headers = customHeaders;
    }
}
