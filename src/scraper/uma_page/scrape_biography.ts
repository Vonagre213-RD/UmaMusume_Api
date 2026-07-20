import type { Page } from "playwright"
import type { Biography_Entry, Wikitable_Entry } from "../../types/models/character.js"
import { REGEX, SELECTORS } from "../../variables/globals.js"
import { ok, error, parseError, type Result } from "../../types/result.js"
import { add_error_to_report } from "../../variables/report.js"

export async function scrape_biography(page: Page): Promise<Result<Biography_Entry | null, Error>> {

    try {


        let quote: string | null = null
        let paragraphs: string[] | null = null
        let entries: Wikitable_Entry[] | null = null

        if (await page.locator("blockquote").isVisible({ timeout: 5000 })) {
            quote = await page.locator("blockquote").innerText()
        }

        if (await page.locator(SELECTORS.character_background_paragraphs).first().isVisible({ timeout: 5000 })) {
            paragraphs = (await page.locator(SELECTORS.character_background_paragraphs).allTextContents()).map(p => p.replaceAll(REGEX.select_brackets_and_text_inside, "")).map(p => p.replaceAll(/\n/g, ""))
        }


        const wikitable_rows = await page.locator(".wikitable:not(div:has(h2#Song_Discography) ~ .wikitable)").first().locator("tr").all()

        if (await page.locator(".wikitable:not(div:has(h2#Song_Discography) ~ .wikitable)").first().isVisible({ timeout: 5000 })) {

            entries = []

            for (const [index, entry] of wikitable_rows.entries()) {

                try {
                    const trait_element = entry.locator("th")
                    let trait = ""

                    if (await trait_element.isVisible({ timeout: 4000 })) {
                        trait = await trait_element.innerText()
                    }

                    const description = [await entry.locator("td").innerText()]

                    if (trait == "") {
                        entries[index - 1]?.description.push(...description)
                        continue
                    }

                    entries.push({ trait, description })

                }
                catch (err) {
                    if (err instanceof Error) {
                        add_error_to_report("error", "scraper/scrape_biography.ts", page.url(), error(parseError(err)))
                        return error(err)

                    }
                    add_error_to_report("error", "scraper/scrape_biography.ts", page.url(), error(parseError(err)))
                    return error(parseError(err))
                }
            }
        }



        if (!await page.locator(SELECTORS.character_extra_info_paragraphs).isVisible({ timeout: 5000 })) {

            return ok({
                quote: quote,
                background: paragraphs,
                wikitable: entries,
                introduction: null
            })
        }
        const title = await page.locator(SELECTORS.wikitable_extra_info_div).nth(0).innerText()
        let description = (await page.locator(SELECTORS.character_extra_info_paragraphs).allInnerTexts())

    


        const biography: Biography_Entry = {
            quote: quote,
            background: paragraphs,
            wikitable: entries,
            introduction: {

                franchise: title,
                description
            }

        }
        return ok(biography)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "scraper/scrape_biography.ts", page.url(), error(err))
            return error(err)
        }

        add_error_to_report("error", "scraper/scrape_biography.ts", page.url(), error(parseError(err)))
        return error(parseError(err))
    }
}
