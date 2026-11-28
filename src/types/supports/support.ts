import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Support {
    supportId: number;
    charId: number;
    tid: string;
    portrait: BasicImageType;
    fullPortrait: BasicImageType;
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
    obtainedMethod: string;
    uniqueDescription: string | null;
    unique: SupportUnique | null;
    rareStuff: string[];
    skills: {
        hintSkillIds: number[];
        eventSkillIds: number[];
        eventSkillIdsEn?: number[] | undefined;
    };
    supportEffects: SupportEffectLevel[];
    stats: StatGainBlock[] | null;
    events: SupportEventsSection[];
    character: string;
    cardIdentificator: string;
}

export type SupportUnique = {
    effects: {
        type: number;
        value: number;
        value_1?: number;
        value_2?: number;
        value_3?: number;
        value_4?: number;
    }[];
    level: number;
};

export type SupportEffectText = {
    en: string;
    enEon: string;
    jp: string;
    ko: string;
    tw: string;
};

export type SupportEffectSymbol = "percent" | "none" | "level";
export type SupportEffectCalc = "mult" | "add";

export type SupportEffectValues = {
    amount: number;
    symbol: SupportEffectSymbol | null;
    calc: SupportEffectCalc | null;
};

export type SupportEffect = {
    effectId: number;
    unlockedAt: number;
    names: SupportEffectText;
    descriptions: SupportEffectText;
    values: SupportEffectValues;
    inactive: boolean;
    noValue: boolean;
    note: string;
};

export type SupportEffectLevel = {
    level: number;
    effects: SupportEffect[];
};

export interface SupportEventReward {
    type: string;
    value?: string | number;
    skillId?: number;
    targetCardId?: number;
    rawRewardId?: number;
}

export interface SupportEventChoice {
    rawChoiceId: number;
    choiceIndex: number;
    optionText: string;
    rewards: SupportEventReward[];
}

export interface SupportEventNames {
    ja: string;
    en: string | null;
    ko: string | null;
    zh_tw: string | null;
}

export interface ConditionsTupleType {
    flagId: 0 | 1
    flagData: {
        shortName: string;
        parameters: unknown[];
    }[];
}

export interface LimitFlagType {
    flagId: 1;
    limits: number[];
}

export interface BooleanFlagType {
    flagId: number;
    payload?: undefined | boolean;
}

export interface TypeCodeFlagType {
    flagId: 4;
    typeCode: string;
}

export interface CharIdFlagType {
    flagId: 5;
    charId: number;
}

export interface PatchTagFlagType {
    flagId: 8;
    patchTag: string;
}

export interface NoteFlagType {
    flagId: 12;
    note: string;
}

export interface OverrideFlagType {
    flagId: 2;
    overrides: { cardId: number; event: ChainEvent }[];
}

export interface HistoryFlagType {
    flagId: 9;
    history: { version: string; event: ChainEvent }[];
}

export interface AltFlagType {
    flagId: 11;
    altEvent: ChainEvent;
}

export interface PlacementFlagType {
    flagId: 13;
    placements: { position: number; meta: unknown; event: ChainEvent; rest: unknown[] }[];
}

export type ScalarFlagType =
    | TypeCodeFlagType
    | CharIdFlagType
    | PatchTagFlagType
    | NoteFlagType;

export type ConditionLimitFlagType =
    | ConditionsTupleType
    | LimitFlagType;

export type EventFlagType =
    | OverrideFlagType
    | HistoryFlagType
    | AltFlagType
    | PlacementFlagType;

export type ParsedFlag =
    | ConditionsTupleType
    | LimitFlagType
    | BooleanFlagType
    | TypeCodeFlagType
    | CharIdFlagType
    | PatchTagFlagType
    | NoteFlagType
    | OverrideFlagType
    | HistoryFlagType
    | AltFlagType
    | PlacementFlagType;

export interface SupportEvent {
    id: number;
    rawEventId: number;
    storyId: number | string;
    names: SupportEventNames;
    hasChoices: boolean;
    choices: SupportEventChoice[];
    flags: ParsedFlag[];
}

export type SupportEventSectionName =
    | "Chain Events"
    | "Random Events"
    | "Outing Events"
    | "Special Events"
    | string;

export interface SupportEventsSection {
    name: SupportEventSectionName;
    events: SupportEvent[];
}

export type ChainEvent = SupportEvent;
export type EventChoice = SupportEventChoice;

export type StatGainBlock = {
    unlocksAt: number;
    stats: StatGain[];
};
export type StatGain = {
    name: string;
    values: number[];
};
