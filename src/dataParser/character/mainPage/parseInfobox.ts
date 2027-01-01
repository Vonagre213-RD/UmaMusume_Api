import type { TCharacterInfoBox, TInfoboxImage, TInfoboxNames, TInfoboxProfile, TInfoboxVoice, TProfileImageColor, TProfileShoeSize, TProfileSoloSong, TThreeSizes } from "../../../types/dataParser/infobox.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import type { CharacterInfoBox, InfoboxNames } from "../../../types/models/uma_main_page/infobox.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseInfobox(characterName: string, mainPage: CharacterMainPage): void {
	if (mainPage.infobox) {
		const characterId = charactersIdReference.get(characterName) ?? "character-0";

		const profileId = parseProfile(mainPage.infobox);
		const namesId = parseNames(mainPage.infobox.names);
		const voiceId = parseVoice(mainPage.infobox.voice);

		const infoBox: Partial<TCharacterInfoBox> = {
			id: `infobox-${mainPageTables.tables.characterInfoBoxes.rows.length}`,
			characterId,
			title: mainPage.infobox.title!,
			profileId,
			namesId,
			voiceId
		};

		insertToTable(mainPageTables.tables.characterInfoBoxes, infoBox.id!, infoBox as TCharacterInfoBox);

		parseInfoboxImages(mainPage.infobox, infoBox.id!);
	}
}

function parseNames(names: InfoboxNames): string {
	const namesId = `infobox_names-${mainPageTables.tables.infoboxNames.rows.length}`;

	const nameRow: TInfoboxNames = {
		id: namesId,
		english: names.english ?? null,
		korean: names.korean ?? null,
		japanese: names.japanese ?? null,
		romaji: names.romaji ?? null,
		chinese_traditional: names.chinese_traditional ?? null,
		kana: names.kana ?? null,
		chinese_simplified: names.chinese_simplified ?? null
	};

	insertToTable(mainPageTables.tables.infoboxNames, namesId, nameRow);

	return namesId;
}

function parseVoice(voice: CharacterInfoBox["voice"]): string {
	const voiceId = `infobox_voice-${mainPageTables.tables.infoboxVoices.rows.length}`;

	const voiceRow: TInfoboxVoice = {
		id: voiceId,
		voiceActor: voice.voiceActor
	};

	insertToTable(mainPageTables.tables.infoboxVoices, voiceId, voiceRow);

	return voiceId;
}

function parseProfile(infobox: CharacterInfoBox): string {
	const profileData = infobox.profile;

	const profileId = `infobox_profile-${mainPageTables.tables.infoboxProfiles.rows.length}`;

	if (profileData) {
		let shoeSizeId: string | null = null;
		let threeSizesId: string | null = null;

		if (profileData.threeSizes) {
			const threeSizesRow: TThreeSizes = {
				id: `three_sizes-${mainPageTables.tables.threeSizes.rows.length}`,
				bust: profileData.threeSizes.bust,
				waist: profileData.threeSizes.waist,
				hips: profileData.threeSizes.hips
			};

			insertToTable(mainPageTables.tables.threeSizes, threeSizesRow.id, threeSizesRow);
			threeSizesId = threeSizesRow.id;
		}

		if (profileData.shoeSize) {
			for (const size of profileData.shoeSize) {
				const shoeSize: TProfileShoeSize = {
					id: `profile_shoe_size-${mainPageTables.tables.profileShoeSizes.rows.length}`,
					size: size ?? 0
				};

				insertToTable(mainPageTables.tables.profileShoeSizes, shoeSize.id, shoeSize);
				shoeSizeId = shoeSize.id;
			}
		}

		if (profileData.imageColors) {
			for (const color of profileData.imageColors) {
				const imageColor: TProfileImageColor = {
					id: `profile_image_color-${mainPageTables.tables.profileImageColors.rows.length}`,
					profileId,
					color
				};

				insertToTable(mainPageTables.tables.profileImageColors, imageColor.id, imageColor);
			}
		}

		if (profileData.soloSong) {
			for (const song of profileData.soloSong) {
				const soloSong: TProfileSoloSong = {
					id: `profile_solo_song-${mainPageTables.tables.profileSoloSongs.rows.length}`,
					profileId,
					song
				};

				insertToTable(mainPageTables.tables.profileSoloSongs, soloSong.id, soloSong);
			}
		}

		const profile: TInfoboxProfile = {
			id: profileId,
			birthday: profileData.birthday ?? null,
			dorm: profileData.dorm ?? null,
			height: profileData.height ?? null,
			threeSizesId,
			shoeSizeId,
			roommate: profileData.roommate ?? null,
			emoji: profileData.emoji ?? null,
			callsSelf: profileData.callsSelf ?? null
		};

		insertToTable(mainPageTables.tables.infoboxProfiles, profileId, profile);
	}

	return profileId;
}

function parseInfoboxImages(infobox: CharacterInfoBox, infoboxId: string): void {
	for (const image of infobox.infoboxImages) {
		const basicImageId = InsertImage(null, image.name, image.path, image.url);

		const infoboxImage: TInfoboxImage = {
			id: `infobox_image-${mainPageTables.tables.infoboxImages.rows.length}`,
			infoboxId,
			basicImageId
		};

		insertToTable(mainPageTables.tables.infoboxImages, infoboxImage.id, infoboxImage);
	}
}
