// many to one(TMainPage)
export type TMediaAppearanceEntry = {
    id: string;
    mainPageId: string;
    media: string;
};

// many to one(TMediaAppearanceEntry)
export type TMediaAppearanceParagraph = {
    id: string;
    mediaAppearanceEntryId: string;
    text: string;
};
