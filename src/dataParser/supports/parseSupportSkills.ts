import type { TSupportEventSkill, TSupportHintSkill } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { skillsIdIndexes } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "./supportTables.js";

export function parseSupportSkills(support: Support): void {
    if (support.skills.hint) {
        for (const skill of support.skills.hint) {
            const skillId = skillsIdIndexes.get(skill);

            if (!skillId) {
                continue;
            }

            const parsedSupportHintSkill: TSupportHintSkill = {
                id: `support_hint_skill-${supportTables.supportHintSkills.rows.length}`,
                skillId: skillId,
                supportId: `support-${supportTables.supports.rows.length}`
            };

            insertToTable(supportTables.supportHintSkills, parsedSupportHintSkill.id, parsedSupportHintSkill);
        }
    }

    if (support.skills.events) {
        for (const skill of support.skills.events) {
            const skillId = skillsIdIndexes.get(skill);

            if (!skillId) {
                continue;
            }

            const parsedSupportEventsSkill: TSupportEventSkill = {
                id: `support_event_skill-${supportTables.supportEventSkills.rows.length}`,
                skillId: skillId,
                supportId: `support-${supportTables.supports.rows.length}`
            };

            insertToTable(supportTables.supportEventSkills, parsedSupportEventsSkill.id, parsedSupportEventsSkill);
        }
    }
}
