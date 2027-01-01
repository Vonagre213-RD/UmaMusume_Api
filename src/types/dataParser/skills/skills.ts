// one to one (TSkillNames, TSkillObtention, TSkillVariants)
export type TSkill = {
	id: string;
	skillId: number;
	tid: string | null;
	iconImageId: string | null;
	baseCost: number;
	activation: number;
	rarity: number;
};

// one to one (TSkill)
export type TSkillNames = {
	id: string;
	skillId: string;
	jpName: string | null;
	enName: string | null;
	koName: string | null;
	twName: string | null;
	jpDescription: string | null;
	enDescription: string | null;
	koDescription: string | null;
	twDescription: string | null;
};

// one to one (TSkill)
export type TSkillObtention = {
	id: string;
	skillId: string;
	// each of these holds JSON arrays of regional IDs
	characters: string | null;
	charactersEvent: string | null;
	supportHints: string | null;
	supportEvents: string | null;
	supportEventIds: string | null;
};

// one to one (TSkill)
export type TSkillVariants = {
	id: string;
	skillId: string;
	evolvedFrom: string | null; // JSON stringified string[]
	otherVersions: string | null; // JSON stringified string[]
};

// many to one (TSkillVariants)
export type TSkillPossibleEvolution = {
	id: string;
	variantsId: string;
	source: string;
	evolutionName: string;
};

// many to one (TSkill)
export type TSkillScenario = {
	id: string;
	skillId: string;
	scenarioName: string;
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
	triggerGroupId: string;
	conditionGroup: number; // which sub-array within conditions[][]
	condition: string;
};

// many to one (TSkillTriggerGroup)
export type TSkillTriggerGroupPrecondition = {
	id: string;
	triggerGroupId: string;
	preconditionGroup: number; // which sub-array within preconditions[][]
	precondition: string;
};

// many to one (TSkillTriggerGroup)
export type TSkillTriggerGroupEffect = {
	id: string;
	triggerGroupId: string;
	effectName: string;
	amount: number;
	target: string | null;
	targetDetails: string | null;
	specialScalingId: string | null;
};

// one to one (TSkillTriggerGroupEffect)
export type TSkillSpecialScaling = {
	id: string;
	effectId: string;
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
