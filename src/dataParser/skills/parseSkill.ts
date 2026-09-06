import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkill } from "../../types/dataParser/skills/skills.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSkillNames } from "./parseSkillNames.js";
import { parseSkillCharacters } from "./parseSkillCharacters.js";
import { parseSkillCharacterEvents } from "./parseSkillCharacterEvents.js";
import { parseSkillSupportHints } from "./parseSkillSupportHints.js";
import { parseSkillSupportEvents } from "./parseSkillSupportEvents.js";
import { parseSkillScenarios } from "./parseSkillScenarios.js";
import { parseSkillOtherVersions } from "./parseSkillOtherVersions.js";
import { parseSkillEvolutions } from "./parseSkillEvolutions.js";
import { parseSkillTriggerGroups } from "./parseSkillTriggerGroups.js";

export function parseSkill(skill: Skill): void {
    const skillNameId = parseSkillNames(skill);

    const row: TSkill = {
        id: `skill-${skillTables.skills.rows.length}`,
        skillNamingInformationId: skillNameId,
        iconImageId: skill.icon ? InsertImage(null, skill.icon.name, skill.icon.path, skill.icon.url) : "",
        baseCost: skill.baseCost,
        activation: skill.activation,
        rarity: skill.rarity
    };

    parseSkillCharacters(skill);
    parseSkillCharacterEvents(skill);
    parseSkillSupportHints(skill);
    parseSkillSupportEvents(skill);
    parseSkillScenarios(skill);
    parseSkillOtherVersions(skill);
    parseSkillEvolutions(skill);
    parseSkillTriggerGroups(skill);

    insertToTable(skillTables.skills, row.id, row);
}
