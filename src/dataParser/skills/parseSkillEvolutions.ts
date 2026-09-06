import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillEvolution } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillsIdIndexes } from "../dataIndexing/dataIndexing.js";

export function parseSkillEvolutions(skill: Skill): void {
    if (!skill.variants.possibleEvolutions) return;

    for (const evolution of skill.variants.possibleEvolutions) {
        const skillId = skillsIdIndexes.get(evolution.evolutionName);

        if (!skillId) continue;

        const row: TSkillEvolution = {
            id: `skill_evolution-${skillTables.skillEvolutions.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            source: evolution.source,
            evolutionName: skillId
        };

        insertToTable(skillTables.skillEvolutions, row.id, row);
    }
}
