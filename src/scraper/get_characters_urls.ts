import { chromium } from "playwright";
import type { FranchiseMedia } from "../types/misc_types.js";
import { SELECTORS } from "../variables/globals.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import chalk from "chalk";


export default async function getCharacterUrls(franchises: FranchiseMedia[]): Promise<{ franchise: FranchiseMedia, urls: string[], original_length: number }[]> {
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless })
    const page = await browser.newPage()
    await page.goto("https://umamusu.wiki/List_of_Characters")


    const franchise_urls: { franchise: FranchiseMedia, urls: string[], original_length: number }[] = []
    for (const franchise of franchises) {

        const umaMusumeSection = page.locator(`div:has(#${franchise}) + div`).first()
        const characterCards = umaMusumeSection.locator(SELECTORS.iconBox)

        const data = await characterCards.evaluateAll(elements => {

            return elements.map(element => {
                const aElement = element.querySelector('a');
                if (aElement === null) {
                    return
                }

                const attribute = aElement.getAttribute('href')
                return attribute;
            })
                .filter(href => href)
        })

        if (!data) {
            continue
        }

        franchise_urls.push({ franchise, urls: data as string[], original_length: data.length })
        console.log(chalk.yellow(`[${franchise} =====Url's Scraped=====]`))
    }

    await browser.close()

    console.log(chalk.yellow.bold("[=====All franchises Url's scrapped=====]"))

    return franchise_urls
}
