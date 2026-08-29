// one to one(TBiography)
export type TIntroduction = {
    id: string;
    franchise: string;
};

// many to one(TIntroduction)
export type TIntroductionDescriptionParagraph = {
    id: string;
    introductionId: string;
    text: string;
};
