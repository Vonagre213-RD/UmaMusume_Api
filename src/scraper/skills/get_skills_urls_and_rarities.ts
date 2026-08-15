import type { Page } from "playwright";
import { BASE_URL } from "../../variables/globals.js";

export default async function getSkillsUrlsAndRarities(page: Page) {
    await page.goto(`${BASE_URL}/Game:List_of_Skills`);

    const raritiesTitles = page.locator("//div[h2[@id='Basic_Skills']]/following-sibling::*[self::div[h3] or self::div[h2[@id='Unique_Skills']]]");

    const urls: { rarity: string; urls: string[] }[] = await raritiesTitles.evaluateAll((titles) => {
        const data: { rarity: string; urls: string[] }[] = [];

        for (const title of titles) {
            const table = title.nextElementSibling;

            const body_tr_elements = (table as HTMLElement).querySelectorAll("tbody > tr");

            const urls = [...body_tr_elements].map((tr) => {
                const tdElements = tr.querySelectorAll("td");

                const url = tdElements[1]!.querySelector("a")!.getAttribute("href");

                return url;
            });

            data.push({
                rarity: title.textContent,
                urls: urls as string[]
            });
        }

        return data;
    });

    return urls;
}
