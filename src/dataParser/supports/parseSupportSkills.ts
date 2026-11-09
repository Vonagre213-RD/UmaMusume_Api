// import type { TSupportEventSkill, TSupportHintSkill } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
// import { enToJpSkillName, skillsIdIndexes } from "../dataIndexing/dataIndexing.js";
// import { insertToTable } from "../helpers/insertToTable.js";
// import { supportTables } from "./supportTables.js";

export function parseSupportSkills(_support: Support): void {
	/*
	if (support.skills.hint) {
		for (const skill of support.skills.hint) {
			const jpName = enToJpSkillName.get(skill) ?? skill;
			const skillId = skillsIdIndexes.get(jpName);

			if (!skillId) {
				continue;
			}

			const parsedSupportHintSkill: TSupportHintSkill = {
				id: `support_hint_skill-${supportTables.tables.supportHintSkills.rows.length}`,
				skillId: skillId,
				supportId: `support-${supportTables.tables.supports.rows.length}`
			};

			insertToTable(supportTables.tables.supportHintSkills, parsedSupportHintSkill.id, parsedSupportHintSkill);
		}
	}

	if (support.skills.events) {
		for (const skill of support.skills.events) {
			const jpName = enToJpSkillName.get(skill) ?? skill;
			const skillId = skillsIdIndexes.get(jpName);

			if (!skillId) {
				continue;
			}

			const parsedSupportEventsSkill: TSupportEventSkill = {
				id: `support_event_skill-${supportTables.tables.supportEventSkills.rows.length}`,
				skillId: skillId,
				supportId: `support-${supportTables.tables.supports.rows.length}`
			};

			insertToTable(supportTables.tables.supportEventSkills, parsedSupportEventsSkill.id, parsedSupportEventsSkill);
		}
	}
	*/
}
