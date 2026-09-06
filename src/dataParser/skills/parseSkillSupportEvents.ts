import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillSupportEvent } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportsIdIndexes } from "../dataIndexing/dataIndexing.js";

export function parseSkillSupportEvents(skill: Skill): void {
    if (!skill.obtentionData.supportEvents) return;

    for (const support of skill.obtentionData.supportEvents) {
        const supportId = supportsIdIndexes.get(support);

        if (!supportId) continue;

        const row: TSkillSupportEvent = {
            id: `skill_support_event-${skillTables.skillSupportEvents.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            supportId
        };

        insertToTable(skillTables.skillSupportEvents, row.id, row);
    }
}
