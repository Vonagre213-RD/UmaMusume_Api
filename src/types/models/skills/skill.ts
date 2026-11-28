import type { BasicImageType } from "../party_dash/shared_types.js";

export type TriggerGroup = {
    conditions: string[][] | null;
    preconditions: string[][] | null;
    baseDuration: number | "Infinite";
    baseCooldown: number | null;
    effects: {
        name: string;
        amount: number;
        target: string | null;
        targetDetails: string | null
        specialScaling: SpecialScaling | null;
    }[];
};

export type PossibleEvolution = {
    source: string;
    evolutionName: string;
};

export type SpecialScaling = {
    baseValue: number;
    descripttion: string;
    scalingValues: SpecialScalingTableRow[];
};

export type RawSpecialScalingTableRow = {
    multiplier: string;
    stat: string;
    total: string;
};

export type SpecialScalingTableRow = {
    multiplier: number;
    stat: string;
    total: number;
};

export type SkillRegionIds = {
    en: number[] | null;
    jp: number[] | null;
    ko: number[] | null;
    tw: number[] | null;
};

export type Skill = {
    skillId: number;
    tid: string;
    icon: BasicImageType | null;
    names: {
        jpName: string | null;
        enName: string | null;
        koName: string | null;
        twName: string | null;
    };
    description: {
        jpDescription: string | null;
        enDescription: string | null;
        koDescription: string | null;
        twDescription: string | null;
    };
    obtentionData: {
        characters: SkillRegionIds | null;
        charactersEvent: SkillRegionIds | null;
        supportHints: SkillRegionIds | null;
        supportEvents: SkillRegionIds | null;
        supportEventIds: number[][] | null;
    };
    variants: {
        possibleEvolutions: PossibleEvolution[] | null;
        evolvedFrom: string[] | null;
        otherVersions: string[] | null;
    };
    triggersGroup: TriggerGroup[];
    scenarios: string[] | null;
    baseCost: number;
    activation: number;
    rarity: number;
};
