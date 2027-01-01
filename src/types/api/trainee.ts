import type { ApiBasicImage } from "./basicImage.js";
import type { ApiCharacter } from "./character.js";

export type ApiTrainee = {
	id: string;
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
	avatarImage: ApiBasicImage;
	portraitImage: ApiBasicImage;
	character: ApiCharacter;
	eventStatuses: ApiTraineeEventStatuses | null;
	releases: ApiTraineeRelease | null;
	names: ApiTraineeNames | null;
	titles: ApiTraineeTitles | null;
	aptitudes: ApiTraineeAptitudes | null;
	initialStatsBonuses: ApiTraineeInitialStatsBonus | null;
	initialStatsByStarLevel: ApiTraineeInitialStatsByStarLevel[];
	skills: ApiTraineeSkills | null;
	objectives: ApiTraineeObjective[];
	evolutions: ApiTraineeEvolution | null;
	trainingEventSections: ApiTraineeTrainingEventSection[];
};

export type ApiTraineeEventStatuses = {
	id: string;
	jpStatuses: number[];
	enStatuses: string | null;
	koStatuses: string | null;
	twStatuses: string | null;
	trainee: ApiTrainee;
};

export type ApiTraineeRelease = {
	id: string;
	jp: string;
	en: string | null;
	ko: string | null;
	tw: string | null;
	trainee: ApiTrainee;
};

export type ApiTraineeNames = {
	id: string;
	enName: string;
	jpName: string;
	koName: string | null;
	twName: string | null;
	trainee: ApiTrainee;
};

export type ApiTraineeTitles = {
	id: string;
	enTitle: string;
	enGlTitle: string | null;
	jpTitle: string;
	koTitle: string | null;
	twTitle: string | null;
	trainee: ApiTrainee;
};

export type ApiTraineeAptitudes = {
	id: string;
	turfAptitude: string;
	dirtAptitude: string;
	sprintAptitude: string;
	mileAptitude: string;
	middleAptitude: string;
	longAptitude: string;
	frontAptitude: string;
	paceAptitude: string;
	lateAptitude: string;
	endAptitude: string;
	trainee: ApiTrainee;
};

export type ApiTraineeInitialStatsBonus = {
	id: string;
	speed: number;
	stamina: number;
	power: number;
	wit: number;
	guts: number;
	trainee: ApiTrainee;
};

export type ApiTraineeInitialStatsByStarLevel = {
	id: string;
	starLevel: number;
	speed: number;
	stamina: number;
	power: number;
	wit: number;
	guts: number;
	trainee: ApiTrainee;
};

export type ApiTraineeSkills = {
	id: string;
	awakeningsSkills: number[];
	awakeningsSkillsEn: string | null;
	awakeningsSkillsKo: string | null;
	awakeningsSkillsTw: string | null;
	evolutionSkill: number[];
	uniqueSkills: number[];
	innateSkills: number[];
	eventSkills: number[];
	trainee: ApiTrainee;
};

export type ApiTraineeObjective = {
	id: string;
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
	races: unknown | null;
	trainee: ApiTrainee;
};

export type ApiTraineeEvolution = {
	id: string;
	cardId: number | null;
	scenarioId: number | null;
	evolutions: unknown;
	trainee: ApiTrainee;
};

export type ApiTraineeTrainingEventSection = {
	id: string;
	name: string;
	trainee: ApiTrainee;
	traineeTrainingEvents: ApiTraineeTrainingEvent[];
};

export type ApiTraineeTrainingEvent = {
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
	eventSection: ApiTraineeTrainingEventSection;
	choices: ApiTraineeTrainingEventChoice[];
};

export type ApiTraineeTrainingEventChoice = {
	id: string;
	rawChoiceId: number;
	choiceIndex: number;
	optionText: string;
	trainingEvent: ApiTraineeTrainingEvent;
	traineeTrainingEventRewards: ApiTraineeTrainingEventReward[];
};

export type ApiTraineeTrainingEventReward = {
	id: string;
	type: string | null;
	value: string | null;
	skillId: number | null;
	targetCardId: number | null;
	rawRewardId: number | null;
	eventChoice: ApiTraineeTrainingEventChoice;
};
