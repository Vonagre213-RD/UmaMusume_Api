import type { Page } from "playwright";
import type { BasicImageType, BasicMainEventEsqueleton, HowToPlaySection, Instruction } from "../../types/models/party_dash/party_dash.js";
import { error, isOk, ok, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL } from "../../variables/globals.js";
import { getImage } from "../helpers/get_image.js";

export async function scrapeGamemodeBasicEsqueleton(page: Page, url: string): Promise<BasicMainEventEsqueleton> {
    await page.goto(`${UMAMUSUME_WIKI_BASE_URL}${url}`);

    const howToPlaySection = await getHowToPlay(page);
    const cameos = await getCameos(page);
    const images = await getGallery(page);
    const portrait = await getImage(page.locator("figure"), undefined, RESOURCESPATHS.party_dash.gamemodes);
    const introduction = await page.locator("p").first().innerText();

    const esqueleton: BasicMainEventEsqueleton = {
        introduction: introduction!,
        portrait: portrait!,
        howToPlay: howToPlaySection,
        icon: null,
        description: "",
        cameos: null,
        gallery: null
    };

    if (isOk(cameos)) {
        esqueleton.cameos = cameos.value;
    }
    if (isOk(images)) {
        esqueleton.gallery = images.value;
    }
    return esqueleton;
}

async function getGallery(page: Page): Promise<Result<BasicImageType[], Error>> {
    const hasGallery = await page.locator(SELECTORS.gamemodeGallerySection).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (!hasGallery) {
        return error(Error("This gamemode doesnt has a gallery"));
    }

    const galleryElements = await page.locator(SELECTORS.gamemodeGalleryItems).all();

    const images = await Promise.all(galleryElements.map((element) => getImage(element, undefined, RESOURCESPATHS.party_dash.stories)));
    return ok(images.filter((image) => image !== null));
}

async function getCameos(page: Page): Promise<Result<string[], Error>> {
    const hasCameos = await page.locator(SELECTORS.gamemodeCameosSection).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (!hasCameos) {
        return error(Error(""));
    }

    const cameos = await page.locator(SELECTORS.gamemodeCameosItems).allInnerTexts();

    return ok(cameos);
}

async function getHowToPlay(page: Page): Promise<HowToPlaySection> {
    const title_elements = await page.locator(SELECTORS.gamemodeHowToPlaySections).all();

    const instructions: Instruction[] = await Promise.all(
        title_elements.map(async (title_element) => {
            const title = await title_element.innerText()!;
            const description = await title_element.locator("+ p").innerText()!;

            return {
                title,
                description
            };
        })
    );

    return {
        description: await page.locator(SELECTORS.gamemodeHowToPlayParagraph).innerText(),
        instructions
    };
}
