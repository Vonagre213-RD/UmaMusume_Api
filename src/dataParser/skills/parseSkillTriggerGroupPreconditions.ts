import type { TSkillTriggerGroupPrecondition } from "../../types/dataParser/skills/skills.js";
import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillTriggerGroupPreconditions(triggerGroup: TriggerGroup): void {
	if (!triggerGroup.preconditions) return;
	const preconditions: string[][] = triggerGroup.preconditions;

	for (let groupIdx = 0; groupIdx < preconditions.length; groupIdx++) {
		for (const precondition of preconditions[groupIdx]!) {
			const row: TSkillTriggerGroupPrecondition = {
				id: `skill_trigger_group_precondition-${skillTables.tables.skillTriggerGroupPreconditions.rows.length}`,
				triggerGroupId: `skill_trigger_group-${skillTables.tables.skillTriggerGroups.rows.length}`,
				preconditionGroup: groupIdx,
				precondition
			};

			insertToTable(skillTables.tables.skillTriggerGroupPreconditions, row.id, row);
		}
	}
}
