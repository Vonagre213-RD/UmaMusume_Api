import type { TSkillObtention } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkillObtention(skill: Skill): void {
	const row: TSkillObtention = {
		id: `skill_obtention-${skillTables.tables.skillObtentions.rows.length}`,
		skillId: `skill-${skillTables.tables.skills.rows.length}`,
		characters: skill.obtentionData.characters ? JSON.stringify(skill.obtentionData.characters) : null,
		charactersEvent: skill.obtentionData.charactersEvent ? JSON.stringify(skill.obtentionData.charactersEvent) : null,
		supportHints: skill.obtentionData.supportHints ? JSON.stringify(skill.obtentionData.supportHints) : null,
		supportEvents: skill.obtentionData.supportEvents ? JSON.stringify(skill.obtentionData.supportEvents) : null,
		supportEventIds: skill.obtentionData.supportEventIds ? JSON.stringify(skill.obtentionData.supportEventIds) : null
	};

	insertToTable(skillTables.tables.skillObtentions, row.id, row);
}

