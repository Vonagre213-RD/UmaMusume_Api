import type { TSkillTriggerGroup } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSkillTriggerGroupConditions } from "./parseSkillTriggerGroupConditions.js";
import { parseSkillTriggerGroupEffects } from "./parseSkillTriggerGroupEffects.js";
import { parseSkillTriggerGroupPreconditions } from "./parseSkillTriggerGroupPreconditions.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillTriggerGroups(skill: Skill): void {
	for (const triggerGroup of skill.triggersGroup) {
		const row: TSkillTriggerGroup = {
			id: `skill_trigger_group-${skillTables.tables.skillTriggerGroups.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			baseDuration: triggerGroup.baseDuration,
			baseCooldown: triggerGroup.baseCooldown
		};

		parseSkillTriggerGroupConditions(triggerGroup);
		parseSkillTriggerGroupPreconditions(triggerGroup);
		parseSkillTriggerGroupEffects(triggerGroup);

		insertToTable(skillTables.tables.skillTriggerGroups, row.id, row);
	}
}
