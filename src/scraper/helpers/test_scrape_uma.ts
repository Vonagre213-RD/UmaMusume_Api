import { chromium } from "playwright"
import { scrape_uma_information } from "../scrape_uma_information.js"
import * as fs from "fs/promises"

export async function test_scrape_uma(uma_path: string, output_path: string) {
    const browser = await chromium.launch({ headless: false })
    const page = await browser.newPage()

    const result = await scrape_uma_information(uma_path, page)
    console.log
    const json = JSON.stringify(result, null, 2)
    await fs.writeFile(output_path, json)

    await browser.close()

    return result
}
