// one to one (TEpithetName)
export type TEpithet = {
	id: string;
	iconImageId: string;
	rank: "bronze" | "silver" | "gold";
};

// one to one (TEpithet)
export type TEpithetName = {
	id: string;
	epithetId: string;
	en: string;
	jp: string;
};

// many to one (TEpithet)
export type TEpithetCondition = {
	id: string;
	epithetId: string;
	condition: string;
};
