import type { Page } from "playwright";
import { SELECTORS } from "../../variables/globals.js";

export async function getLines(page: Page): Promise<{ characters: string[]; amountOfDialogues: number }[]> {
    const table = page.locator(SELECTORS.linesTable);

    const tr_elements = (await table.locator("tr").all()).slice(1);

    const lines: {
        characters: string[];
        amountOfDialogues: number;
    }[] = await Promise.all(
        tr_elements.map(async (tr) => {
            const td_elements = await tr.locator("td").all();

            return {
                characters: (await td_elements[0]!.innerText()).split(","),
                amountOfDialogues: Number(await td_elements[1]!.innerText())
            };
        })
    );

    return lines;
}
