export type CompactRacingRecord = {
    races: number;
    wins: number;
    mayorWin: string | null;
};

export type BreedingRecordEntry = {
    foalNumber: number | null;
    name: string | "Unfertilized" | "Stillborn";
    dateOfBirth: string | null;
    sex: "mare" | "stallion" | null;
    color: string | null;
    sire?: string;
    dam?: string;
    owner: string[] | null;
    trainer: string[] | null;
    raceRecord: CompactRacingRecord | null;
    ref: string[] | null;

    [key: string]: unknown;
};

export interface BreedingRecord {
    description: string | null;
    records: BreedingRecordEntry[];
}

export function createBreedingRecordPlaceholder(): BreedingRecordEntry {
    return {
        foalNumber: null,
        name: "",
        dateOfBirth: null,
        sex: null,
        color: null,
        owner: null,
        trainer: null,
        raceRecord: null,
        ref: null
    };
}
