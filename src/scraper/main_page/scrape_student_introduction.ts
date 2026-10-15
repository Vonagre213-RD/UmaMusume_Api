import type { Page } from "playwright";
import type { StudentIntroductionCaption } from "../../types/models/character.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS, } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeStudentIntroduction(page: Page): Promise<Result<StudentIntroductionCaption[], Error>> {
    try {
        const hasSection = await page.locator("div:has(h2#Student_Introduction)").locator(`//div[h2[@id='Student_Introduction']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/main_page/scrapeStudentIntroduction.ts", "warning", page.url(), "section not found", "section_not_found");
        }

        const figureCaptions = await page.locator(SELECTORS.studentIntroductionFigures).all();

        const entries: StudentIntroductionCaption[] = [];

        for (const figure of figureCaptions) {
            const isVisibleVideoElement = await figure.locator(SELECTORS.videoEmbedLink).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
            if (!isVisibleVideoElement) {
                continue;
            }

            const umaName = await page.locator(SELECTORS.pageHeading).innerText();
            const videoElement = figure.locator(SELECTORS.videoEmbedLink).first();
            const href = await videoElement.getAttribute("href");
            const videoUrl = href!.replace("-nocookie", "").replace("embed/", "watch?v=").match(REGEX.selectUntilAutoplay)![0];

            const videoTitle = await videoElement.innerText();
            const videoPath = `/resources/videos/student_introduction_videos/${umaName}/${videoTitle}.mp4`.replaceAll(" ", "_");

            const figcaptionText = await figure.locator("figcaption").innerText();
            const region = figcaptionText.match(REGEX.selectTextInsideParentheses)![0].replaceAll(REGEX.selectParentheses, "") ?? "";
            const imagePath = `/studentIntroduction/${umaName}`.replaceAll(" ", "_");

            const imageData = await getImage(figure, `introduction_portrait_${region}_${umaName}`, imagePath);

            imageData!.name = imageData!.name.replaceAll("_", " ");

            const data = {
                videoUrl,
                videoTitle,
                videoPath,
                region: String(region),
                portrait: imageData!
            };
            entries.push(data);
        }

        if (entries.length === 0) {
            throw new ReportError("empty section", "src/scraper/main_page/scrapeStudentIntroduction.ts", "warning", page.url(), "entries length was 0", "empty_section");
        }

        return ok(entries);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/uma_page/scrapeStudentIntroduction.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/uma_page/scrapeStudentIntroduction.ts", page.url(), Error(String(err)), "scrape_generic");

        return error(parseError(err));
    }
}
