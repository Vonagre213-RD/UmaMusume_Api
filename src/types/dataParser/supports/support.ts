// one to one (TSupportName, TSupportReleaseDate, TSupportEffectLevel)
export type TSupport = {
    id: string;
    portraitImageId: string;
    rarity: string;
    type: string;
};

// one to one (TSupport)
export type TSupportName = {
    id: string;
    supportId: string;
    en: string;
    jp: string;
};

// one to one (TSupport)
export type TSupportReleaseDate = {
    id: string;
    supportId: string;
    en: string;
    jp: string;
};

// one to one (TSupport)
export type TSupportSkills = {
    id: string;
    supportId: string;
};

// many to one (TSupportSkills), many to one(TSkills)
export type TSupportHintSkill = {
    id: string;
    skillId: string;
    supportId: string;
};

// many to one (TSupportSkills), many to one(TSkills)
export type TSupportEventSkill = {
    id: string;
    skillId: string;
    supportId: string;
};

// many to one (TSupport)
export type TSupportEffectLevel = {
    id: string;
    supportId: string;
    level: number;
};

// many to one (TSupportEffectLevel)
export type TSupportEffect = {
    id: string;
    effectLevelId: string;
    unlockedAt: number;
    name: string;
    value: number;
};

// many to one (TSupport)
export type TSupportStatGainBlock = {
    id: string;
    supportId: string;
    unlocksAt: number;
};

// many to one (TSupportStatGainBlock)
export type TSupportStatGain = {
    id: string;
    statGainBlockId: string;
    name: string;
    values: string;
};

// many to one (TSupport)
export type TSupportEventSection = {
    id: string;
    supportId: string;
    name: string;
};

// many to one (TSupportEventSection)
export type TSupportChainEventLevel = {
    id: string;
    eventSectionId: string;
    level: number;
};

// many to one (TSupportChainEventLevel)
export type TSupportChainEvent = {
    id: string;
    chainEventLevelId: string;
    name: string;
    level: number | "random";
    conditions: string;
    showsAt: string;
    scenarioLink: string | null;
};

// many to one (TSupportChainEvent)
export type TSupportEventChoice = {
    id: string;
    chainEventId: string;
    position: string;
};

// many to one (TSupportEventChoice)
export type TSupportEventOutcome = {
    id: string;
    eventChoiceId: string;
    note: string;
};

// many to one (TSupportEventOutcome)
export type TSupportEventOutcomeBonus = {
    id: string;
    outcomeId: string;
    name: string;
    values: string;
};
