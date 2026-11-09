import type { TSkill } from "../../types/dataParser/skills/skills.js";
import type { Skill } from "../../types/models/skills/skill.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSkillCharacterEvents } from "./parseSkillCharacterEvents.js";
import { parseSkillCharacters } from "./parseSkillCharacters.js";
import { parseSkillEvolutions } from "./parseSkillEvolutions.js";
import { parseSkillNames } from "./parseSkillNames.js";
import { parseSkillOtherVersions } from "./parseSkillOtherVersions.js";
import { parseSkillScenarios } from "./parseSkillScenarios.js";
import { parseSkillSupportEvents } from "./parseSkillSupportEvents.js";
import { parseSkillSupportHints } from "./parseSkillSupportHints.js";
import { parseSkillTriggerGroups } from "./parseSkillTriggerGroups.js";
import { skillTables } from "./skillTables.js";

export function parseSkill(skill: Skill): void {
	/* const skillNameId = parseSkillNames(skill);

	const row: TSkill = {
		id: `skill-${skillTables.tables.skills.rows.length}`,
		skillNamingInformationId: skillNameId,
		iconImageId: skill.icon ? InsertImage(null, skill.icon.name, skill.icon.path, skill.icon.url) : "",
		baseCost: skill.baseCost,
		activation: skill.activation,
		rarity: skill.rarity
	}; */

	parseSkillCharacters(skill);
	parseSkillCharacterEvents(skill);
	parseSkillSupportHints(skill);
	parseSkillSupportEvents(skill);
	parseSkillScenarios(skill);
	parseSkillOtherVersions(skill);
	parseSkillEvolutions(skill);
	parseSkillTriggerGroups(skill);

	/* insertToTable(skillTables.tables.skills, row.id, row); */
}
