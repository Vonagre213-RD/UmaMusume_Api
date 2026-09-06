import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillTriggerGroupPrecondition } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseSkillTriggerGroupPreconditions(triggerGroup: TriggerGroup): void {
    if (!triggerGroup.preconditions) return;

    for (const precondition of triggerGroup.preconditions) {
        const row: TSkillTriggerGroupPrecondition = {
            id: `skill_trigger_group_precondition-${skillTables.skillTriggerGroupPreconditions.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            triggerGroupId: `skill_trigger_group-${skillTables.skillTriggerGroups.rows.length}`,
            precondition: JSON.stringify(precondition)
        };

        insertToTable(skillTables.skillTriggerGroupPreconditions, row.id, row);
    }
}
