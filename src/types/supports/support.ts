import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Support {
    supportId: number;
    charId: number;
    portrait: BasicImageType;
    names: {
        en: string;
        jp: string;
        ko: string;
        tw: string;
    };
    titles: {
        en: string;
        jp: string;
        ko: string;
        tw: string;
    };
    rarity: string;
    type: string;
    releaseDates: {
        en: string;
        jp: string;
        ko: string;
        tw: string;
    };
    descriptions: {
        en: string;
        jp: string;
        ko: string;
        tw: string;
    };
    obtainedMethod: string;
    uniqueDescription: string | null;
    unique: SupportUnique | null;
    rareStuff: string[];
    skills: {
        hint: string[] | null;
        hintSkillIds: number[];
        events: string[];
        eventSkillIds: number[];
        eventSkillIdsEn: number[];
    };
    supportEffects: SupportEffectLevel[];
    stats: StatGainBlock[] | null;
    events: SupportEventsSection[];
    character: string;
    cardIdentificator: string;
}

export type SupportUnique = {
    effects: number[];
    level: number;
};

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
