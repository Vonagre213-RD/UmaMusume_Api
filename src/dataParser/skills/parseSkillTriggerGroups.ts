import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillTriggerGroup } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSkillTriggerGroupConditions } from "./parseSkillTriggerGroupConditions.js";
import { parseSkillTriggerGroupPreconditions } from "./parseSkillTriggerGroupPreconditions.js";
import { parseSkillTriggerGroupEffects } from "./parseSkillTriggerGroupEffects.js";

export function parseSkillTriggerGroups(skill: Skill): void {
    for (const triggerGroup of skill.triggersGroup) {
        const row: TSkillTriggerGroup = {
            id: `skill_trigger_group-${skillTables.skillTriggerGroups.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            baseDuration: triggerGroup.baseDuration,
            baseCooldown: triggerGroup.baseCooldown
        };

        parseSkillTriggerGroupConditions(triggerGroup);
        parseSkillTriggerGroupPreconditions(triggerGroup);
        parseSkillTriggerGroupEffects(triggerGroup);

        insertToTable(skillTables.skillTriggerGroups, row.id, row);
    }
}
