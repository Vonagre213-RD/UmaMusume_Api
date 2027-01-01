// one to one (TScenarioStatsCap)
export type TScenario = {
	id: string;
	name: string;
	logoImageId: string;
	releaseDate: string;
	hasSecretEvents: boolean;
	statsCapId: string;
};

// one to one (TScenario)
export type TScenarioStatsCap = {
	id: string;
	scenarioId: string;
	speed: number;
	stamina: number;
	power: number;
	guts: number;
	wit: number;
};

// many to one (TScenario)
export type TScenarioLink = {
	id: string;
	scenarioId: string;
	link: string;
};
