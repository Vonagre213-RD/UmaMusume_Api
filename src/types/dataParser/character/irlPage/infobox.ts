// one to one (TIrlPage)
export type TRacehorseInfoBox = {
	id: string;
	irlPageId: string;
	umaName: string | null;
	title: string | null;
	namesId: string | null;
	profileId: string | null;
	externalLinksId: string | null;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseInfoBoxNames = {
	id: string;
	infoboxId: string;
	romaji: string | null;
	kanji: string | null;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseProfileInformation = {
	id: string;
	infoboxId: string;
	silksImageId: string | null; // FK -> TBasicImage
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

// one to one (TRacehorseProfileInformation)
export type TRacehorseRaceRecord = {
	id: string;
	profileId: string;
	starts: number | null;
	wins: number | null;
	places: number | null;
	shows: number | null;
};

// one to one (TRacehorseProfileInformation)
export type TRacehorseEarnings = {
	id: string;
	profileId: string;
	amount: number | null;
	currency: string | null;
};

// many to one (TRacehorseProfileInformation)
export type TRacehorseMayorWin = {
	id: string;
	profileId: string;
	name: string;
};

// many to one (TRacehorseProfileInformation)
export type TRacehorseOwner = {
	id: string;
	profileId: string;
	name: string;
};

// many to one (TRacehorseProfileInformation)
export type TRacehorseTrainer = {
	id: string;
	profileId: string;
	name: string;
};

// one to one (TRacehorseInfoBox)
export type TRacehorseExternalLinks = {
	id: string;
	infoboxId: string;
	wikipedia: string | null;
	anilist: string | null;
};

// many to one (TRacehorseExternalLinks)
export type TRacehorseExternalOther = {
	id: string;
	externalLinksId: string;
	url: string;
};

// many to one (TRacehorseInfoBox) and one to one (TBasicImage)
export type TRacehorseInfoBoxImage = {
	id: string;
	infoboxId: string;
	basicImageId: string;
	description: string | null;
};
