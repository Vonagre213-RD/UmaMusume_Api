/**
 * Types for GameTora Support Card Chain Events and Decompressed Event Data
 */

import type { ParsedFlag } from "./support.js";

export interface LocalizedEventNames {
    ja: string;
    en: string;
    ko: string;
    zh_tw: string;
}

export type EventRewardCode =
    | "sp" // Speed
    | "st" // Stamina
    | "po" // Power
    | "gu" // Guts
    | "in" // Intelligence / Wit
    | "en" // Energy / Vitality
    | "mo" // Mood
    | "bo" // Bond Gauge
    | "pt" // Skill Points
    | "sk" // Skill Hint / Level
    | "ee" // Status Effect
    | string;

export interface EventReward {
    type: EventRewardCode;
    value?: string | number;
    skillId?: number;
    targetCardId?: number;
    rawRewardId?: number;
}

export interface DecompressedEventChoice {
    rawChoiceId: number;
    choiceIndex: number;
    optionText: string;
    rewards: EventReward[];
}

export interface DecompressedSupportEvent {
    id: number;
    rawEventId: number;
    storyId: number;
    names: LocalizedEventNames;
    hasChoices: boolean;
    choices: DecompressedEventChoice[];
    flags: ParsedFlag[];
}

export interface SupportCardEventChains {
    supportCardId: number;
    charId?: number;
    chainEvents: DecompressedSupportEvent[];
    randomEvents: DecompressedSupportEvent[];
}

export interface GametoraRawDictionaries {
    teNamesJa: string[];
    teNamesEn: string[];
    teNamesKo: string[];
    teNamesZhTw: string[];
    choiceTextsJa: string[];
    rewards: any[][];
}

