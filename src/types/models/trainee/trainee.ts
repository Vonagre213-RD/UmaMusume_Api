import type { TriviaEntry } from "../character.js";
import type { BasicImageType, StatRanks, UmaStat } from "../party_dash/shared_types.js";

export type Trainee = TraineeBasicData & {
    stars: number;
    aptitudes: AptitudesTable;
    initialStatsAndBoons: InitialStatsBoonsTable;
    levelsAndSkills: LevelAndSkillEntry[];
    HowToUnlockSection?: HowToUnlockSection;
    uniqueSkillName: string
};

export type HowToUnlockSection = {
    instructions: TriviaEntry[];
    tazunaTip: string;
};

export type AptitudesTable = {
    tracks: {
        turf: AptitudeEntry;
        dirt: AptitudeEntry;
        [key: string]: AptitudeEntry;
    };
    distances: {
        long: AptitudeEntry;
        middle: AptitudeEntry;
        mile: AptitudeEntry;
        sprint: AptitudeEntry;
        [key: string]: AptitudeEntry;
    };
    runningStyles: {
        end: AptitudeEntry;
        late: AptitudeEntry;
        pace: AptitudeEntry;
        front: AptitudeEntry;
        [key: string]: AptitudeEntry;
    };
    [key: string]: Record<string, AptitudeEntry>;
};

export type InitialStatsBoonsTable = {
    stats: { starLevel: number & InitialStatsBoonsEntry }[];
    bonuses: {
        speed: number;
        stamina: number;
        power: number;
        wit: number;
        guts: number;
    };
};

export type AptitudeEntry = {
    icon: BasicImageType | null;
    rank: StatRanks;
};

export type InitialStatsBoonsEntry = {
    speed: number;
    stamina: number;
    power: number;
    wit: number;
    guts: number;
};

export type LevelAndSkillEntry = {
    level: number;
    skills: {
        icon: BasicImageType;
        name: string;
    }[];
    evolutions:
    | {
        icon: BasicImageType;
        name: string;
    }[]
    | null;
};

export type TemporallevelAndSkillEntry = {
    level: string;
    skills: {
        image: BasicImageType;
        text: string;
    }[];
    evolutions:
    | {
        image: BasicImageType;
        text: string;
    }[]
    | null;
};

export interface TraineeBasicData {
    stars: number;
    names: {
        english: string | null;
        japanese: string | null;
        englishTitle: string | null;
        japaneseTitle: string | null;
    };
    globalReleaseDate: string | null;
    japanReleaseDate: string | null;
}
export function createTraineeBasicDataPlaceholder(): TraineeBasicData {
    return {
        stars: 0,
        names: {
            english: null,
            japanese: null,
            englishTitle: null,
            japaneseTitle: null
        },
        globalReleaseDate: null,
        japanReleaseDate: null
    };
}

export function createAptitudesTablePlaceholder(): AptitudesTable {
    const defaultEntry: AptitudeEntry = {
        icon: null,
        rank: "G"
    };

    return {
        tracks: {
            turf: { ...defaultEntry },
            dirt: { ...defaultEntry }
        },
        distances: {
            sprint: { ...defaultEntry },
            mile: { ...defaultEntry },
            middle: { ...defaultEntry },
            long: { ...defaultEntry }
        },
        runningStyles: {
            front: { ...defaultEntry },
            pace: { ...defaultEntry },
            late: { ...defaultEntry },
            end: { ...defaultEntry }
        }
    };
}
