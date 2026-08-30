export type Horse = {
    name: string;
    country: string;
    sire: Horse | null;
    dam: Horse | null;

    [key: string]: Horse | null | string;
};

export type Pedigree = {
    subject: Horse;
    sire?: Horse;
    dam?: Horse;
};
