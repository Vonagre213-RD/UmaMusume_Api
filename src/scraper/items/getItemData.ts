import type { Locator, Page } from "playwright";
import type { Item } from "../../types/items/item.js";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import { GAMETORIA_MEDIA_BASE_URL, REGEX, RESOURCESPATHS, SELECTORS } from "../../variables/globals.js";
import { getImage } from "../helpers/get_image.js";

export async function getItemData(page: Page, content: string): Promise<Item> {
	const element = page.getByText(content, { exact: true });

	const [[icon, enName, jpName], description, id, cap, uses, howToGet] = await Promise.all([getNamesAndIcons(page, element), getDescription(element), getId(element), getCap(element), getUses(element), getHowToGet(element)]);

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

	return item!;
}

async function getNamesAndIcons(page: Page, element: Locator): Promise<[BasicImageType, string, string]> {
	const firstDiv = element.locator(":scope > div").first();

	const image = await getImage(page, firstDiv, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.items);

	const [enName, jpName] = (await firstDiv.locator(SELECTORS.itemNamesContainer).allTextContents()) as string[];

	return [image!, enName!, jpName!];
}

async function getDescription(element: Locator): Promise<string | null> {
	return await element.locator(":scope > div").nth(1).textContent();
}

async function getId(element: Locator): Promise<number> {
	const text = await element.locator(":scope > div").nth(2).textContent();

	return Number(text!.replaceAll(REGEX.selectLettersSpacesAndColons, ""));
}

async function getCap(element: Locator): Promise<number> {
	const text = await element.locator(":scope > div").nth(3).textContent();

	return Number(text!.replaceAll(REGEX.selectLettersSpacesColonsBracesUnderscoresAndCommas, ""));
}

async function getUses(element: Locator): Promise<string[] | null> {
	const text = element.locator(":scope > div").nth(4).locator(":scope li");

	if (!(await element.locator(":scope > div").nth(4).isVisible())) {
		return null;
	}

	return await text!.allTextContents();
}

async function getHowToGet(element: Locator): Promise<string[] | null> {
	const text = element.locator(":scope > div").nth(5).locator(":scope li");

	if (!(await element.locator(":scope > div").nth(5).isVisible())) {
		return null;
	}

	return await text!.allTextContents();
}
