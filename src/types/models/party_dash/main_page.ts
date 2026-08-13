import type { InfoboxImageEntry, TriviaEntry } from "../character.js";
import type { Gamemodes } from "./gamemodes.js";
import type { BasicImageType } from "./shared_types.js";
import type { PrologueStory, Story } from "./story.js";
import type { Team } from "./team.js";

export interface PartyDash {
	mainPage: PartyDashMainPage;
	stories: Story & PrologueStory[];
	teams: Team[];
	gamemodes: Gamemodes;
}

export type PartyDashMainPage = {
	introduction: string;
	about: string;
	trivia: TriviaEntry[] | null;
	gamePicture: BasicImageType;
	infobox: PartyDashMainPageInfoBox | null;
};

export type PartyDashMainPageInfoBox = {
	title: string;
	imageEntries: InfoboxImageEntry[];
	names: InfoboxNames;
	gameInformation: InfoboxGameInformation;
	[key: string]: string | InfoboxImageEntry[] | InfoboxNames | InfoboxGameInformation;
};

type InfoboxGameInformation = {
	developer: string[];
	publisher: string;
	platforms: string[];
	release: string;
	engine: string;
	[key: string]: string | string[];
};

type InfoboxNames = {
	english: string;
	kanji: string;
	romaji: string;
	chinese_traditional: string;
	[key: string]: string;
};
