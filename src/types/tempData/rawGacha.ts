export interface RawGachaCharStandard {
	id: number;
	lineup: unknown;
	pickups: unknown;
	rarityOdds?: number[];
	start: number;
	end: number;
}

export interface RawGachaSpecial {
	id: number;
	comment: string;
	lineup: unknown;
	only_once: boolean;
	restriction: string;
	scam_gacha: boolean;
	start: number;
	end: number;
}

export interface RawGachaSupportStandard {
	id: number;
	lineup: unknown;
	pickups: unknown[][];
	start: number;
	end: number;
}

export interface RawGachaCharBanner {
	card_id: number;
	banners: unknown;
}

export interface RawGachaSupportBanner {
	support_id: number;
	banners: unknown;
}

export interface RawGachaYearsByServer {
	en: number[];
	ja: number[];
	ko: number[];
	zh_tw: number[];
}
