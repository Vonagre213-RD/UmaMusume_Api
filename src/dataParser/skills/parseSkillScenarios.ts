import type { TSkillScenario } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { scenarioIdIndexes } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillScenarios(skill: Skill): void {
	if (!skill.scenarios) return;

	for (const scenario of skill.scenarios) {
		const scenarioId = scenarioIdIndexes.get(scenario);

		if (!scenarioId) continue;

		const row: TSkillScenario = {
			id: `skill_scenario-${skillTables.tables.skillScenarios.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			scenarioId
		};

		insertToTable(skillTables.tables.skillScenarios, row.id, row);
	}
}
