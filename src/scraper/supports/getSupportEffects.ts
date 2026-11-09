import type { SupportEffect, SupportEffectLevel } from "../../types/supports/support.js";
import type { RawSupportCard } from "../../types/tempData/rawSupportCard.js";
import { webScrappingIndexes } from "../../variables/WebScrappingIndexes.js";
import { getSupportRarity } from "./getSupportRarity.js";

export function getSupportEffects(support: RawSupportCard): SupportEffectLevel[] {
    if (!support.effects) return [];

    const firstRow = support.effects[0];
    const rarity = getSupportRarity(support.rarity!);
    const trim = rarity === "R" ? 2 : rarity === "SR" ? 1 : 0;

    const indexedValues = support.effects.map((row) => ({
        prev: row[1],
        id: row[0],
        cells: row.slice(1, firstRow!.length - trim)
    }));

    const loopSize = firstRow!.length - trim - 1;

    const supportCardsEffects: SupportEffectLevel[] = [];

    let acc = 1;
    for (let i = 0; i < loopSize; i++) {
        const levelAmount = i === 0 ? 4 : i === loopSize - 1 ? 1 : 5;

        for (let j = 0; j < levelAmount; j++) {
            const effectLevel: SupportEffectLevel = {
                level: acc,
                effects: indexedValues.map((v) => {
                    if (v.cells[i] !== -1) {
                        v.prev = v.cells[i];
                    }

                    const effect = webScrappingIndexes.supportEffectsIndex.get(v.id!);
                    const firstFilled = v.cells.findIndex((p) => p > -1);

                    return {
                        effectId: effect!.id,
                        unlockedAt: firstFilled === -1 ? 0 : firstFilled === 0 ? 1 : firstFilled * 5,
                        names: {
                            en: effect!.name_en ?? "",
                            enEon: effect!.name_en_eon ?? "",
                            jp: effect!.name_ja,
                            ko: effect!.name_ko,
                            tw: effect!.name_tw
                        },
                        descriptions: {
                            en: effect!.desc_en ?? "",
                            enEon: effect!.desc_en_eon ?? "",
                            jp: effect!.desc_ja ?? "",
                            ko: effect!.desc_ko ?? "",
                            tw: effect!.desc_tw ?? ""
                        },
                        values: {
                            amount: v.prev!,
                            symbol: effect!.symbol ?? null,
                            calc: effect!.calc === "mult" || effect!.calc === "add" ? effect!.calc : null
                        },
                        inactive: effect!.inactive ?? false,
                        noValue: effect!.no_value ?? false,
                        note: effect!._note ?? ""
                    };
                })
            };

            supportCardsEffects.push(effectLevel);

            acc += 1;
        }
    }
    return supportCardsEffects;
}

