// root (one per PartyDash entity)
export type TPartyDash = {
	id: string;
	mainPageId: string;
	prologueStoryId: string | null;
};

// one to one (TPartyDash)
export type TPartyDashMainPage = {
	id: string;
	partyDashId: string;
	introduction: string | null;
	about: string | null;
	gamePictureId: string | null; // FK -> TBasicImage
	infoboxId: string | null;
};

// one to one (TPartyDashMainPage)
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
	infoboxId: string;
	english: string | null;
	kanji: string | null;
	romaji: string | null;
	chinese_traditional: string | null;
};

// one to one (TPartyDashInfoBox)
export type TPartyDashGameInformation = {
	id: string;
	infoboxId: string;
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

// many to one (TPartyDashMainPage) — trivia entries for the main page
export type TPartyDashTriviaEntry = {
	id: string;
	mainPageId: string;
	description: string;
	triviaEntryId: string | null; // parent entry for nested facts
};
