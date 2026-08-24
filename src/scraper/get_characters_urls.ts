import chalk from "chalk";
import { chromium, type Browser } from "playwright";
import type { FranchiseMedia } from "../types/misc_types.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../variables/globals.js";

export default async function getCharacterUrls(browser: Browser,franchises: FranchiseMedia[]): Promise<{ franchise: FranchiseMedia; urls: string[]; original_length: number }[]> {

    const page = await browser.newPage();
    await page.goto(`${UMAMUSUME_WIKI_BASE_URL}/List_of_Characters`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

    const franchise_urls: {
        franchise: FranchiseMedia;
        urls: string[];
        original_length: number;
    }[] = [];
    for (const franchise of franchises) {
        const umaMusumeSection = page.locator(`div:has(#${franchise}) + div`).first();
        const characterCards = umaMusumeSection.locator(SELECTORS.iconBox);

        const data = await characterCards.evaluateAll((elements) => {
            return elements
                .map((element) => {
                    const aElement = element.querySelector("a");
                    if (aElement === null) {
                        return null;
                    }

                    const attribute = aElement.getAttribute("href");
                    return attribute;
                })
                .filter((href) => href);
        });

        if (!data) {
            continue;
        }

        franchise_urls.push({
            franchise,
            urls: data as string[],
            original_length: data.length
        });
        console.log(chalk.cyan(`[URLs] ${franchise} - ${data.length} URLs collected`));
    }


    console.log(chalk.green("[Done] All character URLs collected."));

    await page.close()
    return franchise_urls;
}
