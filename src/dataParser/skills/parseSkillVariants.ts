import type { TSkillPossibleEvolution, TSkillVariants } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillVariants(skill: Skill): void {
	const row: TSkillVariants = {
		id: `skill_variants-${skillTables.tables.skillVariants.rows.length}`,
		skillId: `skill-${skillTables.tables.skills.rows.length}`,
		evolvedFrom: skill.variants.evolvedFrom ? JSON.stringify(skill.variants.evolvedFrom) : null,
		otherVersions: skill.variants.otherVersions ? JSON.stringify(skill.variants.otherVersions) : null
	};

	if (skill.variants.possibleEvolutions) {
		for (const evolution of skill.variants.possibleEvolutions) {
			const evolutionRow: TSkillPossibleEvolution = {
				id: `skill_possible_evolution-${skillTables.tables.skillPossibleEvolutions.rows.length}`,
				variantsId: row.id,
				source: evolution.source,
				evolutionName: evolution.evolutionName
			};

			insertToTable(skillTables.tables.skillPossibleEvolutions, evolutionRow.id, evolutionRow);
		}
	}

	insertToTable(skillTables.tables.skillVariants, row.id, row);
}

