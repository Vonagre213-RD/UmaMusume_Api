import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Support {
    portrait: BasicImageType;
    names: {
        en: string;
        jp: string;
    };
    rarity: string;
    type: string;
    releaseDates: {
        en: string;
        jp: string;
    };
    skills: {
        hint: string[] | null;
        events: string[];
    };
    supportEffects: SupportEffectLevel[];
    stats: StatGainBlock[] | null;
    events: SupportEventsSection[];
    character: string,
    cardIdentificator: string
}

export type SupportEffect = {
    unlockedAt: number;
    name: string;
    value: number;
};

export type SupportEffectLevel = {
    level: number;
    effects: SupportEffect[];
};

export type SupportEventsSection = {
    name: string;
    chainEvents: {
        level: number;
        events: ChainEvent[];
    }[];
};

export type SupportEventLevel = {
    level: number;
    events: ChainEvent[];
}[];

export type ChainEvent = {
    level: number | "random";
    name: string;
    conditions: string[];
    showsAt: string[];
    choices: EventChoice[];
    scenarioLink: string | null;
};

export type EventChoice = {
    position: string;
    outcomes: {
        note: string;
        bonuses: StatGain[];
    }[];
};

export type StatGainBlock = {
    unlocksAt: number;
    stats: StatGain[];
};
export type StatGain = {
    name: string;
    values: number[];
};
