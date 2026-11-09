import type { TSkillCharacterEvent } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { traineeIdReference } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillCharacterEvents(skill: Skill): void {
	if (!skill.obtentionData.charactersEvent) return;

	/* for (const character of skill.obtentionData.charactersEvent) {
		const characterId = traineeIdReference.get(character);

		if (!characterId) continue;

		const row: TSkillCharacterEvent = {
			id: `skill_character_event-${skillTables.tables.skillCharacterEvents.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			characterId
		};

		insertToTable(skillTables.tables.skillCharacterEvents, row.id, row);
	} */
}
