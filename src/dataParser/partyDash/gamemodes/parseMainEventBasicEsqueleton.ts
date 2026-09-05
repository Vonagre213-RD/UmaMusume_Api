import type { BasicImageType } from "../../../types/models/party_dash/shared_types.js";
import type { HowToPlaySection } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { parseHowToPlay } from "./parseHowToPlay.js";

export type BaseMainEvent = {
	introduction: string;
	description: string;
	icon: BasicImageType | null;
	portrait: BasicImageType;
	howToPlay: HowToPlaySection;
};

export function parseMainEventBasicEsqueleton<T extends BaseMainEvent>(event: T) {
	return {
		introduction: event.introduction,
		description: event.description,
		iconImageId: event.icon
			? InsertImage(null, event.icon.name, event.icon.path, event.icon.url)
			: null,
		portraitImageId: InsertImage(
			null,
			event.portrait.name,
			event.portrait.path,
			event.portrait.url,
		),
		howToPlayId: parseHowToPlay(event.howToPlay),
	};
}
