import type { RawCharacterCard } from "../../types/tempData/rawCharacterCard.js";
import type { RawSkill } from "../../types/tempData/rawSkill.js";
import type { RawSupportCard } from "../../types/tempData/rawSupportCard.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { webScrappingIndexes } from "../../variables/WebScrappingIndexes.js";
import mapEffectTypes from "../helpers/mapEffectsTypes.js";
import { getRawSkillName } from "../skills/getSkillData.js";

export default async function createWebScrappingIndex() {
    gameTemporalData.characterCards.forEach((c) => {
        indexCharAvailability(c);
    });
    gameTemporalData.supportCards.forEach((c) => {
        indexSupportAvailability(c);
    });
    gameTemporalData.skills.forEach((skill) => {
        webScrappingIndexes.skillsIndex.set(skill.id ?? -1, skill);
        indexSkillPossibleEvolutions(skill, gameTemporalData.characterCards);
    });

    indexScenarios();
    indexSupportEffects();
    await mapEffectTypes(gameTemporalData.skills);
}

function indexScenarios() {
    gameTemporalData.scenarios.forEach((scenario) => {
        webScrappingIndexes.scenariosIndex.set(scenario.id, scenario);
    });
}

export function indexSupportEffects() {
    gameTemporalData.supportEffects.forEach((supportEffect) => {
        webScrappingIndexes.supportEffectsIndex.set(supportEffect.id, supportEffect);
    });
}

function indexSkillPossibleEvolutions(rawSkill: RawSkill, characterCards: RawCharacterCard[]) {
    const skillEvoId = rawSkill.evo;

    if (typeof skillEvoId === "boolean" || !skillEvoId) {
        return null;
    }

    const source = characterCards.find((c) => (c.skills_awakening ? c.skills_awakening.includes(skillEvoId) : null));

    if (!source) return null;

    const possibleEvolution = {
        source: source!.title ?? source!.title_jp ?? "unknown",
        evolutionName: getRawSkillName(webScrappingIndexes.skillsIndex.get(skillEvoId))
    };
    const skillEvo = webScrappingIndexes.skillsEvolutionsIndex.getOrInsert(rawSkill.id ?? -1, [possibleEvolution]);
    webScrappingIndexes.skillsEvolutionsIndex.set(rawSkill.id ?? 1, [...skillEvo, possibleEvolution]);
}

function indexSupportAvailability(card: RawSupportCard) {
    if (!card.support_id || !card.char_id) {
        return;
    }
    if (card.release) {
        webScrappingIndexes.supportCardRegionsAvalability.jp.set(card.support_id, card.char_id);
    }
    if (card.release_en) {
        webScrappingIndexes.supportCardRegionsAvalability.en.set(card.support_id, card.char_id);
    }
    if (card.release_ko) {
        webScrappingIndexes.supportCardRegionsAvalability.ko.set(card.support_id, card.char_id);
    }
    if (card.release_zh_tw) {
        webScrappingIndexes.supportCardRegionsAvalability.tw.set(card.support_id, card.char_id);
    }
}

function indexCharAvailability(char: RawCharacterCard) {
    if (!char.char_id || !char.card_id) {
        return;
    }
    if (char.release) {
        webScrappingIndexes.characterCardRegionsAvalability.jp.set(char.card_id, char.char_id);
    }
    if (char.release_en) {
        webScrappingIndexes.characterCardRegionsAvalability.en.set(char.card_id, char.char_id);
    }
    if (char.release_ko) {
        webScrappingIndexes.characterCardRegionsAvalability.ko.set(char.card_id, char.char_id);
    }
    if (char.release_zh_tw) {
        webScrappingIndexes.characterCardRegionsAvalability.tw.set(char.card_id, char.char_id);
    }
}


