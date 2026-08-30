// one to one(TIrlPage)
export type TBreedingRecord = {
    id: string;
    description: string | null;
};

// many to one(TBreedingRecord)
export type TBreedingRecordEntry = {
    id: string;
    breedingRecordId: string;
    foalNumber: number | null;
    name: string;
    dateOfBirth: string | null;
    sex: "mare" | "stallion" | null;
    color: string | null;
    sire: string | null;
    dam: string | null;
    races: number;
    wins: number;
    mayorWin: string | null;
};

// many to one(TBreedingRecordEntry)
export type TBreedingRecord_Owner = {
    id: string;
    breedingRecordEntryId: string;
    ownerId: string;
};

// many to one(TBreedingRecordEntry)
export type TBreedingRecord_Trainer = {
    id: string;
    breedingRecordEntryId: string;
    traineerId: string;
};

// many to one(TBreedingRecordEntry)
export type TBreedingRecordReference = {
    id: string;
    breedingRecordEntryId: string;
    ref: string;
};
