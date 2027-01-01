import type { TSupportEffect, TSupportEffectLevel } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";

export function parseSupportEffects(support: Support): void {
	const id = `support-${supportTables.tables.supports.rows.length}`;

	if (support.supportEffects) {
		for (const effectLevel of support.supportEffects) {
			const parsedEffectLevel: TSupportEffectLevel = {
				id: `support_effect_level-${supportTables.tables.supportEffectLevels.rows.length}`,
				supportId: id,
				level: effectLevel.level
			};

			insertToTable(supportTables.tables.supportEffectLevels, parsedEffectLevel.id, parsedEffectLevel);

			for (const effect of effectLevel.effects) {
				const parsedEffect: TSupportEffect = {
					id: `support_effect-${supportTables.tables.supportEffects.rows.length}`,
					effectLevelId: parsedEffectLevel.id,
					effectId: effect.effectId,
					unlockedAt: effect.unlockedAt,
					name: effect.names.en || effect.names.enEon,
					enName: effect.names.en,
					enEonName: effect.names.enEon,
					jpName: effect.names.jp,
					koName: effect.names.ko,
					twName: effect.names.tw,
					enDescription: effect.descriptions.en,
					enEonDescription: effect.descriptions.enEon,
					jpDescription: effect.descriptions.jp,
					koDescription: effect.descriptions.ko,
					twDescription: effect.descriptions.tw,
					value: effect.values.amount,
					symbol: effect.values.symbol,
					calc: effect.values.calc,
					inactive: effect.inactive,
					noValue: effect.noValue,
					note: effect.note
				};

				insertToTable(supportTables.tables.supportEffects, parsedEffect.id, parsedEffect);
			}
		}
	}
}
