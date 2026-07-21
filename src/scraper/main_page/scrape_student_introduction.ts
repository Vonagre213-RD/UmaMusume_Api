import type { Page } from "playwright";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import type { Media_Appearance_Entry, Student_Introduction_Caption } from "../../types/models/character.js";
import { add_error_to_report } from "../../variables/report.js";
import { error, ok, parseError, type Result } from "../../types/result.js";


export default async function scrape_student_introduction(page: Page): Promise<Result<Student_Introduction_Caption[] | null, Error>> {

    try {
        const figure_captions = await page.locator(SELECTORS.student_introduction_figures).all()

        const entries: Student_Introduction_Caption[] = []

        for (const figure of figure_captions) {

            const isVisible_video_element = await figure.locator("a.embedvideo-loader__link").first().isVisible({ timeout: 15000 })
            if (!isVisible_video_element) {
                continue
            }

            const uma_name = await page.locator("h1#firstHeading").innerText()
            const video_element = figure.locator("a.embedvideo-loader__link").first()
            const href = await video_element.getAttribute("href")
            const video_url = href!.replace("-nocookie", "").replace("embed/", "watch?v=").match(REGEX.select_until_autoplay)![0]
            const video_title = await video_element.innerText()
            const video_path = `/resources/videos/student_introduction_videos/${uma_name}/${video_title}.mp4`

            const figcaption_text = await figure.locator("figcaption").innerText()
            const region = figcaption_text.match(REGEX.select_text_inside_parentesis)![0].replaceAll(/[()]/g, "") ?? ""
            const image_url = await figure.locator("img").getAttribute("src") ?? ""
            const image_path = `/resources/images/student_introduction/${uma_name}/introduction_portrait_${region}.jpg`

        
            entries.push({ video_url, video_title, video_path, region: String(region), image_path, image_url })

        }
        
        if (entries.length === 0) {
            return ok(null)
        }

        return ok(entries)


    } catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_student_introduction.ts", page.url(), error(err))
            return error(err)

        }
        add_error_to_report("error", "uma_page/scrape_student_introduction.ts", page.url(), error(parseError(err)))
        return error(parseError(err))

    }
}
