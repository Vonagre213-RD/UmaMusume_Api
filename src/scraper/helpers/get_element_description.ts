import type { Locator } from "playwright";
import type { TriviaEntry } from "../../types/models/character.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function getElementDescription(element: Locator): Promise<TriviaEntry[]> {
    const fullDescription: TriviaEntry[] = [];
    const mainDescription = await element.evaluate((p) =>
        Array.from(p.childNodes)
            .filter((n) => {
                if (n.nodeType === n.TEXT_NODE) {
                    return n.textContent;
                }
                if (n.nodeName === "A") {
                    return n.textContent;
                }
                return false;
            })
            .map((n) => n.textContent?.replace(" - ", "").replace(/^,/, ""))
            .join("")
            .trim()
    );

    const hasSubElements = await element.locator("ul").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    const currentMainList = { description: mainDescription, facts: hasSubElements === true ? [] : null };

    if (hasSubElements) {
        const ulElement = element.locator("> ul").first();
        const listElements = await ulElement.locator("li").all();

        const description: TriviaEntry[] = [];

        for (const li of listElements) {
            const text = await getElementDescription(li);
            description.push(...text);
        }

        (currentMainList.facts as TriviaEntry[]).push(...description);
    }

    fullDescription.push(currentMainList);

    return fullDescription;
}
