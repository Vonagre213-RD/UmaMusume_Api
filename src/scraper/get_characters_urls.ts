import { chromium } from "playwright";
import type { FranchiseMedia } from "../types/misc_types.js";
import { SELECTORS } from "../variables/globals.js";


export default async function getCharacterUrls(franchise_media: FranchiseMedia): Promise<string[]> {
    const browser = await chromium.launch()
    const page = await browser.newPage()
    await page.goto("https://umamusu.wiki/List_of_Characters")

    const umaMusumeSection = page.locator(`div:has(#${franchise_media}) + div`).first()
    const characterCards = umaMusumeSection.locator(SELECTORS.iconBox)

    const data = await characterCards.evaluateAll(elements => {

        return elements.map(element => element.getAttribute("href")).filter(href => href)

    })

    await browser.close()
    return data as string[]

}
