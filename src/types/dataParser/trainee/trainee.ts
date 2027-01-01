// one to one (TCharacter)
export type TTrainee = {
	id: string;
	characterId: string;
	cardId: number;
	charId: number;
	urlName: string;
	tid: string | null;
	costume: number | null;
	premium: boolean | null;
	previewId: number | null;
	talentGroup: number | null;
	obtained: string | null;
	epithetId: number | null;
	objId: number | null;
	stars: number;
	event: string | null;
	variantName: string;
	traineeName: string;
	portraitImageId: string;
	avatarImageId: string;
};

// one to one (TTrainee)
export type TTraineeEventStatuses = {
	id: string;
	traineeId: string;
	jpStatuses: string; // JSON stringified number[]
	enStatuses: string | null;
	koStatuses: string | null;
	twStatuses: string | null;
};

// one to one (TTrainee)
export type TTraineeRelease = {
	id: string;
	traineeId: string;
	jp: string;
	en: string | null;
	ko: string | null;
	tw: string | null;
};

// one to one (TTrainee)
export type TTraineeNames = {
	id: string;
	traineeId: string;
	enName: string;
	jpName: string;
	koName: string | null;
	twName: string | null;
};

// one to one (TTrainee)
export type TTraineeTitles = {
	id: string;
	traineeId: string;
	enTitle: string;
	enGlTitle: string | null;
	jpTitle: string;
	koTitle: string | null;
	twTitle: string | null;
};

// one to one (TTrainee)
export type TTraineeAptitudes = {
	id: string;
	traineeId: string;
	// surface aptitudes
	turfAptitude: string;
	dirtAptitude: string;
	// distance aptitudes
	sprintAptitude: string;
	mileAptitude: string;
	middleAptitude: string;
	longAptitude: string;
	// strategy aptitudes
	frontAptitude: string;
	paceAptitude: string;
	lateAptitude: string;
	endAptitude: string;
};

// one to one (TTrainee)
export type TTraineeInitialStatsBonus = {
	id: string;
	traineeId: string;
	speed: number;
	stamina: number;
	power: number;
	wit: number;
	guts: number;
};

// many to one (TTrainee)
export type TTraineeInitialStatsByStarLevel = {
	id: string;
	traineeId: string;
	starLevel: number;
	speed: number;
	stamina: number;
	power: number;
	wit: number;
	guts: number;
};

// one to one (TTrainee)
export type TTraineeSkills = {
	id: string;
	traineeId: string;
	awakeningsSkills: string; // JSON stringified number[]
	awakeningsSkillsEn: string | null;
	awakeningsSkillsKo: string | null;
	awakeningsSkillsTw: string | null;
	evolutionSkill: string; // JSON stringified number[]
	uniqueSkills: string; // JSON stringified number[]
	innateSkills: string; // JSON stringified number[]
	eventSkills: string; // JSON stringified number[]
};

// many to one (TTrainee)
export type TTraineeObjective = {
	id: string;
	traineeId: string;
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
	raceIds: string; // JSON stringified number[]
	races: string | null; // JSON stringified RawRace[]
};

// one to one (TTrainee)
export type TTraineeEvolution = {
	id: string;
	traineeId: string;
	cardId: number | null;
	scenarioId: number | null;
	evolutions: string; // JSON stringified RawEvolution[]
};

// many to one (TTrainee)
export type TTraineeTrainingEventSection = {
	id: string;
	traineeId: string;
	name: string;
};

// many to one (TTraineeTrainingEventSection)
export type TTraineeTrainingEvent = {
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

// many to one (TTraineeTrainingEvent)
export type TTraineeTrainingEventChoice = {
	id: string;
	trainingEventId: string;
	rawChoiceId: number;
	choiceIndex: number;
	optionText: string;
};

// many to one (TTraineeTrainingEventChoice)
export type TTraineeTrainingEventReward = {
	id: string;
	eventChoiceId: string;
	type: string | null;
	value: string | null;
	skillId: number | null;
	targetCardId: number | null;
	rawRewardId: number | null;
};

