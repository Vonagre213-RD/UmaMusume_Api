import type { TSupportEffect, TSupportEffectLevel } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "./supportTables.js";

export function parseSupportEffects(support: Support): void {
    const id = `support-${supportTables.supports.rows.length}`;

    if (support.supportEffects) {
        for (const effectLevel of support.supportEffects) {
            const parsedEffectLevel: TSupportEffectLevel = {
                id: `support_effect_level-${supportTables.supportEffectLevels.rows.length}`,
                supportId: id,
                level: effectLevel.level
            };

            insertToTable(supportTables.supportEffectLevels, parsedEffectLevel.id, parsedEffectLevel);

            for (const effect of effectLevel.effects) {
                const parsedEffect: TSupportEffect = {
                    id: `support_effect-${supportTables.supportEffects.rows.length}`,
                    effectLevelId: parsedEffectLevel.id,
                    unlockedAt: effect.unlockedAt,
                    name: effect.name,
                    value: effect.value
                };

                insertToTable(supportTables.supportEffects, parsedEffect.id, parsedEffect);
            }
        }
    }
}
