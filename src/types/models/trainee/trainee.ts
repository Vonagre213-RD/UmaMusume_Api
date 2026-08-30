import type { SupportEventsSection } from "../../supports/support.js";
import type { BasicImageType } from "../party_dash/shared_types.js";

export interface Trainee {
    basicInfo: {
        event: string | null;
        variantName: string;
        trainee: string;
        portrait: BasicImageType;
        stars: number;
    };
    aptitudes: AptitudesTable;
    initialStats: InitialStatsBoonsTable;
    epithet: string;
    skills: {
        awakeningsSkills: AwakeningSkill[];
        evolutionSkill: EvolutionSkill[];
        uniqueSkill: string;
        innateSkills: string[];
        eventSkills: string[];
    };
    objectives: Objective[];
    trainingEvents: SupportEventsSection[];
}

export type AptitudesTable = {
    surface: {
        turf: string;
        dirt: string;
        [key: string]: string;
    };
    distance: {
        long: string;
        middle: string;
        mile: string;
        sprint: string;
        [key: string]: string;
    };
    strategy: {
        end: string;
        late: string;
        pace: string;
        front: string;
        [key: string]: string;
    };
    [key: string]: Record<string, string>;
};

export type InitialStatsBoonsTable = {
    stats: { starLevel: number; stats: InitialStatsBoonsEntry }[];
    bonuses: {
        speed: number;
        stamina: number;
        power: number;
        wit: number;
        guts: number;
    };
};

export type InitialStatsBoonsEntry = {
    speed: number;
    stamina: number;
    power: number;
    wit: number;
    guts: number;
};

export type AwakeningSkill = {
    level: number;
    name: string;
    items: string[];
};

export type EvolutionSkill = {
    conditions: string[];
    evolvesFrom: string;
    skillName: string;
};

export type Objective = {
    goal: string;
    type: string;
    order: number;
};

export function createAptitudesTablePlaceholder(): AptitudesTable {
    return {
        surface: {
            turf: "G",
            dirt: "G"
        },
        distance: {
            sprint: "G",
            mile: "G",
            middle: "G",
            long: "G"
        },
        strategy: {
            front: "G",
            pace: "G",
            late: "G",
            end: "G"
        }
    };
}
