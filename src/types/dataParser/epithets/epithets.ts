// one to one (TEpithetName, TEpithetCondition)
export type TEpithet = {
	id: string;
	epithetId: number;
	iconImageId: string;
	dispOrder: number;
	rank: "bronze" | "silver" | "gold";
	char: number | null;
	scenario: number | null;
};

// one to one (TEpithet)
export type TEpithetName = {
	id: string;
	epithetId: string;
	en: string;
	enGl: string | null;
	jp: string;
	ko: string | null;
	tw: string | null;
};

// one to one (TEpithet)
export type TEpithetCondition = {
	id: string;
	epithetId: string;
	en: string;
	enGl: string | null;
	jp: string;
	ko: string | null;
	tw: string | null;
};
