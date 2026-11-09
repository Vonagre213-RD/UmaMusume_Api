import type { TSkillSupportEvent } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { supportsIdIndexes } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillSupportEvents(skill: Skill): void {
	if (!skill.obtentionData.supportEvents) return;

	/* for (const support of skill.obtentionData.supportEvents) {
		const supportId = supportsIdIndexes.get(support);

		if (!supportId) continue;

		const row: TSkillSupportEvent = {
			id: `skill_support_event-${skillTables.tables.skillSupportEvents.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			supportId
		};

		insertToTable(skillTables.tables.skillSupportEvents, row.id, row);
	} */
}
