import type { BasicImageType, StatRanks } from "./shared_types.js";

export interface PartyDashCharacter {
    characterSprite: BasicImageType;
    biography: string;
    stats: PartyDashStat[];
    skills: PartyDashSkill[];
}

export type PartyDashStat = {
    name: string;
    rank: StatRanks;
    statImage: BasicImageType;
};

export type PartyDashSkill = {
    mainEvent: string;
    name: string;
    type?: string;
    description: string;
    skillIcon: BasicImageType;
};

