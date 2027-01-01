// one to one (TMainPage)
export type TBiography = {
	id: string;
	mainPageId: string;
	quote: string | null;
	introductionId: string | null;
};

// many to one (TBiography) — the background paragraphs array
export type TBiographyBackground = {
	id: string;
	biographyId: string;
	text: string;
};

// one to one (TBiography) — the franchise introduction block
export type TIntroduction = {
	id: string;
	biographyId: string;
	franchise: string;
};

// many to one (TIntroduction) — description paragraphs
export type TIntroductionDescriptionParagraph = {
	id: string;
	introductionId: string;
	text: string;
};

// many to one (TBiography) — wikitable trait rows
export type TWikitableEntry = {
	id: string;
	biographyId: string;
	trait: string;
};

// many to one (TWikitableEntry) — description lines per trait
export type TWikitableDescription = {
	id: string;
	wikitableEntryId: string;
	text: string;
};
