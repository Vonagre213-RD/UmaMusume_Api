import { chromium } from "playwright"
import { scrapeUmaInformation } from "../scrape_uma_information.js"
import type { Character } from "../../types/models/character.js"
import * as fs from "fs/promises"

export async function testScrapeUma(uma_path: string, output_path: string): Promise<Character> {
    const browser = await chromium.launch({ headless: false })
    const page = await browser.newPage()

    const result = await scrapeUmaInformation(uma_path, page)
    const json = JSON.stringify(result, null, 2)
    await fs.writeFile(output_path, json)

    //    await browser.close()

    return result
}
