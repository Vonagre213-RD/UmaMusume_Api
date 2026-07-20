import type { Page } from "playwright";
import type { Relationship_Entry } from "../../types/models/character.js";
import { type Result, ok, error, parseError } from "../../types/result.js";
import { SELECTORS } from "../../variables/globals.js";
import { add_error_to_report } from "../../variables/report.js";
import { get_element_description } from "../../helpers/get_element_description.js";


export async function scrape_uma_relationships(page: Page): Promise<Result<Relationship_Entry[] | null, Error>> {
    try {
        const relationships_list = page.locator(SELECTORS.character_relationships_list).first()
        const list_elements = await relationships_list.locator('li').all()

        const entries: Relationship_Entry[] = []

        for (const element of list_elements) {

            let character_name = []
            let facts = null

            const relationship_data = await get_element_description(element)
            const description = relationship_data[0]!

            if (!(await element.locator("> b").first().isVisible({ timeout: 5000 }))) {
                continue
            }

            if (relationship_data.length > 1) {
                facts = relationship_data.slice(1)
            }

            character_name = await element.locator("> b").allInnerTexts()

            entries.push({ character_name, description, facts })

        }
        if (entries.length === 0) {
            return ok(null)
        }

        return ok(entries)
    }
    catch (err) {
        if (err instanceof Error) {

            add_error_to_report("error", "uma_page/scrape_uma_relationships", page.url(), error(err))
            return error(err)
        }
        add_error_to_report("error", "uma_page/scrape_uma_relationships", page.url(), error(parseError(err)))
        return error(parseError(err))
    }
}
