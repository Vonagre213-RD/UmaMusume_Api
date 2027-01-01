import type { TSkillTriggerGroupCondition } from "../../types/dataParser/skills/skills.js";
import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillTriggerGroupConditions(triggerGroup: TriggerGroup): void {
	if (!triggerGroup.conditions) return;
	const conditions: string[][] = triggerGroup.conditions;

	for (let groupIdx = 0; groupIdx < conditions.length; groupIdx++) {
		for (const condition of conditions[groupIdx]!) {
			const row: TSkillTriggerGroupCondition = {
				id: `skill_trigger_group_condition-${skillTables.tables.skillTriggerGroupConditions.rows.length}`,
				triggerGroupId: `skill_trigger_group-${skillTables.tables.skillTriggerGroups.rows.length}`,
				conditionGroup: groupIdx,
				condition
			};

			insertToTable(skillTables.tables.skillTriggerGroupConditions, row.id, row);
		}
	}
}
