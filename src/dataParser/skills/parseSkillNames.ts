import type { TSkillNames } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillNames(skill: Skill): void {
	const row: TSkillNames = {
		id: `skill_name-${skillTables.tables.skillNames.rows.length}`,
		skillId: `skill-${skillTables.tables.skills.rows.length}`,
		jpName: skill.names.jpName,
		enName: skill.names.enName,
		koName: skill.names.koName,
		twName: skill.names.twName,
		jpDescription: skill.description.jpDescription,
		enDescription: skill.description.enDescription,
		koDescription: skill.description.koDescription,
		twDescription: skill.description.twDescription
	};

	insertToTable(skillTables.tables.skillNames, row.id, row);
}
