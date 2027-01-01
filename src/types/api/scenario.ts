import type { ApiBasicImage } from "./basicImage.js";

export type ApiScenario = {
	id: string;
	name: string;
	releaseDate: string;
	hasSecretEvents: boolean;
	statsCap: ApiScenarioStatsCap;
	logoImage: ApiBasicImage;
	links: ApiScenarioLink[];
};

export type ApiScenarioStatsCap = {
	id: string;
	speed: number;
	stamina: number;
	power: number;
	guts: number;
	wit: number;
	scenario: ApiScenario;
};

export type ApiScenarioLink = {
	id: string;
	link: string;
	scenario: ApiScenario;
};
