import type { BasicImageType } from "../party_dash/party_dash.js";

export type RacehorseInfoboxImageEntry = {
    description: string | null;
} & BasicImageType;

export type IrlExternalTypes = {
    wikipedia?: string;
    anilist?: string;
    others?: string[];

    [key: string]: string | string[];
};

export type RaceRecord = {
    starts: number;
    wins: number;
    places: number;
    shows: number;
};

export type Earnings = {
    amount: number;
    currency: string;
};

export interface IrlHorseProfileInformation {
    silks?: BasicImageType | null;
    birthday?: string;
    foaled?: string | null;
    died?: string | null;
    sire?: string | null;
    dam?: string | null;
    damsire?: string | null;
    sex?: "Stallion" | "Mare" | "Gelding" | string;
    color?: string | null;
    owner?: string[] | null;
    trainer?: string[] | null;
    agency?: string;
    race_record?: RaceRecord | null;
    earnings?: Earnings | null;
    mayorWins?: string[] | null;

    [key: string]: unknown;
}

export type RacehorseInfobox = {
    umaName?: string;
    title?: string | null;
    names?: {
        romaji?: string | null;
        kanji?: string | null;
    };
    infoboxImages?: RacehorseInfoboxImageEntry[] | null;

    profileInformation: IrlHorseProfileInformation;
    externalLinks?: IrlExternalTypes;

    [key: string]: unknown;
};
