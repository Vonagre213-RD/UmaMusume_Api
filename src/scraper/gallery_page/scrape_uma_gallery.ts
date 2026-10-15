import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { GallerySection } from "../../types/models/uma_gallery_/gallery.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { SELECTORS, } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { buildImageData, type RawDomImgData } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";

const imagesIndex = new Map<string, BasicImageType>();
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
addErrorToReport(err.message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}

async function getSectionMedia(section: Locator, _page: Page): Promise<BasicImageType[] | null> {
    const sectionName = await section.locator("h2").getAttribute("id");
    const mediaList = section.locator(SELECTORS.sectionListItems);

    const rawEntries: RawDomImgData[] = await mediaList.evaluateAll((elements, sectionName) => {
        const entries: RawDomImgData[] = [];

        for (const element of elements) {
            try {
                const data = getRawImgData(element as HTMLElement);

                if (sectionName === "Game_Assets") {
                    const characterName = document.querySelector("#firstHeading")!.querySelector("span")!.textContent.replace(/\/.*/g, "");
                    data.customPath = `/gallery${sectionName}/${characterName}`;
                }

                data.customPath = `/gallery/${sectionName}`.replaceAll(/["\\]/g, "");

                entries.push(data);
            } catch (_err) {
                //just for this to don't explode
            }
        }

        function getRawImgData(element: HTMLElement) {
            const imgElement = element.querySelector("img");
            const anchorElement = element.querySelector("a");
            const imageAlt = imgElement!.getAttribute("alt");

            const customPath = null;
            const fileHeight = imgElement!.getAttribute("data-file-height");
            const href = anchorElement!.getAttribute("href");
            const data: RawDomImgData = {
                src: (imgElement as HTMLImageElement).currentSrc,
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
        const foundImage = imagesIndex.get(entry.src!);

        if (foundImage) {
            galleryEntries.push(foundImage);
            continue
        }
        const image = await buildImageData(entry);

        if (!image) {
            continue;
        }
        galleryEntries.push(image);

        imagesIndex.set(entry.src!, image);
    }

    return galleryEntries;
}
