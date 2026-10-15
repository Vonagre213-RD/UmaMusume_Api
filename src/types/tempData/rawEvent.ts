export interface RawEventChampionsMeeting {
	id: number;
	name: string;
	name_en?: string;
	race: unknown;
	resource_id: number;
	start: number;
	end: number;
}

export interface RawEventLegendRace {
	id?: number;
	name_en: string;
	name_jp: string;
	start: number;
	end: number;
	races: unknown[];
	turn: number;
	distance: number;
	ground: number;
	condition?: number;
	season?: number;
	track?: number;
	weather?: number;
}

export interface RawEventStoryEventsBingo {
	id: number;
	url_name: string;
	bingo: unknown;
}

export interface RawEventStoryEventsReward {
	id: number;
	url_name: string;
	rewards: unknown;
}

export interface RawEventStoryEvent {
	id: number;
	url_name: string;
	name_en: string;
	name_en_old: string;
	name_ja: string;
	name_ko: string;
	name_zh_tw: string;
	banners: unknown;
	bonus_chars: unknown;
	bonus_supports: unknown;
	event_support_ids: number[];
	start_ja: number;
	end_ja: number;
	start_en: number;
	end_en: number;
	start_ko: number;
	end_ko: number;
	start_zh_tw: number;
	end_zh_tw: number;
}
