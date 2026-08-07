import type { BasicMediaData } from "../basic_media_data.js"

export type RacehorseInfoboxImageEntry = {
    type: string,
    description: string | null,
    imageUrl: string,
    imagePath: string,
}

export type IrlExternalTypes = {

    wikipedia?: string
    anilist?: string
    others?: string[]

    [key: string]: string | string[]
}

export interface IrlHorseProfileInformation {
    silks?: BasicMediaData | null;
    birthday?: string,
    foaled?: string | null;
    died?: string | null;
    sire?: string | null;
    dam?: string | null;
    damsire?: string | null;
    sex?: 'Stallion' | 'Mare' | 'Gelding' | string;
    color?: string | null;
    owner?: string[] | null;
    trainer?: string[] | null;
    agency?: string,
    race_record?: {
        starts: number;
        wins: number;
        places: number;
        shows: number;
    } | null;
    earnings?: {
        amount: number;
        currency: string;
    } | null;
    mayorWins?: string[] | null

    [key: string]: any

}

export type RacehorseInfobox = {
    umaName?: string,
    title?: string | null,
    names?: {
        romaji?: string | null;
        kanji?: string | null;
    },
    infoboxImages?: RacehorseInfoboxImageEntry[] | null;

    profileInformation: IrlHorseProfileInformation;
    externalLinks?: IrlExternalTypes

    [key: string]: any
};
