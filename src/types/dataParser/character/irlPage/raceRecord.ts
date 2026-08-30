// many to one(TIrlPage)
export type TRaceRecordEntry = {
    id: string;
    irlPageId: string;
    date: string;
    raceCourse: string;
    race: string;
    grade: string;
    distance: number;
    trackType: "Turf" | "Dirt";
    gate: number;
    odds: number;
    fav: number;
    fin: number;
    time: string;
    margin: number;
    jockey: string;
    winnerRunnerUp: string;
};

// many to many(TRaceRecordEntry, TCharacter)
export type TRaceRecordEntry_Character = {
    id: string;
    racingRecordId: string;
    characterId: string;
};
