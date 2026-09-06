import type { TriggerGroup } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillTriggerGroupEffect } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseSkillTriggerGroupEffects(triggerGroup: TriggerGroup): void {
    for (const effect of triggerGroup.effects) {
        const row: TSkillTriggerGroupEffect = {
            id: `skill_trigger_group_effect-${skillTables.skillTriggerGroupEffects.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            triggerGroupId: `skill_trigger_group-${skillTables.skillTriggerGroups.rows.length}`,
            effectName: effect.name,
            amount: effect.amount,
            target: effect.target
        };

        insertToTable(skillTables.skillTriggerGroupEffects, row.id, row);
    }
}
