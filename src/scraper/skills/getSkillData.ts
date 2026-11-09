import type { Skill, } from "../../types/models/skills/skill.js";
import type { RawSkill } from "../../types/tempData/rawSkill.js";
import { GAMETORA_IMAGES_MEDIA_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { type AvailabilityCheckerType, webScrappingIndexes } from "../../variables/WebScrappingIndexes.js";
import createWebScrappingIndex from "../index/createWebScrappingIndex.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";

export default async function getSkillData() {
    const rawSkill = gameTemporalData.skills.find((s) => s.id === 202991);

    await createWebScrappingIndex();

    if (!gameTemporalData.skills) {
        return null;
    }

    const skillName = getRawSkillName(rawSkill);

    const d = gameTemporalData.skills.map((rawSkill) => {
        const skill: Skill = {
            skillId: rawSkill?.id ?? 0,
            tid: rawSkill?.tid ?? "",
            icon: {
                name: skillName,
                url: `${GAMETORA_IMAGES_MEDIA_URL}${rawSkill!.id}.png`,
                path: `${RESOURCESPATHS.game.skills}/${skillName}.png`
            },
            basicNamingInfo: {
                enName: rawSkill?.name_en ?? "",
                enDescription: rawSkill?.desc_en ?? "",
                jpName: rawSkill?.jpname ?? "",
                jpDescription: rawSkill?.jpdesc ?? "",
                koName: rawSkill?.name_ko ?? "",
                koDescription: rawSkill?.desc_ko ?? ""!,
                twName: rawSkill?.name_tw ?? "",
                twDescription: rawSkill?.desc_tw ?? ""
            },
            variants: {
                evolvedFrom: getEvolvedFromData(rawSkill!),
                possibleEvolutions: webScrappingIndexes.skillsEvolutionsIndex.get(rawSkill!.id!) ?? null,
                otherVersions: parseOtherVersion(rawSkill!)
            },
            obtentionData: parseSkillObtentionData(rawSkill!),
            rarity: rawSkill?.rarity ?? 0,
            baseCost: rawSkill?.cost ?? 0,
            activation: rawSkill?.activation ?? 0,
            triggersGroup: parseConditionsGroup(rawSkill!) ?? [],
            scenarios: getScenarios(rawSkill!)
        };

        return skill;
    });

    return d;
}

export function getRawSkillName(rawSkill: RawSkill | undefined | null): string {
    return rawSkill?.name_en ?? rawSkill?.jpname ?? "unknown";
}

function parseOtherVersion(rawSkill: RawSkill) {
    if (!rawSkill.versions) return null;

    return rawSkill.versions
        .map((v) => webScrappingIndexes.skillsIndex.get(v))
        .filter((s) => s !== undefined)
        .map((s) => getRawSkillName(s)) as string[];
}

function getEvolvedFromData(rawSkill: RawSkill) {
    const skillsNames: string[] = [];

    if (!rawSkill.pre_evo?.old) {
        return null;
    }

    const skill = webScrappingIndexes.skillsIndex.get(rawSkill.pre_evo.old);

    if (skill) {
        skillsNames.push(getRawSkillName(skill));
    }

    return skillsNames;
}

function getScenarios(skill: RawSkill) {
    const names = [];

    if (!skill.sce_e) return null;
    for (const id of skill.sce_e) {
        const name = webScrappingIndexes.scenariosIndex.get(id);

        if (!name) return null;

        names.push(name.name_en ?? name.name_ja);
    }

    return names.length > 0 ? names : null;
}

function parseConditionsGroup(rawSkill: RawSkill) {
    if (rawSkill.condition_groups && rawSkill.id) {
        rawSkill.condition_groups?.map((conditionGroup) => {
            return {
                conditions: conditionGroup.condition ? conditionGroup.condition.split("@").map((row) => row.split("&").map((text) => text.replaceAll("\n", ""))) : null,
                preconditions: conditionGroup.precondition ? conditionGroup.precondition.split("@").map((row) => row.split("&").map((text) => text.replaceAll("\n", ""))) : null,
                effects: webScrappingIndexes.skillsEffectsIndex.get(rawSkill.id!) ?? [],
                baseDuration: (conditionGroup.base_time ?? 0) / 10000
            };
        });
    }
}
function parseSkillObtentionData(rawSkill: RawSkill) {
    const obtentionData = {
        characters: filterIdsByRegion(webScrappingIndexes.characterCardRegionsAvalability, rawSkill.char),
        charactersEvent: filterIdsByRegion(webScrappingIndexes.characterCardRegionsAvalability, rawSkill.char_e),
        supportHints: filterIdsByRegion(webScrappingIndexes.supportCardRegionsAvalability, rawSkill.sup_hint),
        supportEvents: filterIdsByRegion(webScrappingIndexes.supportCardRegionsAvalability, rawSkill.e),
        supportEventIds: rawSkill.sup_e ?? null
    };
    return obtentionData;
}

function filterIdsByRegion(availabilityChecker: AvailabilityCheckerType, ids: number[] | undefined) {
    const en: number[] = [];
    const jp: number[] = [];
    const ko: number[] = [];
    const tw: number[] = [];

    if (!ids || ids.length === 0) {
        return null;
    }
    for (const id of ids) {
        if (availabilityChecker.en.get(id)) {
            en.push(id);
        }
        if (availabilityChecker.jp.get(id)) {
            jp.push(id);
        }
        if (availabilityChecker.ko.get(id)) {
            ko.push(id);
        }
        if (availabilityChecker.tw.get(id)) {
            tw.push(id);
        }
    }
    return { en, jp, ko, tw };
}
