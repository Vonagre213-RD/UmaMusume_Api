import type { Locator, Page } from "playwright";
import { clamp } from "../../helpers/math_clamp.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import { GAMETORIA_MEDIA_BASE_URL, REGEX, RESOURCESPATHS, SELECTORS } from "../../variables/globals.js";
import { getImage } from "../helpers/get_image.js";

export async function getEpithetData(page: Page, content: string): Promise<Epithet> {
	let element = page.getByText(content, { exact: true });

	let rightElement = element.locator(":scope > div").last();

	let leftElement = element.locator(":scope > div").first();

	const rightInnerHtml = await rightElement.innerHTML();

	if (!rightInnerHtml.includes("<\\")) {
		element = page.locator(SELECTORS.nicknameRow).filter({ has: page.getByText(content, { exact: true }) });
	}

	rightElement = element.locator(":scope > div").last();

	leftElement = element.locator(":scope > div").first();

	const [jpName, enName, rank, image] = await getLeftElementData(page, leftElement);

	const conditions = await getConditions(rightElement);

	const epithet: Epithet = {
		icon: image,
		names: {
			en: enName!,
			jp: jpName!
		},
		conditions: conditions,
		rank: rank
	};

	return epithet;
}

async function getLeftElementData(page: Page, leftElement: Locator): Promise<[string, string, "bronze" | "silver" | "gold", BasicImageType]> {
	const [jpName, enName] = await leftElement.locator(":scope > div").allTextContents();

	const ranks: ("bronze" | "silver" | "gold")[] = ["bronze", "silver", "gold"];
	const image = await getImage(page, leftElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.epithets);

	const id = Number(image?.name.replaceAll(REGEX.selectLettersUnderscoresAndSpaces, "")) - 1;

	const rank = ranks[clamp(0, 2, id)];

	return [jpName!, enName!, rank!, image!];
}

async function getConditions(rightElement: Locator): Promise<string[]> {
	const liElements = rightElement.locator("li");

	return await liElements.allTextContents();
}
