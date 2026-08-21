import type { Locator, Page } from "playwright";
import { GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { getImage } from "../helpers/get_image.js";
import type { Item } from "../../types/items/item.js";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";

export async function getItemData(page: Page, content: string) {
    const element = page.getByText(content, { exact: true });

    const [icon, enName, jpName] = await getNamesAndIcons(page, element);

    const description = await getDescription(element);

    const id = await getId(element);

    const cap = await getCap(element);

    const uses = await getUses(element);

    const howToGet = await getHowToGet(element);

    const item: Item = {
        icon: icon,
        names: {
            en: enName,
            jp: jpName
        },
        description: description!,
        id: id,
        cap: cap,
        uses: uses,
        howToGet: howToGet
    };


    return item!
}


async function getNamesAndIcons(page: Page, element: Locator): Promise<[BasicImageType, string, string]> {

    const firstDiv = element.locator(":scope > div").first()

    const image = await getImage(page, firstDiv, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.items);

    const [enName, jpName] = await firstDiv.locator(":scope > div > div:nth-child(2) div").allTextContents() as string[]



    return [image!, enName!, jpName!]
}


async function getDescription(element: Locator) {
    return await element.locator(":scope > div").nth(1).textContent();
}

async function getId(element: Locator) {
    const text = await element.locator(":scope > div").nth(2).textContent()

    return Number(text!.replaceAll(/[a-zA-Z :]/g, ""))
}


async function getCap(element: Locator) {
    const text = await element.locator(":scope > div").nth(3).textContent()

    return Number(text!.replaceAll(/[a-zA-Z :{}_,]/g, ""))
}

async function getUses(element: Locator) {
    const text = element.locator(":scope > div").nth(4).locator(":scope li")


    if (! await element.locator(":scope > div").nth(4).isVisible()) {
        return null
    }

    return await text!.allTextContents()
}

async function getHowToGet(element: Locator) {
    const text = element.locator(":scope > div").nth(5).locator(":scope li")

    if (! await element.locator(":scope > div").nth(5).isVisible()) {
        return null
    }

    return await text!.allTextContents()
}
