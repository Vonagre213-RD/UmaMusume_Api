import type {
	TRacehorseEarnings,
	TRacehorseExternalLinks,
	TRacehorseExternalOther,
	TRacehorseInfoBox,
	TRacehorseInfoBoxImage,
	TRacehorseInfoBoxNames,
	TRacehorseMayorWin,
	TRacehorseOwner,
	TRacehorseProfileInformation,
	TRacehorseRaceRecord,
	TRacehorseTrainer
} from "../../../types/dataParser/character/irlPage/infobox.js";
import type { Earnings, IrlExternalTypes, IrlHorseProfileInformation, RacehorseInfobox, RacehorseInfoboxImageEntry, RaceRecord } from "../../../types/models/irl_page/racehorse_infobox.js";
import type { BasicImageType } from "../../../types/models/party_dash/party_dash.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseInfobox(infobox: RacehorseInfobox): string {
	const parsedInfobox: TRacehorseInfoBox = {
		id: `racehorse_infobox-${irlPageTables.tables.racehorseInfoBoxes.rows.length}`,
		irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
		umaName: infobox.umaName ?? null,
		title: infobox.title ?? null,
		namesId: null,
		profileId: null,
		externalLinksId: null
	};

	parsedInfobox.namesId = parseNames(infobox.names, parsedInfobox.id);
	const profileId = parseProfile(infobox.profileInformation, parsedInfobox.id);
	parsedInfobox.profileId = profileId;

	if (infobox.profileInformation.race_record) {
		parseRaceRecord(infobox.profileInformation.race_record, profileId);
	}

	if (infobox.profileInformation.earnings) {
		parseEarnings(infobox.profileInformation.earnings, profileId);
	}

	if (infobox.infoboxImages) {
		parseInfoboxImages(infobox.infoboxImages, parsedInfobox.id);
	}

	if (infobox.externalLinks) {
		parsedInfobox.externalLinksId = parseExternal(infobox.externalLinks, parsedInfobox.id);
	}

	if (infobox.profileInformation.owner) {
		parseOwners(infobox.profileInformation.owner, profileId);
	}

	if (infobox.profileInformation.trainer) {
		parseTrainers(infobox.profileInformation.trainer, profileId);
	}

	if (infobox.profileInformation.mayorWins) {
		parseMayorWins(infobox.profileInformation.mayorWins, profileId);
	}

	insertToTable(irlPageTables.tables.racehorseInfoBoxes, parsedInfobox.id, parsedInfobox);

	return parsedInfobox.id;
}

function parseNames(names: RacehorseInfobox["names"], infoboxId: string): string {
	const namesId = `racehorse_infobox_names-${irlPageTables.tables.racehorseInfoBoxNames.rows.length}`;

	const namesRow: TRacehorseInfoBoxNames = {
		id: namesId,
		infoboxId,
		romaji: names?.romaji ?? null,
		kanji: names?.kanji ?? null
	};

	insertToTable(irlPageTables.tables.racehorseInfoBoxNames, namesId, namesRow);

	return namesId;
}

function parseProfile(profileInformation: IrlHorseProfileInformation, infoboxId: string): string {
	const profileId = `racehorse_profile_information-${irlPageTables.tables.racehorseProfileInformations.rows.length}`;
	const silksImageId = parseSilks(profileInformation.silks);

	const profileRow: TRacehorseProfileInformation = {
		id: profileId,
		infoboxId,
		silksImageId,
		birthday: profileInformation.birthday ?? null,
		foaled: profileInformation.foaled ?? null,
		died: profileInformation.died ?? null,
		sire: profileInformation.sire ?? null,
		dam: profileInformation.dam ?? null,
		damsire: profileInformation.damsire ?? null,
		sex: profileInformation.sex ?? null,
		color: profileInformation.color ?? null,
		agency: profileInformation.agency ?? null
	};

	insertToTable(irlPageTables.tables.racehorseProfileInformations, profileId, profileRow);

	return profileId;
}

