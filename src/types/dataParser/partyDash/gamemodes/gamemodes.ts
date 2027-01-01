// one to one (TPartyDash)
export type TSlapdashGrandPrix = {
	id: string;
	partyDashId: string;
	introduction: string;
	portraitImageId: string; // FK -> TBasicImage
	gameplayId: string;
	mainEventsId: string;
};

// many to one (TSlapdashGrandPrix)
export type TSlapdashGrandPrixStoryLine = {
	id: string;
	slapdashGrandPrixId: string;
	content: string;
};

// one to one (TSlapdashGrandPrix)
export type TSlapdashGrandPrixGameplay = {
	id: string;
	slapdashGrandPrixId: string;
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

// one to one (TSlapdashGrandPrix) — groups the four main events
export type TMainEvents = {
	id: string;
	slapdashGrandPrixId: string;
};

// shared: one to one (TBasicMainEvent derived types)
export type THowToPlaySection = {
	id: string;
	eventId: string;
	description: string;
};

// many to one (THowToPlaySection)
export type TInstruction = {
	id: string;
	howToPlayId: string;
	title: string;
	description: string;
};

// shared: one to one (TBasicMainEvent derived types)
export type TMainEventGallery = {
	id: string;
	eventId: string;
};

// many to one (TMainEventGallery) and one to one (TBasicImage)
export type TMainEventGalleryImage = {
	id: string;
	galleryId: string;
	basicImageId: string;
};

// many to one (TBasicMainEvent derived types) — NPC character cameos in a gamemode
export type TMainEventCameo = {
	id: string;
	eventId: string;
	name: string;
};

// ---- Hurtling Hurdles ----

// one to one (TMainEvents)
export type THurtlingHurdles = {
	id: string;
	mainEventsId: string;
	introduction: string;
	description: string;
	iconImageId: string | null; // FK -> TBasicImage
	portraitImageId: string; // FK -> TBasicImage
	howToPlayId: string;
	galleryId: string | null;
};

// many to one (THurtlingHurdles) and one to one (TBasicImage)
export type THurtlingHurdlesItem = {
	id: string;
	hurtlingHurdlesId: string;
	iconImageId: string; // FK -> TBasicImage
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

// ---- Blazing Baskets ----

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
	textureImageId: string; // FK -> TBasicImage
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

// ---- Gourmet Gauntlet ----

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

// ---- Dodgeball Demolition ----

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
