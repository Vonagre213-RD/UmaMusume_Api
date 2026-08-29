import type { BasicImageType } from "../party_dash/shared_types.js";

export interface CharacterInfoBox {
    names: InfoboxNames;
    title?: string;
    profile: InfoboxProfile | null;
    infoboxImages: BasicImageType[];
    voice: {
        voiceActor: string | null;
        [key: string]: string | null;
    };
    [key: string]:
        | string
        | null
        | BasicImageType[]
        | InfoboxNames
        | {
                voiceActor: string | null;
          }
        | InfoboxProfile;
}

export type InfoboxProfile = {
    birthday?: string | null;
    dorm?: string;
    height?: number;
    threeSizes?: ThreeSizes;
    imageColors?: string[];
    shoeSize?: number[];
    roommate?: string;
    emoji?: string;
    callsSelf?: string;
    soloSong?: string[];
    [key: string]: string | null | number | string[] | ThreeSizes | number[];
};

export type InfoboxNames = {
    english?: string;
    korean?: string;
    japanese?: string;
    romaji?: string;
    chinese_traditional?: string;
    kana?: string;
    chinese_simplified?: string;
    [key: string]: string;
};

export interface ThreeSizes {
    bust: number | null;
    waist: number | null;
    hips: number | null;
}
