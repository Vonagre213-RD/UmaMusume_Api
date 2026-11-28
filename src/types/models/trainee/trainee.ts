import type { SupportEventsSection } from "../../supports/support.js";
import type { RawEvolutionEntry } from "../../tempData/rawEvolution.js";
import type { RawRace } from "../../tempData/rawUraObjective.js";
import type { BasicImageType } from "../party_dash/shared_types.js";

export interface Trainee {
	basicInfo: {
		event: string | null;
		variantName: string;
		trainee: string;
		portrait: BasicImageType;
		avatar: BasicImageType;
		stars: number;
	};
	charId?: number | undefined;
	cardId?: number | undefined;
	urlName?: string | undefined;
	tid?: string | undefined;
	costume?: number | undefined;
	premium?: boolean | undefined;
	previewId?: number | undefined;
	talentGroup?: number | undefined;
	obtained?: string | undefined;
	eventStatuses: {
		jp: number[];
		en: number[] | null;
		ko: number[] | null;
		tw: number[] | null;
	};
	release: {
		jp: string;
		en: string | null;
		ko: string | null;
		tw: string | null;
	};
	names: {
		enName: string;
		jpName: string;
		koName: string | null;
		twName: string | null;
	};
	titles: {
		enTitle: string;
		enGlTitle: string | null;
		jpTitle: string;
		koTitle: string | null;
		twTitle: string | null;
	};
	aptitudes: AptitudesTable;
	initialStats: InitialStatsBoonsTable;
	epithet: number | null;
	objId?: number | undefined;
	evolutions?: RawEvolutionEntry | undefined;
	skills: {
		awakeningsSkills: number[];
		awakeningsSkillsEn?: number[] | undefined;
		awakeningsSkillsKo?: number[] | undefined;
		awakeningsSkillsTw?: number[] | undefined;
		evolutionSkill: number[];
		uniqueSkills: number[];
		innateSkills: number[];
		eventSkills: number[];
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

export type Objective = {
	goal: number;
	type: number;
	order: number;
	condValue: number;
	condValue2: number;
	raceChoice: number;
	raceChoiceDetails: number;
	raceType: number;
	targetType: number;
	turn: number;
	raceIds: number[];
	races?: RawRace[] | undefined;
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
