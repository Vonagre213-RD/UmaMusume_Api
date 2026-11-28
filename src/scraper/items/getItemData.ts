import type { Item } from "../../types/items/item.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { GAMETORA_ITEM_ICON_IMAGES_URL, RESOURCESPATHS } from "../../variables/globals.js";

export default async function getItemData(): Promise<Item[]> {
	if (!gameTemporalData.items) {
		return [];
	}

	return gameTemporalData.items.map((rawItem) => {
		const itemId = String(rawItem.id).padStart(5, "0");

		const item: Item = {
			icon: {
				name: rawItem.name_en_gl ?? rawItem.name_en,
				url: `${GAMETORA_ITEM_ICON_IMAGES_URL}${itemId}.png`,
				path: `${RESOURCESPATHS.game.items}/item_icon_${itemId}.png`
			},
			names: {
				enName: rawItem.name_en,
				enGlName: rawItem.name_en_gl ?? null,
				jpName: rawItem.name_jp,
				koName: rawItem.name_ko ?? null,
				twName: rawItem.name_tw ?? null
			},
			description: {
				enDescription: rawItem.desc,
				enGlDescription: rawItem.desc_en_gl ?? null,
				jpDescription: rawItem.desc_jp ?? null,
				koDescription: rawItem.desc_ko ?? null,
				twDescription: rawItem.desc_tw ?? null
			},
			id: rawItem.id,
			type: rawItem.type,
			cap: rawItem.limit,
			uses: rawItem.uses ?? null,
			howToGet: rawItem.obtain ?? null,
			inactive: rawItem.inactive ?? false
		};

		return item;
	});
}
