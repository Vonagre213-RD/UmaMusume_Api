import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillCharacter } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { charactersIdReference } from "../dataIndexing/dataIndexing.js";

export function parseSkillCharacters(skill: Skill): void {
    if (!skill.obtentionData.characters) return;

    for (const character of skill.obtentionData.characters) {
        const characterId = charactersIdReference.get(character);

        if (!characterId) continue;

        const row: TSkillCharacter = {
            id: `skill_character-${skillTables.skillCharacters.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            characterId
        };

        insertToTable(skillTables.skillCharacters, row.id, row);
    }
}
