// one to one (TRaceName)
export type TRace = {
	id: string;
	iconImageId: string;
	year: string;
	turn: string;
	surface: string;
	track: string;
	type: string;
	distance: number | "varies";
	gradeImageId: string;
	grade: string;
	direction: "left" | "right";
	raceNamesId: string;
};

// one to one (TRace)
export type TRaceName = {
	id: string;
	raceId: string;
	en: string;
	jp: string;
};
