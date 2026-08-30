// one to one(TIrlPage)
export type TRacingCareer = {
    id: string;
};

// many to one(TRacingCareer)
export type TRacingCareerParagraph = {
    id: string;
    racingCareerId: string;
    title: string;
};

// many to one(TRacingCareerParagraph)
export type TRacingCareerParagraphLine = {
    id: string;
    paragraphId: string;
    content: string;
};

// many to one(TRacingCareer)
export type TRacingCareerQuote = {
    id: string;
    racingCareerId: string;
    content: string;
    reference: string | null;
};

// many to one(TRacingCareer) and one to one(TBasicImage)
export type TRacingCareerMedia = {
    id: string;
    racingCareerId: string;
    basicImageId: string;
    caption: string;
};
