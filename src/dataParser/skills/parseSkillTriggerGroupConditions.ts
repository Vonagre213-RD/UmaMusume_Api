import type { TSkillTriggerGroupCondition } from "../../types/dataParser/skills/skills.js";
import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillTriggerGroupConditions(triggerGroup: TriggerGroup): void {
	/* for (const condition of triggerGroup.conditions) {
		const row: TSkillTriggerGroupCondition = {
			id: `skill_trigger_group_condition-${skillTables.tables.skillTriggerGroupConditions.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			triggerGroupId: `skill_trigger_group-${skillTables.tables.skillTriggerGroups.rows.length}`,
			condition: JSON.stringify(condition)
		};

		insertToTable(skillTables.tables.skillTriggerGroupConditions, row.id, row);
	} */
}
