import type { Skill } from "../../types/models/skills/skill.js";
import { skillTables } from "./skillTables.js";
import type { TSkillCharacterEvent } from "../../types/dataParser/skills/skills.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { charactersIdReference } from "../dataIndexing/dataIndexing.js";

export function parseSkillCharacterEvents(skill: Skill): void {
    if (!skill.obtentionData.charactersEvent) return;

    for (const character of skill.obtentionData.charactersEvent) {
        const characterId = charactersIdReference.get(character);

        if (!characterId) continue;

        const row: TSkillCharacterEvent = {
            id: `skill_character_event-${skillTables.skillCharacterEvents.rows.length}`,
            skillId: `skill-${skillTables.skills.rows.length}`,
            characterId
        };

        insertToTable(skillTables.skillCharacterEvents, row.id, row);
    }
}
