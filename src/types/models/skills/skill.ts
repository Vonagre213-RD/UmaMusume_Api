import type { BasicImageType } from "../party_dash/shared_types.js";

export type TriggerGroup = {
    conditions: string[][];
    preconditions: string[][] | null;
    baseDuration: number | "Infinite";
    baseCooldown: number | null;
    effects: {
        name: string;
        amount: number;
        target: string | null;
    }[];
};

export type PossibleEvolution = {
    source: string;
    evolutionName: string;
};

export type Skill = {
    icon: BasicImageType | null;
    basicNamingInfo: {
        enName: string | null;
        jpName: string | null;
        jpDescription: string;
        enDescription: string;
    };
    obtentionData: {
        characters: string[] | null;
        charactersEvent: string[] | null;
        supportHints: string[] | null;
        supportEvents: string[] | null;
    };
    variants: {
        possibleEvolutions: PossibleEvolution[] | null;
        evolvedFrom: string | null;
        otherVersions: string[] | null;
    };
    triggersGroup: TriggerGroup[];
    scenarios: string[] | null;
    baseCost: number;
    activation: string;
    rarity: string;
};
