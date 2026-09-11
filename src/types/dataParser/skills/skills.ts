// one to one (TSkillName)
export type TSkill = {
	id: string;
	skillNamingInformationId: string;
	iconImageId: string;
	baseCost: number;
	activation: string;
	rarity: string;
};

// one to one (TSkill)
export type TSkillName = {
	id: string;
	en: string | null;
	jp: string | null;
	enDescription: string;
	jpDescription: string;
};

// many to one (TSkill)
export type TSkillCharacter = {
	id: string;
	skillId: string;
	characterId: string;
};

// many to one (TSkill)
export type TSkillCharacterEvent = {
	id: string;
	skillId: string;
	characterId: string;
};

// many to one (TSkill)
export type TSkillSupportHint = {
	id: string;
	skillId: string;
	supportId: string;
};

// many to one (TSkill)
export type TSkillSupportEvent = {
	id: string;
	skillId: string;
	supportId: string;
};

// many to one (TSkill)
export type TSkillScenario = {
	id: string;
	skillId: string;
	scenarioId: string;
};

// many to one (TSkill)
export type TSkillOtherVersion = {
	id: string;
	skillId: string;
	otherVersionSkillId: string;
};

// one to one (TSkill)
export type TSkillEvolution = {
	id: string;
	skillId: string;
	source: string;
	evolutionName: string;
};

// many to one (TSkill)
export type TSkillTriggerGroup = {
	id: string;
	skillId: string;
	baseDuration: number | "Infinite";
	baseCooldown: number | null;
};

// many to one (TSkillTriggerGroup)
export type TSkillTriggerGroupCondition = {
	id: string;
	skillId: string;
	triggerGroupId: string;
	condition: string;
};

// many to one (TSkillTriggerGroup)
export type TSkillTriggerGroupPrecondition = {
	id: string;
	skillId: string;
	triggerGroupId: string;
	precondition: string;
};

// many to one (TSkillTriggerGroup)
export type TSkillTriggerGroupEffect = {
	id: string;
	skillId: string;
	triggerGroupId: string;
	effectName: string;
	amount: number;
	target: string | null;
	specialScalingId: string | null;
};

// one to one (TSkillTriggerGroupEffect)
export type TSkillSpecialScaling = {
	id: string;
	baseValue: number;
	description: string;
};

// many to one (TSkillSpecialScaling)
export type TSkillSpecialScalingTableRow = {
	id: string;
	specialScalingId: string;
	multiplier: number;
	stat: string;
	total: number;
};
