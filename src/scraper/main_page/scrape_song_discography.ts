import type { Page } from "playwright";
import type { Song_Discography_Entry } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { add_error_to_report } from "../../variables/report.js";
import { SELECTORS } from "../../variables/globals.js";

export async function scrape_song_discography(page: Page): Promise<Result<Song_Discography_Entry[] | null, Error>> {

    try {
        const discography_table = page.locator(SELECTORS.song_discography_table)
        const table_body_rows = await discography_table.locator("tr").all()
        const discography_entries: Song_Discography_Entry[] = []

        for (const row of table_body_rows) {

            const inner_text = await row.locator("td").allTextContents()
            const song_name = inner_text[0]!
            const album = [inner_text[1]!]
            let type = inner_text[2]!

            if (type) {
                type = type.replaceAll("\n", "")
            }
            if (inner_text.length < 3) {

                discography_entries[discography_entries.length - 1]?.album.push(song_name)

                continue
            }
            discography_entries.push({ song_name, album, type })
        }

        if (discography_entries.length === 0) {
            return ok(null)
        }

        return ok(discography_entries)

    }
    catch (err) {
        console.log(err)
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_song_discography.ts", page.url(), error(err))
            return error(err)
        }

        add_error_to_report("error", "uma_page/scrape_song_discography.ts", page.url(), error(parseError(err)))
        return error(parseError(err))
    }


}
