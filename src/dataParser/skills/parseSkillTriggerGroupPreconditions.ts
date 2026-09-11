import type { TSkillTriggerGroupPrecondition } from "../../types/dataParser/skills/skills.js";
import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillTriggerGroupPreconditions(triggerGroup: TriggerGroup): void {
	if (!triggerGroup.preconditions) return;

	for (const precondition of triggerGroup.preconditions) {
		const row: TSkillTriggerGroupPrecondition = {
			id: `skill_trigger_group_precondition-${skillTables.tables.skillTriggerGroupPreconditions.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			triggerGroupId: `skill_trigger_group-${skillTables.tables.skillTriggerGroups.rows.length}`,
			precondition: JSON.stringify(precondition)
		};

		insertToTable(skillTables.tables.skillTriggerGroupPreconditions, row.id, row);
	}
}
