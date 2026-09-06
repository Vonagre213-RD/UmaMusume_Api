import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillName } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseSkillNames(skill: Skill): string {
    const row: TSkillName = {
        id: `skill_name-${skillTables.skillNames.rows.length}`,
        en: skill.basicNamingInfo.enName,
        jp: skill.basicNamingInfo.jpName,
        enDescription: skill.basicNamingInfo.enDescription,
        jpDescription: skill.basicNamingInfo.jpDescription
    };

    return insertToTable(skillTables.skillNames, row.id, row);
}
