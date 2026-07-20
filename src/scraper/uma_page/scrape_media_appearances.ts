import type { Page } from "playwright";
import { SELECTORS } from "../../variables/globals.js";
import type { Media_Appearance_Entry } from "../../types/models/character.js";
import { add_error_to_report } from "../../variables/report.js";
import { error, ok, parseError, type Result } from "../../types/result.js";


export default async function scrape_media_appearances(page: Page): Promise<Result<Media_Appearance_Entry[] | null, Error>> {

    try {
        const media_appearances_elements = await page.locator(SELECTORS.character_media_appearances_media_name_divs).all()

        const entries: Media_Appearance_Entry[] = []

        for (const media of media_appearances_elements) {

            const appearances = await media.locator("+ ul > li").allInnerTexts()
            const media_name = await media.innerText()
            entries.push({ media: media_name, appearances })

        }
        if (entries.length === 0) {
            return ok(null)
        }

        return ok(entries)
    } catch (err) {
        if (err instanceof Error) {

            add_error_to_report("error", "uma_page/scrape_media_appearances.ts", page.url(), error(err))
            return error(err)
        }
        add_error_to_report("error", "uma_page/scrape_media_appearances.ts", page.url(), error(parseError(err)))
        return error(parseError(err))

    }
}
