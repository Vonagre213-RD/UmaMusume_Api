import type { Page } from "playwright";
import type { Name_In_Other_Languages } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { add_error_to_report } from "../../variables/report.js";
import { SELECTORS } from "../../variables/globals.js";

export async function scrape_name_in_other_languages(page: Page): Promise<Result<Name_In_Other_Languages[] | null, Error>> {

    try {
        const discography_table = page.locator(SELECTORS.names_in_other_languages_table)
        const table_body_rows = await discography_table.locator("tr").all()
        const names_entries: Name_In_Other_Languages[] = []

        for (let i = 1; i < table_body_rows.length; i++) {

            const rows = await table_body_rows[i]!.locator("td").all()

            const language = (await rows[0]!.textContent())!.replaceAll("\n", "")
            const name = (await rows[1]!.textContent())!.replaceAll("\n", "")
            const meaning = (await rows[2]!.textContent())!.replaceAll("\n", "")
            const notes = (await rows[3]!.textContent())!.split("\n").filter(n => n !== "")

            if (language == null || name == null || meaning == null || notes == null) {
                continue
            }

            names_entries.push({ language, name, meaning, notes })
        }

        if (names_entries.length === 0) {
            return ok(null)
        }

        return ok(names_entries)
    }

    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_name_in_other_languages.ts", page.url(), error(err))
            return error(err)
        }

        add_error_to_report("error", "uma_page/scrape_name_in_other_languages.ts", page.url(), error(parseError(err)))
        return error(parseError(err))
    }


}