function parseSilks(silks: BasicImageType | null | undefined): string | null {
	if (!silks) {
		return null;
	}

	return InsertImage(null, silks.name, silks.path, silks.url);
}

function parseRaceRecord(raceRecord: RaceRecord, profileId: string): void {
	const raceRecordRow: TRacehorseRaceRecord = {
		id: `racehorse_race_record-${irlPageTables.tables.racehorseRaceRecords.rows.length}`,
		profileId,
		starts: raceRecord.starts,
		wins: raceRecord.wins,
		places: raceRecord.places,
		shows: raceRecord.shows
	};

	insertToTable(irlPageTables.tables.racehorseRaceRecords, raceRecordRow.id, raceRecordRow);
}

function parseEarnings(earnings: Earnings, profileId: string): void {
	const earningsRow: TRacehorseEarnings = {
		id: `racehorse_earnings-${irlPageTables.tables.racehorseEarnings.rows.length}`,
		profileId,
		amount: earnings.amount,
		currency: earnings.currency
	};

	insertToTable(irlPageTables.tables.racehorseEarnings, earningsRow.id, earningsRow);
}

function parseInfoboxImages(infoboxImages: RacehorseInfoboxImageEntry[], infoboxId: string): void {
	for (const image of infoboxImages) {
		const basicImageId = InsertImage(null, image.name, image.path, image.url);

		const infoboxImage: TRacehorseInfoBoxImage = {
			id: `racehorse_infobox_image-${irlPageTables.tables.racehorseInfoBoxImages.rows.length}`,
			infoboxId,
			basicImageId,
			description: image.description
		};

		insertToTable(irlPageTables.tables.racehorseInfoBoxImages, infoboxImage.id, infoboxImage);
	}
}

function parseExternal(externalLinks: IrlExternalTypes, infoboxId: string): string {
	const externalLinksId = `racehorse_external_links-${irlPageTables.tables.racehorseExternalLinks.rows.length}`;

	const externalRow: TRacehorseExternalLinks = {
		id: externalLinksId,
		infoboxId,
		wikipedia: externalLinks.wikipedia ?? null,
		anilist: externalLinks.anilist ?? null
	};

	insertToTable(irlPageTables.tables.racehorseExternalLinks, externalLinksId, externalRow);

	if (externalLinks.others) {
		for (const url of externalLinks.others) {
			const otherRow: TRacehorseExternalOther = {
				id: `racehorse_external_other-${irlPageTables.tables.racehorseExternalOthers.rows.length}`,
				externalLinksId,
				url
			};

			insertToTable(irlPageTables.tables.racehorseExternalOthers, otherRow.id, otherRow);
		}
	}

	return externalLinksId;
}

function parseOwners(owners: string[], profileId: string): void {
	for (const ownerName of owners) {
		const ownerRow: TRacehorseOwner = {
			id: `racehorse_owner-${irlPageTables.tables.racehorseOwners.rows.length}`,
			profileId,
			name: ownerName
		};

		insertToTable(irlPageTables.tables.racehorseOwners, ownerRow.id, ownerRow);
	}
}

function parseTrainers(trainers: string[], profileId: string): void {
	for (const trainerName of trainers) {
		const trainerRow: TRacehorseTrainer = {
			id: `racehorse_trainer-${irlPageTables.tables.racehorseTrainers.rows.length}`,
			profileId,
			name: trainerName
		};

		insertToTable(irlPageTables.tables.racehorseTrainers, trainerRow.id, trainerRow);
	}
}

function parseMayorWins(mayorWins: string[], profileId: string): void {
	for (const mayorWin of mayorWins) {
		const mayorWinRow: TRacehorseMayorWin = {
			id: `racehorse_mayor_win-${irlPageTables.tables.racehorseMayorWins.rows.length}`,
			profileId,
			name: mayorWin
		};

		insertToTable(irlPageTables.tables.racehorseMayorWins, mayorWinRow.id, mayorWinRow);
	}
}
