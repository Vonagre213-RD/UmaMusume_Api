import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Scenario {
    logo: BasicImageType;
    releaseDate: string;
    hasSecretEvents: boolean;
    scenarioLinks: string[];
    name: string
    statsCap: {
        speed: number;
        stamina: number;
        power: number;
        guts: number;
        wit: number;
    };
}
