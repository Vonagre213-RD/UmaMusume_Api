import type { TSupportEventSkill, TSupportHintSkill } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { skillsIdIndexes } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";

export function parseSupportSkills(support: Support): void {
	for (const rawSkillId of support.skills.hintSkillIds) {
		const skillId = skillsIdIndexes.get(String(rawSkillId));

		if (!skillId) {
			continue;
		}

		const parsedSupportHintSkill: TSupportHintSkill = {
			id: `support_hint_skill-${supportTables.tables.supportHintSkills.rows.length}`,
			skillId,
			supportId: `support-${supportTables.tables.supports.rows.length}`
		};

		insertToTable(supportTables.tables.supportHintSkills, parsedSupportHintSkill.id, parsedSupportHintSkill);
	}

	const eventSkillIds = support.skills.eventSkillIdsEn
		? Array.from(new Set([...support.skills.eventSkillIds, ...support.skills.eventSkillIdsEn]))
		: support.skills.eventSkillIds;

	for (const rawSkillId of eventSkillIds) {
		const skillId = skillsIdIndexes.get(String(rawSkillId));

		if (!skillId) {
			continue;
		}

		const parsedSupportEventsSkill: TSupportEventSkill = {
			id: `support_event_skill-${supportTables.tables.supportEventSkills.rows.length}`,
			skillId,
			supportId: `support-${supportTables.tables.supports.rows.length}`
		};

		insertToTable(supportTables.tables.supportEventSkills, parsedSupportEventsSkill.id, parsedSupportEventsSkill);
	}
}
