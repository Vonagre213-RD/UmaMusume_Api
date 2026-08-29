// many to one(TMainPage)
export type TNameInOtherLanguage = {
    id: string;
    mainPageId: string;
    language: string;
    name: string;
    meaning: string;
};

// many to one(TNameInOtherLanguage)
export type TNameNote = {
    id: string;
    nameInOtherLanguageId: string;
    note: string;
};
