import type { Page } from "playwright";
import { get_element_description } from "../../helpers/get_element_description.js";
import type { Trivia_Entry } from "../../types/models/character.js"
import { error, ok, parseError, type Result } from "../../types/result.js";
import { add_error_to_report } from "../../variables/report.js";
import { SELECTORS } from "../../variables/globals.js";


export async function scrape_trivia(page: Page): Promise<Result<Trivia_Entry[] | null, Error>> {

    try {
        const ul_element = page.locator(SELECTORS.trivia_list)
        const li_elements = await ul_element.locator("> li").all()
        const trivia_entries: Trivia_Entry[] = []

        for (const li_element of li_elements) {

            let data = await get_element_description(li_element)

            if (data[0] == undefined) {
                continue
            }

            const description = data[0]

            let facts = null

            if (data.length > 1) {
                facts = data.slice(1)
            }
            trivia_entries.push({ description, facts })

        }
        if (trivia_entries.length === 0) {
            return ok(null)
        }

        return ok(trivia_entries)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_song_discography.ts", page.url(), error(err))
            return error(err)
        }

        add_error_to_report("error", "uma_page/scrape_song_discography.ts", page.url(), error(parseError(err)))
        return error(parseError(err))
    }
}
