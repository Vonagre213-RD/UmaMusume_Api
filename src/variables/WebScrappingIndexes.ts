import type { PossibleEvolution, SpecialScaling, TriggerGroup } from "../types/models/skills/skill.js";
import type { RawScenario } from "../types/tempData/rawScenario.js";
import type { RawSkill } from "../types/tempData/rawSkill.js";
import type { RawSupportEffect } from "../types/tempData/rawSupportEffect.js";

export type AvailabilityCheckerType = {
    en: Map<number, number>;
    jp: Map<number, number>;
    ko: Map<number, number>;
    tw: Map<number, number>;
};



export type WebScrappingIndexes = {
    characterCardRegionsAvalability: AvailabilityCheckerType;
    supportCardRegionsAvalability: AvailabilityCheckerType;
    skillRegionIndex: {
        en: Map<number, number>;
        jp: Map<number, number>;
        ko: Map<number, number>;
        tw: Map<number, number>;
    };
    cardsSkillsAwakening: {
        en: Record<number, string[]>;
        jp: Record<number, string[]>;
        ko: Record<number, string[]>;
        tw: Record<number, string[]>;
    };
    skillsIndex: Map<number, RawSkill>;
    skillTypeDictionary: Map<number, string>;
    skillsEffectsIndex: Map<number, TriggerGroup["effects"]>;
    skillsEvolutionsIndex: Map<number, PossibleEvolution[]>
    skillsSpecialScalingIndex:Map<number, SpecialScaling>
    scenariosIndex: Map<number, RawScenario>
    supportEffectsIndex: Map<number, RawSupportEffect>;
};

export const webScrappingIndexes: WebScrappingIndexes = {
    characterCardRegionsAvalability: {
        en: new Map(),
        jp: new Map(),
        ko: new Map(),
        tw: new Map()
    },
    supportCardRegionsAvalability: {
        en: new Map(),
        jp: new Map(),
        ko: new Map(),
        tw: new Map()
    },
    skillRegionIndex: {
        en: new Map(),
        jp: new Map(),
        ko: new Map(),
        tw: new Map()
    },
    cardsSkillsAwakening: {
        en: {},
        jp: {},
        ko: {},
        tw: {}
    },
    skillTypeDictionary: new Map(),
    skillsIndex: new Map(),
    skillsEffectsIndex: new Map(),
    skillsEvolutionsIndex: new Map(),
    skillsSpecialScalingIndex: new Map(),
    scenariosIndex: new Map(),
    supportEffectsIndex: new Map()
};
