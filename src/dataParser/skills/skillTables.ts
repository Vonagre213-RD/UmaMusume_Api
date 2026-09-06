import type { TTable } from "../character/mainPage/tables.js";
import type {
	TSkill,
	TSkillName,
	TSkillCharacter,
	TSkillCharacterEvent,
	TSkillSupportHint,
	TSkillSupportEvent,
	TSkillScenario,
	TSkillOtherVersion,
	TSkillEvolution,
	TSkillTriggerGroup,
	TSkillTriggerGroupCondition,
	TSkillTriggerGroupPrecondition,
	TSkillTriggerGroupEffect,
} from "../../types/dataParser/skills/skills.js";

export type SkillTableType = {
	skills: TTable<TSkill>;
	skillNames: TTable<TSkillName>;
	skillCharacters: TTable<TSkillCharacter>;
	skillCharacterEvents: TTable<TSkillCharacterEvent>;
	skillSupportHints: TTable<TSkillSupportHint>;
	skillSupportEvents: TTable<TSkillSupportEvent>;
	skillScenarios: TTable<TSkillScenario>;
	skillOtherVersions: TTable<TSkillOtherVersion>;
	skillEvolutions: TTable<TSkillEvolution>;
	skillTriggerGroups: TTable<TSkillTriggerGroup>;
	skillTriggerGroupConditions: TTable<TSkillTriggerGroupCondition>;
	skillTriggerGroupPreconditions: TTable<TSkillTriggerGroupPrecondition>;
	skillTriggerGroupEffects: TTable<TSkillTriggerGroupEffect>;
};

export const skillTables: SkillTableType = {
	skills: { rows: [], index: new Map(), sqlTableName: "skills" },
	skillNames: { rows: [], index: new Map(), sqlTableName: "skill_names" },
	skillCharacters: { rows: [], index: new Map(), sqlTableName: "skill_characters" },
	skillCharacterEvents: { rows: [], index: new Map(), sqlTableName: "skill_character_events" },
	skillSupportHints: { rows: [], index: new Map(), sqlTableName: "skill_support_hints" },
	skillSupportEvents: { rows: [], index: new Map(), sqlTableName: "skill_support_events" },
	skillScenarios: { rows: [], index: new Map(), sqlTableName: "skill_scenarios" },
	skillOtherVersions: { rows: [], index: new Map(), sqlTableName: "skill_other_versions" },
	skillEvolutions: { rows: [], index: new Map(), sqlTableName: "skill_evolutions" },
	skillTriggerGroups: { rows: [], index: new Map(), sqlTableName: "skill_trigger_groups" },
	skillTriggerGroupConditions: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_conditions" },
	skillTriggerGroupPreconditions: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_preconditions" },
	skillTriggerGroupEffects: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_effects" },
};
