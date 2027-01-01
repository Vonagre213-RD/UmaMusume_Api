import type { ApiBasicImage } from "./basicImage.js";
import type { ApiSupportEventSkill, ApiSupportHintSkill } from "./support.js";

export type ApiSkill = {
	id: string;
	skillId: number;
	tid: string | null;
	baseCost: number;
	activation: number;
	rarity: number;
	iconImage: ApiBasicImage | null;
	names: ApiSkillNames | null;
	obtentions: ApiSkillObtention | null;
	variants: ApiSkillVariants | null;
	scenarios: ApiSkillScenario[];
	triggerGroups: ApiSkillTriggerGroup[];
	supportHintSkills: ApiSupportHintSkill[];
	supportEventSkills: ApiSupportEventSkill[];
};

export type ApiSkillNames = {
	id: string;
	jpName: string | null;
	enName: string | null;
	koName: string | null;
	twName: string | null;
	jpDescription: string | null;
	enDescription: string | null;
	koDescription: string | null;
	twDescription: string | null;
	skill: ApiSkill;
};

export type ApiSkillObtention = {
	id: string;
	characters: { en: number[] | null; jp: number[] | null; ko: number[] | null; tw: number[] | null } | null;
	charactersEvent: { en: number[] | null; jp: number[] | null; ko: number[] | null; tw: number[] | null } | null;
	supportHints: { en: number[] | null; jp: number[] | null; ko: number[] | null; tw: number[] | null } | null;
	supportEvents: { en: number[] | null; jp: number[] | null; ko: number[] | null; tw: number[] | null } | null;
	supportEventIds: number[][] | null;
	skill: ApiSkill;
};

export type ApiSkillVariants = {
	id: string;
	evolvedFrom: string[] | null;
	otherVersions: string[] | null;
	skill: ApiSkill;
	skillPossibleEvolutions: ApiSkillPossibleEvolution[];
};

export type ApiSkillPossibleEvolution = {
	id: string;
	source: string;
	evolutionName: string;
	variants: ApiSkillVariants;
};

export type ApiSkillScenario = {
	id: string;
	scenarioName: string;
	skill: ApiSkill;
};

export type ApiSkillTriggerGroup = {
	id: string;
	baseDuration: number | "Infinite";
	baseCooldown: number | null;
	skill: ApiSkill;
	conditions: ApiSkillTriggerGroupCondition[];
	preconditions: ApiSkillTriggerGroupPrecondition[];
	effects: ApiSkillTriggerGroupEffect[];
};

export type ApiSkillTriggerGroupCondition = {
	id: string;
	conditionGroup: number;
	condition: string;
	triggerGroup: ApiSkillTriggerGroup;
};

export type ApiSkillTriggerGroupPrecondition = {
	id: string;
	preconditionGroup: number;
	precondition: string;
	triggerGroup: ApiSkillTriggerGroup;
};

export type ApiSkillTriggerGroupEffect = {
	id: string;
	effectName: string;
	amount: number;
	target: string | null;
	targetDetails: string | null;
	specialScaling: ApiSkillSpecialScaling | null;
	triggerGroup: ApiSkillTriggerGroup;
};

export type ApiSkillSpecialScaling = {
	id: string;
	baseValue: number;
	description: string;
	effect: ApiSkillTriggerGroupEffect;
	tableRows: ApiSkillSpecialScalingTableRow[];
};

export type ApiSkillSpecialScalingTableRow = {
	id: string;
	multiplier: number;
	stat: string;
	total: number;
	specialScaling: ApiSkillSpecialScaling;
};
