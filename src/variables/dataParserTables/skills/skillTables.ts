import type {
	TSkill,
	TSkillNames,
	TSkillObtention,
	TSkillPossibleEvolution,
	TSkillScenario,
	TSkillSpecialScaling,
	TSkillSpecialScalingTableRow,
	TSkillTriggerGroup,
	TSkillTriggerGroupCondition,
	TSkillTriggerGroupEffect,
	TSkillTriggerGroupPrecondition,
	TSkillVariants
} from "../../../types/dataParser/skills/skills.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type SkillTableType = TTablesContainer & {
	tables: {
		skills: TTable<TSkill>;
		skillNames: TTable<TSkillNames>;
		skillObtentions: TTable<TSkillObtention>;
		skillVariants: TTable<TSkillVariants>;
		skillPossibleEvolutions: TTable<TSkillPossibleEvolution>;
		skillScenarios: TTable<TSkillScenario>;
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
		skills: { rows: [], index: new Map(), sqlTableName: "skills", order: 0 },
		skillNames: { rows: [], index: new Map(), sqlTableName: "skill_names", order: 1 },
		skillObtentions: { rows: [], index: new Map(), sqlTableName: "skill_obtentions", order: 1 },
		skillVariants: { rows: [], index: new Map(), sqlTableName: "skill_variants", order: 1 },
		skillPossibleEvolutions: { rows: [], index: new Map(), sqlTableName: "skill_possible_evolutions", order: 2 },
		skillScenarios: { rows: [], index: new Map(), sqlTableName: "skill_scenarios", order: 2 },
		skillTriggerGroups: { rows: [], index: new Map(), sqlTableName: "skill_trigger_groups", order: 2 },
		skillTriggerGroupConditions: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_conditions", order: 3 },
		skillTriggerGroupPreconditions: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_preconditions", order: 3 },
		skillTriggerGroupEffects: { rows: [], index: new Map(), sqlTableName: "skill_trigger_group_effects", order: 3 },
		skillSpecialScalings: { rows: [], index: new Map(), sqlTableName: "skill_special_scalings", order: 4 },
		skillSpecialScalingTableRows: { rows: [], index: new Map(), sqlTableName: "skill_special_scaling_table_rows", order: 5 }
	}
};

