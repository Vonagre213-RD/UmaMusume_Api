export interface RawMissionsEvent {
	eventId: number;
	missions: unknown[];
}

export interface RawMissionsEventDated {
	eventId: number;
	eventEn: string;
	eventOriginal: string;
	missions: unknown[];
	startDate: number;
	endDate: number;
}

export interface RawMissionsStoryEvent {
	storyEventId: number;
	event_id: number;
	missions: unknown[];
}

export interface RawMissionsStoryEvents {
	id: number;
	url_name: string;
	name_en: string;
	name_jp: string;
	name_ko: string;
	name_tw: string;
	banners: unknown;
	bingo: unknown[];
	bonus_chars: unknown[];
	bonus_supports: unknown[];
	rewards: unknown[];
	start: number;
	end: number;
	start_ko: number;
	end_ko: number;
	start_tw: number;
	end_tw: number;
}

export interface RawMissionsStoryEventsAlt {
	storyEventId: number;
	storyEventEn: unknown;
	storyEventOriginal: string;
	banners: unknown;
	bingo: unknown[];
	bonusCharacters: unknown[];
	bonusSupportCards: unknown[];
	pointRewards: unknown[];
	startDate: number;
	endDate: number;
}

export interface RawMissionsSpecialTransferEvent {
	transferEventId: number;
	transfers: unknown[];
}

export interface RawMissionsSpecialTransferSchedule {
	scheduleId: number;
	rotations: unknown[];
	resetTime: string;
	resetWeekday: number;
	startDate: number;
	endDate: number;
}
