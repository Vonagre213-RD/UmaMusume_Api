import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import type { CharacterMainPage } from "../../../types/models/character.js";

export function parseBriefIntroduction(mainPage: CharacterMainPage, parsedMainPage: Partial<TMainPage>): void {
	if (mainPage.briefIntroduction) {
		parsedMainPage.briefIntroduction = mainPage.briefIntroduction;
	}
}
