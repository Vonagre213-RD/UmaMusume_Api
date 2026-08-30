// one to one (TIrlPage)
export type TRacehorseInfoBox = {
    id: string;
    umaName: string | null;
    title: string | null;
    namesId: string | null;
    profileId: string | null;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseInfoBoxNames = {
    id: string;
    romaji: string | null;
    kanji: string | null;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseProfileInformation = {
    id: string;
    infoboxId: string;
    silksImageId: string | null;
    birthday: string | null;
    foaled: string | null;
    died: string | null;
    sire: string | null;
    dam: string | null;
    damsire: string | null;
    sex: string | null;
    color: string | null;
    agency: string | null;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseRaceRecord = {
    id: string;
    infoboxId: string;
    starts: number | null;
    wins: number | null;
    places: number | null;
    shows: number | null;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseEarnings = {
    id: string;
    infoboxId: string;
    amount: number | null;
    currency: string | null;
};

// many to one (TRacehorseInfoBox)
export type TRacehorseMayorWin = {
    id: string;
    infoboxId: string;
    name: string;
};

// many to one (TRacehorseInfoBox) and one to one (TBasicImage)
export type TRacehorseInfoBoxImage = {
    id: string;
    infoboxId: string;
    basicImageId: string;
    description: string | null;
};

// many to one (TRacehorseInfoBox)
export type TRacehorseExternal = {
    id: string;
    infoboxId: string;
    wikipedia: string | null;
    anilist: string | null;
};

// many to one (TRacehorseExternal)
export type TRacehorseExternalOther = {
    id: string;
    externalId: string;
    url: string;
};

// one to one (TOwner)
export type TOwner = {
    id: string;
    name: string;
};

// one to one (TTrainer)
export type TTrainer = {
    id: string;
    name: string;
};

// many to many (TRacehorseInfoBox, TOwner)
export type TRacehorseInfoBox_Owner = {
    id: string;
    infoboxId: string;
    ownerId: string;
};

// many to many (TRacehorseInfoBox, TTrainer)
export type TRacehorseInfoBox_Trainer = {
    id: string;
    infoboxId: string;
    trainerId: string;
};
