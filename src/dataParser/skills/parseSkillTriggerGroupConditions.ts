import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillTriggerGroupCondition } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseSkillTriggerGroupConditions(triggerGroup: TriggerGroup): void {
    for (const condition of triggerGroup.conditions) {
        const row: TSkillTriggerGroupCondition = {
            id: `skill_trigger_group_condition-${skillTables.skillTriggerGroupConditions.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            triggerGroupId: `skill_trigger_group-${skillTables.skillTriggerGroups.rows.length}`,
            condition: JSON.stringify(condition)
        };

        insertToTable(skillTables.skillTriggerGroupConditions, row.id, row);
    }
}
