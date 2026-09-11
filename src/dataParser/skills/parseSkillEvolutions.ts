import type { TSkillEvolution } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { enToJpSkillName, skillsIdIndexes } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillEvolutions(skill: Skill): void {
	if (!skill.variants.possibleEvolutions) return;

	for (const evolution of skill.variants.possibleEvolutions) {
		const jpName = enToJpSkillName.get(evolution.evolutionName) ?? evolution.evolutionName;
		const skillId = skillsIdIndexes.get(jpName);

		if (!skillId) continue;

		const row: TSkillEvolution = {
			id: `skill_evolution-${skillTables.tables.skillEvolutions.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			source: evolution.source,
			evolutionName: skillId
		};

		insertToTable(skillTables.tables.skillEvolutions, row.id, row);
	}
}
