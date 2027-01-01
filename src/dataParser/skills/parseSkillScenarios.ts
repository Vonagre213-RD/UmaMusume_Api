import type { TSkillScenario } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillScenarios(skill: Skill): void {
	if (!skill.scenarios) return;

	for (const scenario of skill.scenarios) {
		const row: TSkillScenario = {
			id: `skill_scenario-${skillTables.tables.skillScenarios.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			scenarioName: scenario
		};

		insertToTable(skillTables.tables.skillScenarios, row.id, row);
	}
}
