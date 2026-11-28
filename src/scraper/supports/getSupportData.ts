import type { Support } from "../../types/supports/support.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { GAMETORA_SUPPORT_FULL_IMAGES_MEDIA_URL, GAMETORA_SUPPORT_IMAGES_MEDIA_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { indexSupportEffects } from "../index/createWebScrappingIndex.js";
import getSupportEvents from "./getSupportEvents.js";
import { getSupportRarity } from "./getSupportRarity.js";
import { getSupportEffects } from "./getSupportEffects.js";
import { getSupportStats } from "./getSupportStats.js";

export default async function getSupportData() {
    indexSupportEffects();

    return gameTemporalData.supportCards.map((rawSupport) => {
        const supportId = rawSupport.support_id ?? 0;
        const supportFileName = (rawSupport.char_name ?? "").replace(/[\\/:*?"<>|]/g, "");

        const support: Support = {
            supportId,
            charId: rawSupport.char_id ?? 0,
            tid: rawSupport.tid ?? "",
            portrait: {
                name: rawSupport.char_name ?? "",
                url: `${GAMETORA_SUPPORT_IMAGES_MEDIA_URL}${supportId}.png`,
                path: `${RESOURCESPATHS.game.supports}/${supportFileName}.png`
            },
            fullPortrait: {
                name: rawSupport.char_name ?? "",
                url: `${GAMETORA_SUPPORT_FULL_IMAGES_MEDIA_URL}${supportId}.png`,
                path: `${RESOURCESPATHS.game.supports}/${supportFileName}_full.png`
            },
            names: {
                en: rawSupport.name_en_gl ?? rawSupport.char_name ?? "",
                jp: rawSupport.name_jp ?? "",
                ko: rawSupport.name_ko ?? "",
                tw: rawSupport.name_tw ?? ""
            },
            titles: {
                en: rawSupport.title_en ?? "",
                jp: rawSupport.title_ja ?? "",
                ko: rawSupport.title_ko ?? "",
                tw: rawSupport.title_zh_tw ?? ""
            },
            rarity: getSupportRarity(rawSupport.rarity),
            type: rawSupport.type ?? "",
            releaseDates: {
                en: rawSupport.release_en ?? "",
                jp: rawSupport.release ?? "",
                ko: rawSupport.release_ko ?? "",
                tw: rawSupport.release_zh_tw ?? ""
            },
            obtainedMethod: rawSupport.obtained ?? "",
            uniqueDescription: rawSupport.unique_desc ?? null,
            unique: rawSupport.unique ?? null,
            rareStuff: rawSupport.rare_stuff ?? [],
            skills: {
                hintSkillIds: rawSupport.hints?.hint_skills ?? [],
                eventSkillIds: rawSupport.event_skills ?? [],
                eventSkillIdsEn: rawSupport.event_skills_en
            },
            supportEffects: getSupportEffects(rawSupport),
            stats: getSupportStats(rawSupport),
            events: getSupportEvents(rawSupport),
            character: rawSupport.char_name ?? "",
            cardIdentificator: rawSupport.url_name ?? ""
        };

        return support;
    });
}
