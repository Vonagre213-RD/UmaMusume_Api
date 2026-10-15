export interface RawSupportCardHints {
	hint_others?: any[];
	hint_skills?: number[];
	[key: string]: any;
}

export interface RawSupportCardUnique {
	effects: number[];
	level: number;
}

export interface RawSupportCard {
	support_id?: number;
	char_id?: number;
	tid?: string;
	char_name?: string;
	name_jp?: string;
	name_ko?: string;
	name_tw?: string;
	name_en_gl?: string;
	title_en?: string;
	title_ja?: string;
	title_ko?: string;
	title_zh_tw?: string;
	url_name?: string;
	type?: string;
	rarity?: number;
	obtained?: string;
	release?: string;
	release_en?: string;
	release_ko?: string;
	release_zh_tw?: string;
	event_skills?: number[];
	event_skills_en?: number[];
	hints?: RawSupportCardHints;
	effects?: number[][];
	rare_stuff?: string[];
	unique?: RawSupportCardUnique;
	unique_desc?: string;
	[key: string]: any;
}
