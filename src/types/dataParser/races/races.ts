// one to one (TRaceName)
export type TRace = {
	id: string;
	iconImageId: string;
	year: string;
	turn: string;
	surface: string | "varies";
	track: string;
	type: string | "varies";
	distance: number | "varies";
	gradeImageId: string;
	grade: string;
	direction: "left" | "right" | "straight" | "varies";
	raceNamesId: string;
};

// one to one (TRace)
export type TRaceName = {
	id: string;
	raceId: string;
	en: string;
	jp: string;
};
