// one to one (TIrlPage)
export type TRacingCareer = {
	id: string;
	irlPageId: string;
};

// many to one (TRacingCareer) — narrative paragraph blocks
export type TRacingCareerParagraph = {
	id: string;
	racingCareerId: string;
	title: string;
};

// many to one (TRacingCareerParagraph) — individual paragraph lines
export type TRacingCareerParagraphLine = {
	id: string;
	paragraphId: string;
	content: string;
};

// many to one (TRacingCareer) — notable quotes
export type TRacingCareerQuote = {
	id: string;
	racingCareerId: string;
	content: string;
	reference: string | null;
};

// many to one (TRacingCareer) — media/images attached to the career section
export type TRacingCareerMedia = {
	id: string;
	racingCareerId: string;
	basicImageId: string; // FK -> TBasicImage
	caption: string;
};
