import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Scenario {
	logo: BasicImageType;
	releaseDate: string;
	hasSecretEvents: boolean;
	scenarioLinks: string[];
	statsCap: {
		speed: number;
		stamina: number;
		power: number;
		guts: number;
		wit: number;
	};
}
