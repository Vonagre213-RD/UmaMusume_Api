// one to one (TSupportName, TSupportTitle, TSupportReleaseDate, TSupportEffectLevel)
export type TSupport = {
	id: string;
	supportId: number;
	charId: number;
	tid: string;
	portraitImageId: string;
	fullPortraitImageId: string;
	rarity: string;
	type: string;
	obtainedMethod: string;
	uniqueDescription: string | null;
	uniqueLevel: number | null;
	uniqueEffects: string | null;
	rareStuff: string;
	character: string;
	cardIdentificator: string;
};

// one to one (TSupport)
export type TSupportTitle = {
	id: string;
	supportId: string;
	en: string;
	jp: string;
	ko: string;
	tw: string;
};

// one to one (TSupport)
export type TSupportName = {
	id: string;
	supportId: string;
	en: string;
	jp: string;
	ko: string;
	tw: string;
};

// one to one (TSupport)
export type TSupportReleaseDate = {
	id: string;
	supportId: string;
	en: string;
	jp: string;
	ko: string;
	tw: string;
};

// many to one(TSupport), many to one(TSkills)
export type TSupportHintSkill = {
	id: string;
	skillId: string;
	supportId: string;
};

// many to one(TSupport), many to one(TSkills)
export type TSupportEventSkill = {
	id: string;
	skillId: string;
	supportId: string;
};

// many to one (TSupport)
export type TSupportEffectLevel = {
	id: string;
	supportId: string;
	level: number;
};

// many to one (TSupportEffectLevel)
export type TSupportEffect = {
	id: string;
	effectLevelId: string;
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
};

// many to one (TSupport)
export type TSupportStatGainBlock = {
	id: string;
	supportId: string;
	unlocksAt: number;
};

// many to one (TSupportStatGainBlock)
export type TSupportStatGain = {
	id: string;
	statGainBlockId: string;
	name: string;
	statValues: string;
};

// many to one (TSupport)
export type TSupportEventSection = {
	id: string;
	supportId: string;
	name: string;
};

// many to one (TSupportEventSection)
export type TSupportEvent = {
	id: string;
	eventSectionId: string;
	eventId: number;
	rawEventId: number;
	storyId: number;
	jaName: string;
	enName: string | null;
	koName: string | null;
	zhTwName: string | null;
	hasChoices: boolean;
	flags: string;
};

// many to one (TSupportEvent)
export type TSupportEventChoice = {
	id: string;
	supportEventId: string;
	rawChoiceId: number;
	choiceIndex: number;
	optionText: string;
};

// many to one (TSupportEventChoice)
export type TSupportEventReward = {
	id: string;
	eventChoiceId: string;
	type: string | null;
	value: string | null;
	skillId: number | null;
	targetCardId: number | null;
	rawRewardId: number | null;
};
