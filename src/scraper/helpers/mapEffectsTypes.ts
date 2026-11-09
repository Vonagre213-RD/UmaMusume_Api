//this goes for the index

import { chromium } from "playwright";
import type { RawSkill } from "../../types/tempData/rawSkill.js";
import { scrapeSkillsInformation } from "../skills/scrape_skills_information.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import * as fs from "node:fs";
import { PATHS } from "../../variables/globals.js";
import type { SkillEffectNamingData } from "../skills/getSkillEffects.js";
import { webScrappingIndexes } from "../../variables/WebScrappingIndexes.js";

export default async function mapEffectTypes(rawSkills: RawSkill[]) {
    const b = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });

    if (!fs.existsSync(`${PATHS.webScrapper.skills}/skillEffects.json`) || CONFIGURATION_DATA.customSectionsConfig.forceTypesDictionaryCreation) {
        await scrapeSkillsInformation(b);
    }

    const skillEffectsQuickIndex = new Map<number, SkillEffectNamingData["effects"]>();

    const skillsEffectsData: SkillEffectNamingData[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.skills}/skillEffects.json`, "utf8"));
    skillsEffectsData.forEach((e) => {
        skillEffectsQuickIndex.set(e.skillId, e.effects);

        e.effects.forEach((effect) => {
            /* webScrappingIndexes.skillsSpecialScalingIndex.set(e.skillId, effect.specialScaling); */
        });
    });

    for (const rawSkill of rawSkills) {
        if (!rawSkill.condition_groups || !rawSkill.id) {
            continue;
        }
        for (const conditionGroup of rawSkill.condition_groups) {
            if (!conditionGroup.effects) {
                continue;
            }
            for (const [index, effect] of conditionGroup.effects.entries()) {
                const referencedSkillEffect = skillEffectsQuickIndex.get(rawSkill.id);

                if (!referencedSkillEffect) {
                    continue;
                }
                if (!referencedSkillEffect[index]) {
                    continue;
                }

                webScrappingIndexes.skillTypeDictionary.set(effect.type, referencedSkillEffect[index].name);
            }
        }
    }
}
