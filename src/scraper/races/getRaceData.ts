import type { Locator, Page } from "playwright";
import { clamp } from "../../helpers/math_clamp.js";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { Race } from "../../types/races/race.js";
import { GAMETORIA_MEDIA_BASE_URL, REGEX, RESOURCESPATHS, SELECTORS } from "../../variables/globals.js";
import { getImage } from "../helpers/get_image.js";

export async function getRaceData(page: Page, content: string): Promise<Race> {
	const element = page.getByText(content, { exact: true }).first();

	const leftElement = element.locator(":scope > div").first();
	const rightElement = element.locator(":scope > div").last();

	const [[icon, enName, jpName], [year, turn, surface, direction, track, type, distance, gradeImage, grade]] = await Promise.all([getLeftElementInformation(page, leftElement), getRightElementInformation(page, rightElement)]);

	const race: Race = {
		icon: icon,
		names: {
			en: enName,
			jp: jpName
		},
		year: year,
		turn: turn,
		surface: surface,
		track: track,
		type: type,
		distance: distance,
		gradeImage: gradeImage,
		grade: grade,
		direction: direction
	};

	return race;
}

async function getLeftElementInformation(page: Page, leftElement: Locator): Promise<[BasicImageType, string, string]> {
	const icon = await getImage(page, leftElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.races);

	const [enName, jpName] = await leftElement.locator(":scope > div").last().locator(":scope > div").allTextContents();

	return [icon!, enName!, jpName!];
}

async function getRightElementInformation(page: Page, rightElement: Locator): Promise<[string, string, string, "right" | "left" | "varies", string, string, number | "varies", BasicImageType, string]> {
	const divs = rightElement.locator(":scope > div").first().locator(":scope > div");

	const [[year, turn], [surface, track, direction], [type, distance], [gradeImage, grade]] = await Promise.all([getRaceDates(divs), getRaceTrack(page, divs), getRaceDistance(divs), getRaceGrade(page, rightElement)]);

	return [year, turn, surface, direction, track, type, distance, gradeImage!, grade!];
}

async function getRaceDates(divs: Locator): Promise<[string, string]> {
	const texts = await divs.first().locator(":scope > div").allTextContents();

	return [texts[0]!, texts[1]!];
}

async function getRaceTrack(page: Page, divs: Locator): Promise<[string, string, "right" | "left" | "varies"]> {
	const texts = await divs.nth(1).locator(":scope > div").allTextContents();
	const arrowImage = await getImage(page, divs.nth(1).locator(":scope > div").first(), GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.races);

	if (!arrowImage) {
		return [texts[0]!, texts[1]!, "varies"];
	}
	const direction = arrowImage?.name.replaceAll("arrow_", "").toLowerCase() as "right" | "left";
	return [texts[0]!, texts[1]!, direction!];
}

async function getRaceDistance(divs: Locator): Promise<[string, number | "varies"]> {
	const texts = await divs.nth(2).locator(":scope > div").allTextContents();

	if (texts[1] === "varies") {
		return [texts[0]!, texts[1]];
	}

	return [texts[0]!, Number(texts[1]!.replaceAll(REGEX.selectLettersAndSpaces, ""))];
}

async function getRaceGrade(page: Page, rightElement: Locator): Promise<[BasicImageType, string]> {
	const grades = ["make debut", "maiden", "OP", "G3", "G2", "G1", "Pre-Op"];

	const image = await getImage(page, rightElement.locator(SELECTORS.elementContainingImage).last(), GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.races);

	const index = Number(image!.name.replaceAll(REGEX.selectLettersUnderscoresAndColons, ""));

	const grade = grades[clamp(0, 6, index)];
	return [image!, grade!];
}
