// many to one(TMainPage)
export type TAppearanceParagraph = {
    id: string;
    mainPageId: string;
    text: string;
};

// many to one(TMainPage)
export type TEventAppearances = {
    id: string;
    mainPageId: string;
    text: string;
};
