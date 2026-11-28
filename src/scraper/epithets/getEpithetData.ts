import type { Epithet } from "../../types/epithets/epithet.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { GAMETORA_EPITHET_ICON_IMAGES_URL, RESOURCESPATHS } from "../../variables/globals.js";

const RANKS: Record<number, "bronze" | "silver" | "gold"> = { 1: "bronze", 2: "silver", 3: "gold" };

export default function getEpithetData(): Epithet[] {
	if (!gameTemporalData.nicknames) {
		return [];
	}

	return gameTemporalData.nicknames.map((rawNickname) => {

		const epithet: Epithet = {
			id: rawNickname.id,
			icon: {
				name: rawNickname.name_en_gl ?? rawNickname.name_en,
				url: `${GAMETORA_EPITHET_ICON_IMAGES_URL}${rawNickname.rank}.png`,
				path: `${RESOURCESPATHS.game.epithets}/nickname_${rawNickname.rank}.png`
			},
			rank: RANKS[rawNickname.rank] ?? "bronze",
			dispOrder: rawNickname.disp_order,
			names: {
				en: rawNickname.name_en,
				enGl: rawNickname.name_en_gl ?? null,
				jp: rawNickname.name_jp,
				ko: rawNickname.name_ko ?? null,
				tw: rawNickname.name_zh_tw ?? null
			},
			char: rawNickname.char,
			scenario: rawNickname.scenario,
			rewards: rawNickname.rewards,
			conditions: {
				en: [...rawNickname.desc_en],
				enGl: rawNickname.desc_en_gl ?? null,
				jp: rawNickname.desc_jp,
				ko: rawNickname.desc_ko ?? null,
				tw: rawNickname.desc_zh_tw ?? null
			}
		};

		return epithet;
	});
}
