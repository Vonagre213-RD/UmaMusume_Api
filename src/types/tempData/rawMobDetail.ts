export interface RawMobDetail {
	mob_id: number;
	appearances: unknown[];
	career: unknown[];
	career_rivals: unknown[];
	daily: unknown[];
	legend: unknown[];
	main_story: unknown[];
	masters?: unknown[];
	story_live?: unknown[];
}

export type RawMobDetailsById = Record<string, RawMobDetail>;

export interface RawMobSkill {
	id: number;
	iconid: number;
	enname: string;
	jpname: string;
	name_en: string;
	name_ko: string;
	name_tw: string;
}
