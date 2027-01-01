import type { TSkill } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSkillNames } from "./parseSkillNames.js";
import { parseSkillObtention } from "./parseSkillObtention.js";
import { parseSkillScenarios } from "./parseSkillScenarios.js";
import { parseSkillTriggerGroups } from "./parseSkillTriggerGroups.js";
import { parseSkillVariants } from "./parseSkillVariants.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

export function parseSkill(skill: Skill): void {
	const row: TSkill = {
		id: `skill-${skillTables.tables.skills.rows.length}`,
		skillId: skill.skillId,
		tid: skill.tid || null,
		iconImageId: skill.icon ? InsertImage(null, skill.icon.name, skill.icon.path, skill.icon.url) : null,
		baseCost: skill.baseCost,
		activation: skill.activation,
		rarity: skill.rarity
	};

	parseSkillNames(skill);
	parseSkillObtention(skill);
	parseSkillVariants(skill);
	parseSkillScenarios(skill);
	parseSkillTriggerGroups(skill);

	insertToTable(skillTables.tables.skills, row.id, row);
}
