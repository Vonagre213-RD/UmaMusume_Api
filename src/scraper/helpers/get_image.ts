import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASERESOURCEPATH, REGEX } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import getImageUrlInBestQuality from "./get_img_url_in_best_quality.js";
import printReportError from "./print_report_error.js";

export async function getImage(page: Page, element: Locator, baseUrl: string, customName?: string, customPath?: string): Promise<BasicImageType | null> {
	const hasHrefLink = await element.locator("a").first().isVisible();
	let hrefLink: string | null = null;

	if (hasHrefLink) {
		hrefLink = await element.locator("a").first().getAttribute("href");
	}

	const hasImage = await element.locator("img").isVisible({ timeout: 5000 });

	if (!hasImage) {
		return null;
	}
	const imageElement = element.locator("img");

	let imageUrl = await element.locator("img").getAttribute("src");
	let name = customName;
	let path = customPath;
	const hasAnchor = await imageElement.locator("../..").locator("a").isVisible();

	if (hrefLink && imageUrl && !imageUrl.includes("gametora")) {
		const result = await getImageUrlInBestQuality(page, hrefLink, CONFIGURATION_DATA.config.imageQuality);

		if (isOk(result)) {
			imageUrl = result.value;
		}
	}

	if (!imageUrl) {
		return null;
	}
	if (!name) {
		const altText = await imageElement.getAttribute("alt");

		if (!altText) {
			name = imageUrl.match(REGEX.selectNameAfterLastSlash)![1]!;
		} else {
			name = altText;
		}
	}

	if (!path) {
		path = "/defaultPath";
	}

	if (!imageUrl.includes(baseUrl) && !imageUrl.includes("https://media.gametora.com")) {
		imageUrl = `${baseUrl}${imageUrl}`;
	}
	if (hasAnchor) {
		const el = await imageElement.locator("../..").locator("a").getAttribute("href");
		name = el!.replaceAll("/File:", "");
	}

	const sanitizedName = name.replaceAll(REGEX.selectImageExtensions, "").replaceAll(/[ .,:?]/g, "_");

	const image = {
		url: imageUrl!,
		name: name.replaceAll(REGEX.selectImageExtensions, "").replaceAll(" ", "_").trim(),
		path: `${BASERESOURCEPATH}${path.replaceAll(/[ .,:?]/g, "_")}/${sanitizedName}.png`
	};
	if (!image.path.startsWith("./")) {
		image.path = `./${image.path.replace(/^\//, "")}`;
	}

	image.path = image.path.replaceAll("//", "/").replaceAll("/.png/", "");

	return image;
}

export type RawDomImgData = {
	src: string | null;
	alt: string | null;
	href: string | null;
	fileHeight: string | null;
	customName: string | null;
	customPath: string | null;
	payload?: unknown;
};
export async function buildImageData(page: Page, data: RawDomImgData, baseUrl: string): Promise<BasicImageType | null> {
	try {
		let name = data.customName;
		let href = data.href;
		let path = data.customPath;
		let src = data.src;

		if (!src) {
			return null;
		}
		if (!name) {
			if (!name) {
				const altText = data.alt;

				if (!altText) {
					name = src.match(REGEX.selectNameAfterLastSlash)![1]!;
				} else {
					name = altText;
				}
			}
		}

		if (href) {
			const newUrl = await getImageUrlInBestQuality(page, href, CONFIGURATION_DATA.config.imageQuality);

			if (isOk(newUrl)) {
				src = newUrl.value;
			}
		}

		const width = Number(data.fileHeight);

		let currentWidth = null;

		if (src!.match(REGEX.selectWidthParameterValue)) {
			currentWidth = Number(src!.match(REGEX.selectWidthParameterValue)![1]);
		}
		if (width && href && currentWidth && width > currentWidth) {
			href = href.replace(REGEX.selectWidthParameterSuffix, `width = ${width}`);
		}

		if (!src!.includes(baseUrl)) {
			src = `${baseUrl}${src} `;
		}
		if (!path) {
			path = "/defaultPath";
		}

		const sanitizedName = name.replaceAll(REGEX.selectImageExtensions, "").replaceAll(/[ .,:?]/g, "_");

		path = path.replaceAll(/[ .,:?]/g, "");

		const image = {
			url: src!,
			name: name.replaceAll(REGEX.selectImageExtensions, "").trim(),
			path: `${BASERESOURCEPATH}${path}/${sanitizedName}.png`
		};

		image.path = image.path.replaceAll("//", "/").replaceAll("/.png/", "");

		if (!image.path.startsWith("./")) {
			image.path = `./${image.path.replace(/^\//, "")}`;
		}

		return image;
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return null;
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/helpers/get_image.ts", page.url(), err);
			return null;
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/helpers/get_image.ts", page.url(), Error(String(err)));

		return null;
	}
}

export function getDomImage() {}
