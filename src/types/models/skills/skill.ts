import type { BasicImageType } from "../party_dash/shared_types.js";

export interface Skill {
    icon: BasicImageType;
    descriptionEN?: string;
    descriptionJP?: string;
    nameEN?: string;
    nameJP?: string;
    skillEffects: SkillEffect[];
    skillType: string;
    skillRarity: string;
    skillInfo: SkillInfo;
}

export type SkillInfo = {
    upgradesTo?: string;
    upgradesFrom?: string;
    skillPoints: number;
    skillPointsFromPreviousUpgrades?: number;
    evaluationPoints: number;
    uniqueSkillFor?: string;
    pointRatio: number;
    evolutionFor?: string;
    evolvesFrom?: string;

    [key: string]: string | number;
};

export type SkillEffect = {
    effects: Effect[];
    conditions: string[][];
    preconditions?: string[][];
};

export type Effect = {
    name: string;
    value: number;
};
