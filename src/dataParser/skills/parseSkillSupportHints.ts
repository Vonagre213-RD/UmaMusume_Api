import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillSupportHint } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportsIdIndexes } from "../dataIndexing/dataIndexing.js";

export function parseSkillSupportHints(skill: Skill): void {
    if (!skill.obtentionData.supportHints) return;

    for (const support of skill.obtentionData.supportHints) {
        const supportId = supportsIdIndexes.get(support);

        if (!supportId) continue;

        const row: TSkillSupportHint = {
            id: `skill_support_hint-${skillTables.skillSupportHints.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            supportId
        };

        insertToTable(skillTables.skillSupportHints, row.id, row);
    }
}
