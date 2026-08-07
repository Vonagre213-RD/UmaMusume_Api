export type InfoboxImageEntry = {

    name: string,
    imageUrl: string,
    imagePath: string,
}

export interface CharacterInfoBox {
    names: InfoboxNames;
    title?: string ;
    profile: InfoboxProfile | null;
    infoboxImages: InfoboxImageEntry[];
    voice: {
        voiceActor: string | null;
    };
    [key: string]: any;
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
    [key: string]: any;
};

export type InfoboxNames = {
    english?: string;
    korean?: string ;
    japanese?: string ;
    romaji?: string ;
    chinese_traditional?: string ;
    kana?: string 
    chinese_simplified?: string;
    [key: string]: any;
};

export interface ThreeSizes {
    bust: number | null;
    waist: number | null;
    hips: number | null;
}
