// one to one (TPartyDash)
export type TMainPage = {
    id: string;
    introduction: string | null;
    about: string | null;
    gamePictureId: string | null;
    infoboxId: string | null;
};

// one to one (TMainPage)
export type TPartyDashInfoBox = {
    id: string;
    mainPageId: string;
    title: string | null;
    namesId: string | null;
    gameInformationId: string | null;
};

// one to one (TPartyDashInfoBox)
export type TPartyDashInfoBoxNames = {
    id: string;
    english: string | null;
    kanji: string | null;
    romaji: string | null;
    chinese_traditional: string | null;
};

// one to one (TPartyDashInfoBox)
export type TPartyDashGameInformation = {
    id: string;
    publisher: string | null;
    release: string | null;
    engine: string | null;
};

// many to one (TPartyDashGameInformation)
export type TPartyDashDeveloper = {
    id: string;
    gameInformationId: string;
    name: string;
};

// many to one (TPartyDashGameInformation)
export type TPartyDashPlatform = {
    id: string;
    gameInformationId: string;
    name: string;
};

// many to one (TPartyDashInfoBox) and one to one (TBasicImage)
export type TPartyDashInfoBoxImage = {
    id: string;
    infoboxId: string;
    basicImageId: string;
};
