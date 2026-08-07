import type { Page } from "playwright";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import type { MediaAppearanceEntry, StudentIntroductionCaption } from "../../types/models/character.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { error, ok, parseError, type Result, isOk } from "../../types/result.js";
import getImageUrlInBestQuality from "../helpers/get_img_url_in_best_quality.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeStudentIntroduction(page: Page): Promise<Result<StudentIntroductionCaption[], Error>> {

    try {

        const hasSection = await page.locator("div:has(h2#Student_Introduction)").locator(`${SELECTORS.sectionHasContent}[@id='Student_Introduction']`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/main_page/scrapeStudentIntroduction.ts', 'warning', page.url(), "section not found")
        }

        const figureCaptions = await page.locator(SELECTORS.studentIntroductionFigures).all()

        const entries: StudentIntroductionCaption[] = []

        for (const figure of figureCaptions) {

            const isVisibleVideoElement = await figure.locator(SELECTORS.videoEmbedLink).first().isVisible({ timeout: 15000 })
            if (!isVisibleVideoElement) {
                continue
            }

            const umaName = await page.locator(SELECTORS.pageHeading).innerText()
            const videoElement = figure.locator(SELECTORS.videoEmbedLink).first()
            const href = await videoElement.getAttribute("href")
            const videoUrl = href!.replace("-nocookie", "").replace("embed/", "watch?v=").match(REGEX.selectUntilAutoplay)![0]

            const videoTitle = await videoElement.innerText()
            const videoPath = `/resources/videos/student_introduction_videos/${umaName}/${videoTitle}.mp4`.replaceAll(" ", "_")


            const figcaptionText = await figure.locator("figcaption").innerText()
            const region = figcaptionText.match(REGEX.selectTextInsideParentheses)![0].replaceAll(REGEX.selectParentheses, "") ?? ""
            let imageUrl = await figure.locator("img").getAttribute("src") ?? ""

            const anchorElementFileUrl = await figure.locator('a').first().getAttribute('href')

            if (anchorElementFileUrl) {
                const result = await getImageUrlInBestQuality(page, anchorElementFileUrl, CONFIGURATION_DATA.config.imageQuality)

                if (isOk(result) && result.value !== null) {
                    imageUrl = result.value as string
                }
            }

            const imagePath = `/resources/images/studentIntroduction/${umaName}/introduction_portrait_${region}.jpg`.replaceAll(" ", "_")


            entries.push({ videoUrl, videoTitle, videoPath, region: String(region), imagePath, imageUrl })

        }

        if (entries.length === 0) {

            throw new ReportError('section not found', 'src/scraper/main_page/scrapeStudentIntroduction.ts', 'warning', page.url(), "entries length was 0")
        }

        return ok(entries)


    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeStudentIntroduction.ts", page.url(), err)
            return error(err)

        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeStudentIntroduction.ts", page.url(), Error(String(err)))

        return error(parseError(err))

    }
}
