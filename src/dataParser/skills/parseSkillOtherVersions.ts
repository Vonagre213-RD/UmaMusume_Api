import type { TSkillOtherVersion } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { enToJpSkillName, skillsIdIndexes } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillOtherVersions(skill: Skill): void {
	if (!skill.variants.otherVersions) return;

	for (const otherVersion of skill.variants.otherVersions) {
		const jpName = enToJpSkillName.get(otherVersion) ?? otherVersion;
		const otherVersionSkillId = skillsIdIndexes.get(jpName);

		if (!otherVersionSkillId) continue;

		const row: TSkillOtherVersion = {
			id: `skill_other_version-${skillTables.tables.skillOtherVersions.rows.length}`,
			skillId: `skill-${skillTables.tables.skills.rows.length}`,
			otherVersionSkillId
		};

		insertToTable(skillTables.tables.skillOtherVersions, row.id, row);
	}
}
