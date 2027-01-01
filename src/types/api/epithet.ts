import type { ApiBasicImage } from "./basicImage.js";

export type ApiEpithet = {
	id: string;
	epithetId: number;
	dispOrder: number;
	rank: "bronze" | "silver" | "gold";
	char: number | null;
	scenario: number | null;
	iconImage: ApiBasicImage;
	names: ApiEpithetName | null;
	conditions: ApiEpithetCondition | null;
};

export type ApiEpithetName = {
	id: string;
	en: string;
	enGl: string | null;
	jp: string;
	ko: string | null;
	tw: string | null;
	epithet: ApiEpithet;
};

export type ApiEpithetCondition = {
	id: string;
	en: string;
	enGl: string | null;
	jp: string;
	ko: string | null;
	tw: string | null;
	epithet: ApiEpithet;
};
