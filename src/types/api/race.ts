import type { ApiBasicImage } from "./basicImage.js";

export type ApiRace = {
	id: string;
	year: string;
	turn: string;
	surface: string | "varies";
	track: string;
	type: string | "varies";
	distance: number | "varies";
	grade: string;
	direction: "left" | "right" | "straight" | "varies";
	raceNames: ApiRaceName;
	gradeImage: ApiBasicImage;
	iconImage: ApiBasicImage;
};

export type ApiRaceName = {
	id: string;
	en: string;
	jp: string;
	race: ApiRace;
};
