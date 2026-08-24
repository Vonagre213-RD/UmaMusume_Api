import type { BasicImageType, UmaStat } from "./shared_types.js";
import type { RawDomImgData } from "../../../scraper/helpers/get_image.js";

export interface Gamemodes {
    slapDashGrandPrix: SlapdashGrandPrix | null;
}

export interface MainEvents {
    hurtlingHurdles: HurtlingHurdles | null;
    blazingBaskets: BlazingBaskets | null;
    gourmetGauntlet: GourmetGauntlet | null;
    dodgeballDemolition: DodgeballDemolition | null;
}

export type BasicMainEventEsqueleton = {
    introduction: string;
    description: string;
    icon: BasicImageType | null;
    portrait: BasicImageType;
    howToPlay: HowToPlaySection;
    cameos?: string[];
    gallery?: BasicImageType[];
};

export type HowToPlaySection = {
    description: string;
    instructions: Instruction[];
};

export type Instruction = {
    title: string;
    description: string;
};

export type MainEventsStats = {
    stat: UmaStat;
    effect: string;
};

export type Items = {
    icon: BasicImageType;
    itemName: string;
    effect: string;
};

export type HurtlingHurdles = BasicMainEventEsqueleton & {
    items: Items[];
    hurtlingHurdlesStats: MainEventsStats[];
};

export type SlapdashGrandPrix = {
    introduction: string;
    story: string[];
    gameplay: SlapdashGrandPrixGameplaySection;
    portrait: BasicImageType;
    mainEvents: MainEvents;
};

export type SlapdashGrandPrixGameplaySection = {
    description: string;
    succesionOrder: string[];
    shufflingModes: string;
    scoringSystem: {
        placing: number;
        pointsGained: number;
    }[];
    endingRewards: string;
    individualAwards: {
        award: string;
        pointsGained: string;
    }[];
};

export type BlazingBaskets = BasicMainEventEsqueleton & {
    fieldEffects: {
        name: string;
        effect: string;
    }[];
    BallTypes: ballTypeEntry[];
    stats: MainEventsStats[];
};

export type ballTypeEntry = {
    texture: BasicImageType;
    BallType: string;
    Effect: string;
};

export type ballTypeEntryRawExtractedData = {
    texture: RawDomImgData;
    BallType: string;
    Effect: string;
};

export type GourmetGauntlet = BasicMainEventEsqueleton & {
    specialDishes: {
        icon: BasicImageType;
        name: string;
        effect: string;
    }[];
    stats: {
        title: string;
        list: MainEventsStats[];
    }[];
};

export type DodgeballDemolition = BasicMainEventEsqueleton & {
    BallTypes: ballTypeEntry[];
    stats: MainEventsStats[];
};
