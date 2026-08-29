// one to one (TCharacter)
export type TCharacterInfoBox = {
    id: string;
    characterId: string;
    title: string | null;
    profileId: string | null;
    namesId: string;
    voiceId: string;
};

// one to one (TCharacterInfoBox)
export type TInfoboxNames = {
    id: string;
    english: string | null;
    korean: string | null;
    japanese: string | null;
    romaji: string | null;
    chinese_traditional: string | null;
    kana: string | null;
    chinese_simplified: string | null;
};

// one to one (TCharacterInfoBox)
export type TInfoboxProfile = {
    id: string;
    birthday: string | null;
    dorm: string | null;
    height: number | null;
    threeSizesId: string | null;
    shoeSizeId: string | null;
    roommate: string | null;
    emoji: string | null;
    callsSelf: string | null;
};

// one to many (TInfoboxProfile)
export type TProfileShoeSize = {
    id: string;
    size: number;
};

// one to one (TInfoboxProfile)
export type TThreeSizes = {
    id: string;
    bust: number | null;
    waist: number | null;
    hips: number | null;
};

// many to one (TInfoboxProfile)
export type TProfileImageColor = {
    id: string;
    profileId: string;
    color: string;
};

// many to one (TInfoboxProfile)
export type TProfileSoloSong = {
    id: string;
    profileId: string;
    song: string;
};

// one to one (TCharacterInfoBox)
export type TInfoboxVoice = {
    id: string;
    voiceActor: string | null;
};

// many to one(TCharacterInfoBox) & one to one(TBasicImage)
export type TInfoboxImage = {
    id: string;
    infoboxId: string;
    basicImageId: string;
};
