import type { TSkillName } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "./skillTables.js";

export function parseSkillNames(skill: Skill)/* : string */ {
	/* const row: TSkillName = {
		id: `skill_name-${skillTables.tables.skillNames.rows.length}`,
		en: skill.basicNamingInfo.enName,
		jp: skill.basicNamingInfo.jpName,
		enDescription: skill.basicNamingInfo.enDescription,
		jpDescription: skill.basicNamingInfo.jpDescription
	};

	return insertToTable(skillTables.tables.skillNames, row.id, row); */
}
