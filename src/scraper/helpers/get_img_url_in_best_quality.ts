
import { clamp } from "../../helpers/math_clamp.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { webInformationScrapperBrowser } from "../web_information_scrapper.js";

export type { ImageQualities } from "../../types/image_qualities.js";

export default async function getImageUrlInBestQuality(file_url: string): Promise<Result<string | null, Error>> {
    const pageUrl = file_url;
    try {
        if (!CONFIGURATION_DATA.config.bestQualityImages) {
            return error(Error("Images in best quality is disabled"));
        }

        let index = 0;
        const siteUrl = `${UMAMUSUME_WIKI_BASE_URL}${file_url}`;

        const page = await webInformationScrapperBrowser!.newPage();
        await page.goto(siteUrl);

        const resolutionsElementsContainer = await page.locator("#file").locator("a").all();

        const anchorElementsCount = resolutionsElementsContainer.length - 1;
        switch (CONFIGURATION_DATA.config.imageQuality) {
            case "low":
                index = 0;
                break;
            case "medium":
                index = clamp(0, anchorElementsCount, anchorElementsCount - 2);
                break;
            case "high":
                index = clamp(0, anchorElementsCount, anchorElementsCount - 1);
                break;
            case "max":
                index = clamp(0, anchorElementsCount, anchorElementsCount);
                break;
        }

        const urls = await Promise.all(resolutionsElementsContainer.map((anchor) => anchor.getAttribute("href")));

        await page.close();

        const bestQualityUrl = urls[index] as string;

        return ok(`${UMAMUSUME_WIKI_BASE_URL}${bestQualityUrl}`);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/helpers/get_img_url_in_best_quality.ts", pageUrl, err, "image_url_resolve");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/helpers/get_img_url_in_best_quality.ts", pageUrl, Error(String(err)), "image_url_resolve");
        return error(parseError(err));
    }
}
