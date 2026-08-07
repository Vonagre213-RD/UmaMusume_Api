import type { Page, Locator } from "playwright";
import { ok, error, type Result, parseError, isOk } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import type { GallerySection, GalleryEntry } from "../../types/models/uma_gallery_/gallery.js";
import getImageUrlInBestQuality from "../helpers/get_img_url_in_best_quality.js";
import { SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeUmaGallery(page: Page): Promise<Result<GallerySection[] | null, Error>> {
    try {

        const sections = (await page.locator(SELECTORS.gallerySections).all()).slice(1)

        const gallery: GallerySection[] = []

        for (const section of sections) {
            const sectionName = await section.locator("h2").getAttribute("id");
            const sectionMedia = await getSectionMedia(section, page)

            if (sectionMedia === null || sectionName === null) {
                continue
            }

            gallery.push({ sectionName, galleryEntries: sectionMedia })
        }

        return ok(gallery)
    }
    catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err)
            return error(err)

        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }
}



async function getSectionMedia(section: Locator, page: Page): Promise<GalleryEntry[] | null> {

    const sectionName = await section.locator("h2").getAttribute("id");
    const mediaList = section.locator(SELECTORS.sectionListItems)

    const rawEntries = await mediaList.evaluateAll((elements, sectionName) => {

        const entries = []

        for (const element of elements) {
            try {
                const mediaName = element.querySelector("div.gallerytext")?.textContent.replaceAll(" ","_")
                const anchorElement = element.querySelector("a")
                const href = anchorElement?.getAttribute("href") ?? null
                const imgSrc = element.querySelector("img")?.getAttribute("src")?.replace(/width=.*/, "width=1080") ?? null

                if (mediaName === undefined) {
                    continue
                }

                if (sectionName === "Game_Assets") {
                    const characterName = document.querySelector("#firstHeading")!.querySelector("span")!.textContent.replace(/\/.*/g, "")
                    const path = `/resources/${sectionName}/${characterName}/${mediaName.replaceAll(" ","_")}.png`

                    entries.push({ mediaName, href, imgSrc, path })

                    continue
                }
                const path = `/resources/${sectionName}/${mediaName}.png`

                entries.push({ mediaName, href, imgSrc, path })

            }
            catch (err) {
                console.error("warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err)
                if (err instanceof Error) {
                    addErrorToReport(err.message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err)
                    continue
                }
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), Error(String(err)))
                continue
            }
        }

        return entries
    }, sectionName)

    const galleryEntries: GalleryEntry[] = []

    for (const entry of rawEntries) {
        let url = entry.imgSrc ?? ""

        if (entry.href !== null) {
            const result = await getImageUrlInBestQuality(page, entry.href, CONFIGURATION_DATA.config.imageQuality)

            if (isOk(result) && result.value !== null) {
                url = result.value as string
            }
        }

        if (!url) {
            continue
        }

        galleryEntries.push({ mediaName: entry.mediaName, url, path: entry.path })
    }


    return galleryEntries
}

