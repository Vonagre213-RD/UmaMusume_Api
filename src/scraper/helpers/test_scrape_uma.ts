import * as fs from "node:fs/promises";
import { chromium, type Page } from "playwright";
import type { Character } from "../../types/models/character.js";
import { scrapeUmaInformation } from "../scrape_uma_information.js";

export async function testScrapeUma(uma_path: string, output_path: string): Promise<Character> {
    const browser = await chromium.launch({ headless: false });

    let mainPage: Page | null = null;
    let galleryPage: Page | null = null;
    let irlPage: Page | null = null;

    mainPage = await browser.newPage();
    galleryPage = await browser.newPage();
    irlPage = await browser.newPage();

    const result = await scrapeUmaInformation(uma_path, mainPage, galleryPage, irlPage);

    const json = JSON.stringify(result, null, 2);
    await fs.writeFile(output_path, json);


    return result;
}
