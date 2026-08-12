import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { isOk } from "../../types/result.js";
import getImageUrlInBestQuality from "./get_img_url_in_best_quality.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";

export async function getImage(page: Page, element: Locator, name?: string, path?: string): Promise<BasicImageType | null> {

    const hrefLink = await element.locator('a').first().getAttribute('href')

    let imageUrl = await element.locator('img').getAttribute("src")

    if (hrefLink) {

        const result = await getImageUrlInBestQuality(page, hrefLink, CONFIGURATION_DATA.config.imageQuality)

        if (isOk(result)) {
            imageUrl = result.value
        }
    }

    if (!imageUrl) {
        return null
    }

    if (!name) {
        const name = imageUrl.replace("/File:", "")
        return {
            url: imageUrl!,
            name: name.replace(".png", ""),
            path: `resources/party_dash/stories${imageUrl.replace("/File:", "")}`
        }
    }
    if (!path) {
        return {
            url: imageUrl!,
            name: name,
            path: `resources/party_dash/stories/${imageUrl.replace("/File:", "")}`
        }

    }

    return {
        url: imageUrl!,
        name: name,
        path: path
    }

}
