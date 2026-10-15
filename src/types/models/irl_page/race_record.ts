export type RaceRecordEntry = {
    date: string;
    raceCourse: string;
    race: string;
    grade: string | "no graded";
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
    otherUmamusume: string[];

    [key: string]: string | number | string[];
};

export type RawRaceRecord = {
    date: string;
    racecourse: string;
    race: string;
    grade: string;
    distance: string;
    gate: string;
    odds: string;
    "fav.": string;
    "fin.": string;
    time: string;
    margin: string;
    jockey: string;
    "winner(Runner-Up)": string;
    otherUmamusume: string;
[key: string]: string | number | string[];
};

export function createRaceRecordEntryPlaceHolder(): RaceRecordEntry {
    return {
        date: "",
        raceCourse: "",
        race: "",
        grade: "no graded",
        distance: 0,
        trackType: "Turf",
        margin: 0,
        gate: 1,
        odds: 0,
        fav: 0,
        fin: 0,
        time: "",
        jockey: "",
        winnerRunnerUp: "",
        otherUmamusume: []
    };
}
