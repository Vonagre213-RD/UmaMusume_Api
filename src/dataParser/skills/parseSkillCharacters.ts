import type { TSkillCharacter } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { traineeIdReference } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillCharacters(skill: Skill): void {
	if (!skill.obtentionData.characters) return;

	/* for (const character of skill.obtentionData.characters) {
		const characterId = traineeIdReference.get(character);

		if (!characterId) continue;

		const row: TSkillCharacter = {
			id: `skill_character-${skillTables.tables.skillCharacters.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			characterId
		};

		insertToTable(skillTables.tables.skillCharacters, row.id, row);
	} */
}
