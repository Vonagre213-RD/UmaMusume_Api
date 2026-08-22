import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASERESOURCEPATH } from "../../variables/globals.js";
import getImageUrlInBestQuality from "./get_img_url_in_best_quality.js";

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

    if (hrefLink) {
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
            name = imageUrl.match(/.*\/(.*)/)![1]!;
        } else {
            name = altText;
        }
    }

    if (!path) {
        path = "resourses/media/defaultPath";
    }

    if (!imageUrl.includes(baseUrl) && !imageUrl.includes("https://media.gametora.com")) {
        imageUrl = `${baseUrl}${imageUrl}`;
    }

    return {
        url: imageUrl!,
        name: name.replaceAll(/.png|.jpg/g, ""),
        path: `${path}/${name.replaceAll(" ", "_").replaceAll(/.png|.jpg/g, "")}.png`
    };
}

export function getDomImage(element: HTMLElement, baseUrl: string, customName?: string, customPath?: string): (BasicImageType & { href: string | null }) | null {
    const hrefLink = element.querySelector("a")!.getAttribute("href");

    const imageElement = element.querySelector("img");

    let imageUrl = element.querySelector("img")!.getAttribute("src");
    let name = customName;
    let path = customPath;

    if (!imageUrl) {
        return null;
    }
    if (!name) {
        const altText = imageElement!.getAttribute("alt");

        if (!altText) {
            name = imageUrl.match(/.*\/(.*)/)![1]!;
        } else {
            name = altText;
        }
    }

    if (!path) {
        path = `${BASERESOURCEPATH}/defaultPath`;
    }
    if (!path.startsWith("/")) {
        path = `/${path}`;
    }

    const width = Number(imageElement!.getAttribute("data-file-height"));
    const currentWidth = Number(imageUrl.match(/&width=(.*)/)![1]) as 0;

    if (width > currentWidth) {
        imageUrl = imageUrl.replace(/width=.*/, `width=${width}`);
    }

    if (!imageUrl.includes(baseUrl)) {
        imageUrl = `${baseUrl}${imageUrl}`;
    }

    const image = {
        url: imageUrl!,
        name: name,
        path: `${BASERESOURCEPATH}${path}/${name.replaceAll(" ", "_")}.png`
    };
    return { ...image, href: hrefLink };
}
