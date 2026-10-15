// one to one (TSlapdashGrandPrix)
export type TSlapdashGrandPrix = {
    id: string;
    introduction: string;
    portraitImageId: string;
    story: string;
    gameplayId: string | null;
    mainEventsId: string | null;
};

// one to one (TSlapdashGrandPrix)
export type TSlapdashGrandPrixGameplay = {
    id: string;
    description: string;
    shufflingModes: string;
    endingRewards: string;
};

// many to one (TSlapdashGrandPrixGameplay)
export type TSlapdashGrandPrixSuccessionOrder = {
    id: string;
    gameplayId: string;
    content: string;
};

// many to one (TSlapdashGrandPrixGameplay)
export type TSlapdashGrandPrixScoringSystem = {
    id: string;
    gameplayId: string;
    placing: number;
    pointsGained: number;
};

// many to one (TSlapdashGrandPrixGameplay)
export type TSlapdashGrandPrixIndividualAward = {
    id: string;
    gameplayId: string;
    award: string;
    pointsGained: string;
};

// one to one (TSlapdashGrandPrix)
export type TMainEvents = {
    id: string;
};

// one to one (TMainEvents)
export type THurtlingHurdles = {
    id: string;
    mainEventsId: string;
    introduction: string;
    description: string;
    iconImageId: string | null;
    portraitImageId: string;
    howToPlayId: string;
    galleryId: string | null;
};

// one to one (TMainEvents)
export type TBlazingBaskets = {
    id: string;
    mainEventsId: string;
    introduction: string;
    description: string;
    iconImageId: string | null;
    portraitImageId: string;
    howToPlayId: string;
    galleryId: string | null;
};

// one to one (TMainEvents)
export type TGourmetGauntlet = {
    id: string;
    mainEventsId: string;
    introduction: string;
    description: string;
    iconImageId: string | null;
    portraitImageId: string;
    howToPlayId: string;
    galleryId: string | null;
};

// one to one (TMainEvents)
export type TDodgeballDemolition = {
    id: string;
    mainEventsId: string;
    introduction: string;
    description: string;
    iconImageId: string | null;
    portraitImageId: string;
    howToPlayId: string;
    galleryId: string | null;
};

// one to one (THurtlingHurdles, TBlazingBaskets, TGourmetGauntlet, TDodgeballDemolition)
export type THowToPlaySection = {
    id: string;
    description: string;
};

// many to one (THowToPlaySection)
export type TInstruction = {
    id: string;
    howToPlayId: string;
    title: string;
    description: string;
};

// many to one (THurtlingHurdles) and one to one (TBasicImage)
export type THurtlingHurdlesItem = {
    id: string;
    hurtlingHurdlesId: string;
    iconImageId: string;
    itemName: string;
    effect: string;
};

// many to one (THurtlingHurdles)
export type THurtlingHurdlesStat = {
    id: string;
    hurtlingHurdlesId: string;
    stat: string;
    effect: string;
};

// many to one (TBlazingBaskets)
export type TBlazingBasketsFieldEffect = {
    id: string;
    blazingBasketsId: string;
    name: string;
    effect: string;
};

// many to one (TBlazingBaskets) and one to one (TBasicImage)
export type TBlazingBasketsBallType = {
    id: string;
    blazingBasketsId: string;
    textureImageId: string;
    ballType: string;
    effect: string;
};

// many to one (TBlazingBaskets)
export type TBlazingBasketsStat = {
    id: string;
    blazingBasketsId: string;
    stat: string;
    effect: string;
};

// many to one (TGourmetGauntlet) and one to one (TBasicImage)
export type TGourmetGauntletSpecialDish = {
    id: string;
    gourmetGauntletId: string;
    iconImageId: string;
    name: string;
    effect: string;
};

// many to one (TGourmetGauntlet)
export type TGourmetGauntletStatsSection = {
    id: string;
    gourmetGauntletId: string;
    title: string;
};

// many to one (TGourmetGauntletStatsSection)
export type TGourmetGauntletStat = {
    id: string;
    statsSectionId: string;
    stat: string;
    effect: string;
};

// many to one (TDodgeballDemolition) and one to one (TBasicImage)
export type TDodgeballDemolitionBallType = {
    id: string;
    dodgeballDemolitionId: string;
    textureImageId: string;
    ballType: string;
    effect: string;
};

// many to one (TDodgeballDemolition)
export type TDodgeballDemolitionStat = {
    id: string;
    dodgeballDemolitionId: string;
    stat: string;
    effect: string;
};

// many to one (gamemode)
export type TMainEventCameo = {
    id: string;
    gamemodeId: string;
    name: string;
};

// one to one (gamemode)
export type TMainEventGallery = {
    id: string;
};

// many to one (TMainEventGallery) and one to one (TBasicImage)
export type TMainEventGalleryImage = {
    id: string;
    galleryId: string;
    basicImageId: string;
};
