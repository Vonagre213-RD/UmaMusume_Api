import type { Locator, } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { isOk } from "../../types/result.js";
import { BASERESOURCEPATH, } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import getImageUrlInBestQuality from "./get_img_url_in_best_quality.js";
import printReportError from "./print_report_error.js";
import path from "node:path";

export async function getImage(element: Locator, customName?: string, customPath?: string): Promise<BasicImageType | null> {
    const imgElement = element.locator("img");
    const isAnchorElement = await element.evaluate((el) => el.tagName === "a");
    const imageSrc = await imgElement.evaluate((el) => {
        const currentSrc = (el as HTMLImageElement).currentSrc ?? "SOY PENDEJO";

        if (!currentSrc) {
            return (el as HTMLImageElement).src;
        }
        return currentSrc;
    });

    if (!imageSrc) {
        return null;
    }
    const basicImage: Partial<BasicImageType> = {
        name: customName ?? "",
        url: imageSrc
    };

    if (isAnchorElement && imageSrc.includes("umamusu.wiki")) {
        const anchorElementHref = (await element.getAttribute("href")) ?? (await element.locator("a").getAttribute("src"));

        if (anchorElementHref) {
            const bestUrl = await getImageUrlInBestQuality(anchorElementHref);

            basicImage.name = anchorElementHref.replaceAll("/File:", "");

            basicImage.url = isOk(bestUrl) ? bestUrl.value! : (basicImage.url as string);
        }
    }

    if (basicImage.name === "" || !customName) {
        const alt = await imgElement.getAttribute("alt");

        basicImage.name = alt ?? "";
    }

    if (basicImage.name === "" || !basicImage.name) {
        const nameFromUrl = getNameFromUrl(basicImage.url!);

        if (!nameFromUrl) {
            return null;
        }

        basicImage.name = nameFromUrl;
    }

    if (!basicImage.name) {
        return null;
    }
    const currentPath = customPath ?? `/defaultPath`;

    const urlExtname = path.extname(basicImage.url!).replaceAll(/&width=.*/g, "");

    basicImage.name = basicImage.name.replaceAll(urlExtname, "");
    basicImage.path = `${BASERESOURCEPATH}${currentPath}/${basicImage.name.replaceAll(/[., ]/g, "_")}${urlExtname}`;

    return basicImage as BasicImageType;
}
export type RawDomImgData = {
    src: string;
    alt: string | null;
    href: string | null;
    fileHeight: string | null;
    customName: string | null;
    customPath: string | null;
    payload?: unknown;
};
export async function buildImageData(data: RawDomImgData): Promise<BasicImageType | null> {
    try {
        const customName = data.customName;
        const anchorElementHref = data.href;
        const customPath = data.customPath;
        const imageSrc = data.src;

        if (!imageSrc) {
            return null;
        }
        const basicImage: Partial<BasicImageType> = {
            name: customName ?? "",
            url: imageSrc
        };

        if (anchorElementHref) {
            const bestUrl = await getImageUrlInBestQuality(anchorElementHref);

            if (!data.alt) {
                basicImage.name = anchorElementHref.replaceAll("/File:", "");
            }

            basicImage.url = isOk(bestUrl) ? bestUrl.value! : (basicImage.url as string);
        }

        if (basicImage.name === "" || !customName) {
            if (!data.alt) {
                basicImage.name = path.basename(basicImage.url!);
            } else {
                basicImage.name = data.alt;
            }
        }

        if (basicImage.name === "") {
            const nameFromUrl = getNameFromUrl(basicImage.url!);

            if (!nameFromUrl) {
                return null;
            }

            basicImage.name = nameFromUrl;
        }

        if (!basicImage.name) {
            return null;
        }
        const currentPath = customPath ?? `${BASERESOURCEPATH}/defaultPath`;

        const urlExtname = path.extname(basicImage.url!).replaceAll(/&width=.*/g, "");

        basicImage.name = basicImage.name.replaceAll(urlExtname, "");
        basicImage.path = `${BASERESOURCEPATH}${currentPath}/${basicImage.name.replaceAll(/[., ]/g, "_")}${urlExtname}`;

        return basicImage as BasicImageType;
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return null;
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/scraper/helpers/get_image.ts", data.src, err, "image_url_resolve");
            return null;
        }
addErrorToReport(Error(String(err)).message, "warning", "src/scraper/helpers/get_image.ts", data.src, Error(String(err)), "image_url_resolve");

        return null;
    }
}

function getNameFromUrl(url: string): string | null {
    const selectAfterLastSlashRegex = /.*\/(.*)/;

    const decodedUrl = decodeURIComponent(url);
    const afterSlashText = decodedUrl.match(selectAfterLastSlashRegex)![1];

    if (!afterSlashText) {
        return null;
    }
    let name = afterSlashText;
    if (name.includes("f=")) {
        const nameSanitizer = /f=?(.*\.)/;

        name = name.match(nameSanitizer)![1]!.replace(".", "");
    }

    return name;
}
export function getDomImage() { }
