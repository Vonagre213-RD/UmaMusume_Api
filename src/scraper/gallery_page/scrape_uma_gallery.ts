import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { GallerySection } from "../../types/models/uma_gallery_/gallery.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import getImageUrlInBestQuality from "../helpers/get_img_url_in_best_quality.js";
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

	const rawEntries: (BasicImageType & { href: string | null })[] = await mediaList.evaluateAll((elements, sectionName) => {
		const entries: (BasicImageType & { href: string | null })[] = [];

		for (const element of elements) {
			try {
				const image = window.getDomImage(element as HTMLElement, "https://umamusu.wiki/", undefined) as BasicImageType & { href: string | null };

				if (sectionName === "Game_Assets") {
					const characterName = document.querySelector("#firstHeading")!.querySelector("span")!.textContent.replace(/\/.*/g, "");
					const path = `/gallery${sectionName}/${characterName}/${image.name.replaceAll(" ", "_")}.png`;

					image.path = path;
					entries.push(image);
					continue;
				}

				const path = `/gallery${sectionName}/${image.name}.png`;

				image.path = path;
				entries.push(image);
			} catch (err) {
				console.error("warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err);
				if (err instanceof Error) {
					addErrorToReport(err.message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), err);
					continue;
				}
				addErrorToReport(Error(String(err)).message, "warning", "src/scraper/gallery_page/scrapeUmaGallery.ts", page.url(), Error(String(err)));
			}
		}

		return entries;
	}, sectionName);

	const galleryEntries: BasicImageType[] = [];

	for (const entry of rawEntries) {
		const betterQualityImage = await getImageUrlInBestQuality(page, entry.url, CONFIGURATION_DATA.config.imageQuality);

		if (isOk(betterQualityImage) && betterQualityImage.value !== null) {
			galleryEntries.push({ path: entry.path, url: betterQualityImage.value, name: entry.name });
			continue;
		}

		galleryEntries.push({ path: entry.path, url: entry.url, name: entry.name });
	}

	return galleryEntries;
}
