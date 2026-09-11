export type RacingCareerMedia = {
    caption: string;
    name: string,
    url: string;
    path: string;
};

export type RacingCareerQuotes = {
    content: string;
    reference: string | null;
};

export type RacingCareerParagraph = {
    title: string;
    paragraphs: string[] | null;
};

export type RacingCareer = {
    paragraphs: RacingCareerParagraph[] | null;
    quotes: RacingCareerQuotes[] | null;
    media: RacingCareerMedia[] | null;
};
