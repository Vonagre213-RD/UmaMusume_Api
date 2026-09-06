import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillOtherVersion } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillsIdIndexes } from "../dataIndexing/dataIndexing.js";

export function parseSkillOtherVersions(skill: Skill): void {
    if (!skill.variants.otherVersions) return;

    for (const otherVersion of skill.variants.otherVersions) {
        const otherVersionSkillId = skillsIdIndexes.get(otherVersion);

        if (!otherVersionSkillId) continue;

        const row: TSkillOtherVersion = {
            id: `skill_other_version-${skillTables.skillOtherVersions.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            otherVersionSkillId
        };

        insertToTable(skillTables.skillOtherVersions, row.id, row);
    }
}
