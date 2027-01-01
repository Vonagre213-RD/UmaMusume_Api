import type { HowToPlaySection } from "../../../types/models/party_dash/gamemodes.js";
import type { BasicImageType } from "../../../types/models/party_dash/shared_types.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseHowToPlay } from "./parseHowToPlay.js";

export type BaseMainEvent = {
	introduction: string;
	description: string;
	icon: BasicImageType | null;
	portrait: BasicImageType;
	howToPlay: HowToPlaySection;
	cameos: string[] | null;
	gallery: BasicImageType[] | null;
};

export function parseMainEventBasicEsqueleton<T extends BaseMainEvent>(event: T, gamemodeId: string) {
	const cameos = event.cameos ?? [];
	for (const name of cameos) {
		const row = {
			id: `cameo-${gamemodesTables.tables.cameos.rows.length}`,
			eventId: gamemodeId,
			name
		};
		insertToTable(gamemodesTables.tables.cameos, row.id, row);
	}

	let galleryId: string | null = null;
	const gallery = event.gallery ?? [];
	if (gallery.length > 0) {
		const galleryRow = {
			id: `gallery-${gamemodesTables.tables.galleries.rows.length}`
		};
		galleryId = insertToTable(gamemodesTables.tables.galleries, galleryRow.id, galleryRow);

		for (const image of gallery) {
			const basicImageId = InsertImage(null, image.name, image.path, image.url);
			const row = {
				id: `gallery_image-${gamemodesTables.tables.galleryImages.rows.length}`,
				galleryId,
				basicImageId
			};
			insertToTable(gamemodesTables.tables.galleryImages, row.id, row);
		}
	}

	return {
		introduction: event.introduction,
		description: event.description,
		iconImageId: event.icon ? InsertImage(null, event.icon.name, event.icon.path, event.icon.url) : null,
		portraitImageId: InsertImage(null, event.portrait.name, event.portrait.path, event.portrait.url),
		howToPlayId: parseHowToPlay(event.howToPlay),
		galleryId
	};
}
