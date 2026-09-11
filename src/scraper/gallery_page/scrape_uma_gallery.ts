import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { GallerySection } from "../../types/models/uma_gallery_/gallery.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { buildImageData, type RawDomImgData } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeUmaGallery(page: Page): Promise<Result<GallerySection[] | null, Error>> {
    try {
        const sections = (await page.locator(SELECTORS.gallerySections).all()).slice(1);

        const gallery: GallerySection[] = [];

        for (const section of sections) {
            const sectionName = await section.locator("h2").getAttribute("id");
            const sectionMedia = await getSectionMedia(section, page);

            if (sectionMedia === null || sectionName === null) {
                continue;
            }

            gallery.push({ sectionName, galleryEntries: sectionMedia });
        }

        return ok(gallery);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

async function getSectionMedia(section: Locator, page: Page): Promise<BasicImageType[] | null> {
    const sectionName = await section.locator("h2").getAttribute("id");
    const mediaList = section.locator(SELECTORS.sectionListItems);

    const rawEntries: RawDomImgData[] = await mediaList.evaluateAll((elements, sectionName) => {
        const entries: RawDomImgData[] = [];

        for (const element of elements) {
            try {
                const data = getRawImgData(element as HTMLElement);

                if (sectionName === "Game_Assets") {
                    const characterName = document.querySelector("#firstHeading")!.querySelector("span")!.textContent.replace(/\/.*/g, "");
                    data.customPath = `/gallery${sectionName}/${characterName}/${data.alt!.replaceAll(" ", "_")}.png`;
                }

                data.customPath = `/gallery/${sectionName}/${data.alt!.replaceAll(" ", "_")}.png`;

                entries.push(data);
            } catch (_err) { }
        }

        function getRawImgData(element: HTMLElement) {
            const imgElement = element.querySelector("img");
            const anchorElement = element.querySelector("a");
            let imageAlt = imgElement!.getAttribute("alt");

            const parent = imgElement!.parentElement;

            if (parent) {
                const aElement = parent.querySelector("a")!.getAttribute("href");
                if (aElement) {
                    imageAlt = aElement.replaceAll("/File:", "");
                }
            }

            const customPath = null;
            const fileHeight = imgElement!.getAttribute("data-file-height");
            const href = anchorElement!.getAttribute("href");
            const data: RawDomImgData = {
                src: imgElement!.getAttribute("src"),
                alt: imageAlt,
                href: href,
                fileHeight: fileHeight,
                customName: null,
                customPath: customPath
            };
            return data;
        }
        return entries;
    }, sectionName);

    const galleryEntries: BasicImageType[] = [];

    for (const entry of rawEntries) {
        const image = await buildImageData(page, entry, UMAMUSUME_WIKI_BASE_URL);

        if (!image) {
            continue;
        }
        galleryEntries.push(image);
    }

    return galleryEntries;
}
