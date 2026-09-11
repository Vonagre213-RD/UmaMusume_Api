import type {
	TSkill,
	TSkillCharacter,
	TSkillCharacterEvent,
	TSkillEvolution,
	TSkillName,
	TSkillOtherVersion,
	TSkillScenario,
	TSkillSpecialScaling,
	TSkillSpecialScalingTableRow,
	TSkillSupportEvent,
	TSkillSupportHint,
	TSkillTriggerGroup,
	TSkillTriggerGroupCondition,
	TSkillTriggerGroupEffect,
	TSkillTriggerGroupPrecondition
} from "../../types/dataParser/skills/skills.js";
import type { TTable, TTablesContainer } from "../character/mainPage/tables.js";

export type SkillTableType = TTablesContainer & {
	tables: {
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
		skillSpecialScalings: TTable<TSkillSpecialScaling>;
		skillSpecialScalingTableRows: TTable<TSkillSpecialScalingTableRow>;
	};
};

export const skillTables: SkillTableType = {
	sectionName: "skills",
	tables: {
		skills: { rows: [], index: new Map(), sqlTableName: "skills", order: 1 },
		skillNames: { rows: [], index: new Map(), sqlTableName: "skill_names", order: 0 },
		skillCharacters: { rows: [], index: new Map(), sqlTableName: "skill_characters", order: 2 },
		skillCharacterEvents: { rows: [], index: new Map(), sqlTableName: "skill_character_events", order: 2 },
		skillSupportHints: { rows: [], index: new Map(), sqlTableName: "skill_support_hints", order: 2 },
		skillSupportEvents: { rows: [], index: new Map(), sqlTableName: "skill_support_events", order: 2 },
		skillScenarios: { rows: [], index: new Map(), sqlTableName: "skill_scenarios", order: 2 },
		skillOtherVersions: { rows: [], index: new Map(), sqlTableName: "skill_other_versions", order: 2 },
		skillEvolutions: { rows: [], index: new Map(), sqlTableName: "skill_evolutions", order: 2 },
		skillTriggerGroups: { rows: [], index: new Map(), sqlTableName: "skill_trigger_groups", order: 2 },
		skillTriggerGroupConditions: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_conditions", order: 3 },
		skillTriggerGroupPreconditions: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_preconditions", order: 3 },
		skillTriggerGroupEffects: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_effects", order: 3 },
		skillSpecialScalings: { rows: [], index: new Map(), sqlTableName: "skill_special_scalings", order: 3 },
		skillSpecialScalingTableRows: { rows: [], index: new Map(), sqlTableName: "skill_special_scaling_table_rows", order: 4 }
	}
};
