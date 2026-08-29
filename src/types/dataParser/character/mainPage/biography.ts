// one to one(TMainPage)
export type TBiography = {
    id: string;
    quote: string | null;
    introductionId: string | null;
};

// many to one(TBiography)
export type TBiographyBackground = {
    id: string;
    biographyId: string;
    text: string;
};

// many to one(TBiography)
export type TWikitable_Entry = {
    id: string;
    biographyId: string;
    trait: string;
};

// many to one(TWikitable_Entry)
export type TWikitableDescription = {
    id: string;
    wikitableEntryId: string;
    text: string;
};
