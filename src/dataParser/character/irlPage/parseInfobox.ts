import type { Earnings, IrlExternalTypes, IrlHorseProfileInformation, RaceRecord, RacehorseInfobox, RacehorseInfoboxImageEntry } from "../../../types/models/irl_page/racehorse_infobox.js";
import type { BasicImageType } from "../../../types/models/party_dash/party_dash.js";
import type {
    TRacehorseInfoBox,
    TRacehorseInfoBoxNames,
    TRacehorseProfileInformation,
    TRacehorseRaceRecord,
    TRacehorseEarnings,
    TRacehorseMayorWin,
    TRacehorseInfoBoxImage,
    TRacehorseExternal,
    TRacehorseExternalOther,
    TOwner,
    TTrainer,
    TRacehorseInfoBox_Owner,
    TRacehorseInfoBox_Trainer
} from "../../../types/dataParser/character/irlPage/infobox.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import InsertImage from "../../helpers/insertImage.js";

export function parseInfobox(infobox: RacehorseInfobox): string {
    const parsedInfobox: TRacehorseInfoBox = {
        id: `racehorse_infobox-${irlPageTables.racehorseInfoBoxes.rows.length}`,
        umaName: infobox.umaName ?? null,
        title: infobox.title ?? null,
        namesId: null,
        profileId: null
    };

    parsedInfobox.namesId = parseNames(infobox.names);
    parsedInfobox.profileId = parseProfile(infobox.profileInformation, parsedInfobox.id);

    insertToTable(irlPageTables.racehorseInfoBoxes, parsedInfobox.id, parsedInfobox);

    if (infobox.profileInformation.race_record) {
        parseRaceRecord(infobox.profileInformation.race_record, parsedInfobox.id);
    }

    if (infobox.profileInformation.earnings) {
        parseEarnings(infobox.profileInformation.earnings, parsedInfobox.id);
    }

    if (infobox.infoboxImages) {
        parseInfoboxImages(infobox.infoboxImages, parsedInfobox.id);
    }

    if (infobox.externalLinks) {
        parseExternal(infobox.externalLinks, parsedInfobox.id);
    }

    if (infobox.profileInformation.owner) {
        parseOwners(infobox.profileInformation.owner, parsedInfobox.id);
    }

    if (infobox.profileInformation.trainer) {
        parseTrainers(infobox.profileInformation.trainer, parsedInfobox.id);
    }

    if (infobox.profileInformation.mayorWins) {
        parseMayorWins(infobox.profileInformation.mayorWins, parsedInfobox.id);
    }

    return parsedInfobox.id
}

function parseNames(names: RacehorseInfobox["names"]): string {
    const namesId = `racehorse_infobox_names-${irlPageTables.racehorseInfoBoxNames.rows.length}`;

    const namesRow: TRacehorseInfoBoxNames = {
        id: namesId,
        romaji: names?.romaji ?? null,
        kanji: names?.kanji ?? null
    };

    insertToTable(irlPageTables.racehorseInfoBoxNames, namesId, namesRow);

    return namesId;
}

function parseProfile(profileInformation: IrlHorseProfileInformation, infoboxId: string): string {
    const profileId = `racehorse_profile_information-${irlPageTables.racehorseProfileInformations.rows.length}`;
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

    insertToTable(irlPageTables.racehorseProfileInformations, profileId, profileRow);

    return profileId;
}

function parseSilks(silks: BasicImageType | null | undefined): string | null {
    if (!silks) {
        return null;
    }

    return InsertImage(null, silks.name, silks.path, silks.url);
}

function parseRaceRecord(raceRecord: RaceRecord, infoboxId: string): void {
    const raceRecordRow: TRacehorseRaceRecord = {
        id: `racehorse_race_record-${irlPageTables.racehorseRaceRecords.rows.length}`,
        infoboxId,
        starts: raceRecord.starts,
        wins: raceRecord.wins,
        places: raceRecord.places,
        shows: raceRecord.shows
    };

    insertToTable(irlPageTables.racehorseRaceRecords, raceRecordRow.id, raceRecordRow);
}

function parseEarnings(earnings: Earnings, infoboxId: string): void {
    const earningsRow: TRacehorseEarnings = {
        id: `racehorse_earnings-${irlPageTables.racehorseEarnings.rows.length}`,
        infoboxId,
        amount: earnings.amount,
        currency: earnings.currency
    };

    insertToTable(irlPageTables.racehorseEarnings, earningsRow.id, earningsRow);
}

function parseInfoboxImages(infoboxImages: RacehorseInfoboxImageEntry[], infoboxId: string): void {
    for (const image of infoboxImages) {
        const basicImageId = InsertImage(null, image.name, image.path, image.url);

        const infoboxImage: TRacehorseInfoBoxImage = {
            id: `racehorse_infobox_image-${irlPageTables.racehorseInfoBoxImages.rows.length}`,
            infoboxId,
            basicImageId,
            description: image.description
        };

        insertToTable(irlPageTables.racehorseInfoBoxImages, infoboxImage.id, infoboxImage);
    }
}

function parseExternal(externalLinks: IrlExternalTypes, infoboxId: string): void {
    const externalId = `racehorse_external-${irlPageTables.racehorseExternals.rows.length}`;

    const externalRow: TRacehorseExternal = {
        id: externalId,
        infoboxId,
        wikipedia: externalLinks.wikipedia ?? null,
        anilist: externalLinks.anilist ?? null
    };

    insertToTable(irlPageTables.racehorseExternals, externalId, externalRow);

    if (externalLinks.others) {
        for (const url of externalLinks.others) {
            const otherRow: TRacehorseExternalOther = {
                id: `racehorse_external_other-${irlPageTables.racehorseExternalOthers.rows.length}`,
                externalId,
                url
            };

            insertToTable(irlPageTables.racehorseExternalOthers, otherRow.id, otherRow);
        }
    }
}

function parseOwners(owners: string[], infoboxId: string): void {
    for (const ownerName of owners) {
        const ownerRow: TOwner = {
            id: `owner-${irlPageTables.owners.rows.length}`,
            name: ownerName
        };

        const ownerId = insertToTable(irlPageTables.owners, ownerName, ownerRow);

        const ownerLink: TRacehorseInfoBox_Owner = {
            id: `racehorse_infobox_owner-${irlPageTables.racehorseInfoBox_Owners.rows.length}`,
            infoboxId,
            ownerId
        };

        insertToTable(irlPageTables.racehorseInfoBox_Owners, ownerLink.id, ownerLink);
    }
}

function parseTrainers(trainers: string[], infoboxId: string): void {
    for (const trainerName of trainers) {
        const trainerRow: TTrainer = {
            id: `trainer-${irlPageTables.trainers.rows.length}`,
            name: trainerName
        };

        const trainerId = insertToTable(irlPageTables.trainers, trainerName, trainerRow);

        const trainerLink: TRacehorseInfoBox_Trainer = {
            id: `racehorse_infobox_trainer-${irlPageTables.racehorseInfoBox_Trainers.rows.length}`,
            infoboxId,
            trainerId
        };

        insertToTable(irlPageTables.racehorseInfoBox_Trainers, trainerLink.id, trainerLink);
    }
}

function parseMayorWins(mayorWins: string[], infoboxId: string): void {
    for (const mayorWin of mayorWins) {
        const mayorWinRow: TRacehorseMayorWin = {
            id: `racehorse_mayor_win-${irlPageTables.racehorseMayorWins.rows.length}`,
            infoboxId,
            name: mayorWin
        };

        insertToTable(irlPageTables.racehorseMayorWins, mayorWinRow.id, mayorWinRow);
    }
}
