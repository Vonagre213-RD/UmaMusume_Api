import type { ApiBasicImage } from "./basicImage.js";
import type { ApiSkill } from "./skill.js";

export type ApiSupport = {
	id: string;
	supportId: number;
	charId: number;
	tid: string;
	rarity: string;
	type: string;
	obtainedMethod: string;
	uniqueDescription: string | null;
	uniqueLevel: number | null;
	uniqueEffects: { type: number; value: number; value_1?: number; value_2?: number; value_3?: number; value_4?: number }[] | null;
	rareStuff: string[];
	character: string;
	cardIdentificator: string;
	fullPortraitImage: ApiBasicImage;
	portraitImage: ApiBasicImage;
	names: ApiSupportName | null;
	titles: ApiSupportTitle | null;
	releaseDates: ApiSupportReleaseDate | null;
	effectLevels: ApiSupportEffectLevel[];
	statGainBlocks: ApiSupportStatGainBlock[];
	eventSections: ApiSupportEventSection[];
	hintSkills: ApiSupportHintSkill[];
	eventSkills: ApiSupportEventSkill[];
};

export type ApiSupportName = {
	id: string;
	en: string;
	jp: string;
	ko: string;
	tw: string;
	support: ApiSupport;
};

export type ApiSupportTitle = {
	id: string;
	en: string;
	jp: string;
	ko: string;
	tw: string;
	support: ApiSupport;
};

export type ApiSupportReleaseDate = {
	id: string;
	en: string;
	jp: string;
	ko: string;
	tw: string;
	support: ApiSupport;
};

export type ApiSupportHintSkill = {
	id: string;
	support: ApiSupport;
	skill: ApiSkill;
};

export type ApiSupportEventSkill = {
	id: string;
	support: ApiSupport;
	skill: ApiSkill;
};

export type ApiSupportEffectLevel = {
	id: string;
	level: number;
	support: ApiSupport;
	supportEffects: ApiSupportEffect[];
};

export type ApiSupportEffect = {
	id: string;
	effectId: number;
	unlockedAt: number;
	name: string;
	enName: string;
	enEonName: string;
	jpName: string;
	koName: string;
	twName: string;
	enDescription: string;
	enEonDescription: string;
	jpDescription: string;
	koDescription: string;
	twDescription: string;
	value: number;
	symbol: string | null;
	calc: string | null;
	inactive: boolean;
	noValue: boolean;
	note: string;
	effectLevel: ApiSupportEffectLevel;
};

export type ApiSupportStatGainBlock = {
	id: string;
	unlocksAt: number;
	support: ApiSupport;
	supportStatGains: ApiSupportStatGain[];
};

export type ApiSupportStatGain = {
	id: string;
	name: string;
	statValues: number[];
	statGainBlock: ApiSupportStatGainBlock;
};

export type ApiSupportEventSection = {
	id: string;
	name: string;
	support: ApiSupport;
	supportEvents: ApiSupportEvent[];
};

export type ApiSupportEvent = {
	id: string;
	eventId: number;
	rawEventId: number;
	storyId: number;
	jaName: string;
	enName: string | null;
	koName: string | null;
	zhTwName: string | null;
	hasChoices: boolean;
	flags: unknown[];
	eventSection: ApiSupportEventSection;
	choices: ApiSupportEventChoice[];
};

export type ApiSupportEventChoice = {
	id: string;
	rawChoiceId: number;
	choiceIndex: number;
	optionText: string;
	supportEvent: ApiSupportEvent;
	supportEventRewards: ApiSupportEventReward[];
};

export type ApiSupportEventReward = {
	id: string;
	type: string | null;
	value: string | null;
	skillId: number | null;
	targetCardId: number | null;
	rawRewardId: number | null;
	eventChoice: ApiSupportEventChoice;
};
