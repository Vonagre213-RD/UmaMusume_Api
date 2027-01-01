import type { ApiBasicImage } from "./basicImage.js";
import type { ApiCharacter } from "./character.js";

export type ApiSlapdashGrandPrix = {
	id: string;
	introduction: string;
	mainEvents: ApiMainEvents;
	gameplay: ApiSlapdashGrandPrixGameplay;
	portraitImage: ApiBasicImage;
	partyDash: ApiPartyDash;
	storyLines: ApiSlapdashGrandPrixStoryLine[];
};

export type ApiSlapdashGrandPrixStoryLine = {
	id: string;
	content: string;
	slapdashGrandPrix: ApiSlapdashGrandPrix;
};

export type ApiSlapdashGrandPrixGameplay = {
	id: string;
	description: string;
	shufflingModes: string;
	endingRewards: string;
	slapdashGrandPrix: ApiSlapdashGrandPrix;
	successionOrders: ApiSlapdashGrandPrixSuccessionOrder[];
	scoringSystems: ApiSlapdashGrandPrixScoringSystem[];
	individualAwards: ApiSlapdashGrandPrixIndividualAward[];
};

export type ApiSlapdashGrandPrixSuccessionOrder = {
	id: string;
	content: string;
	gameplay: ApiSlapdashGrandPrixGameplay;
};

export type ApiSlapdashGrandPrixScoringSystem = {
	id: string;
	placing: number;
	pointsGained: number;
	gameplay: ApiSlapdashGrandPrixGameplay;
};

export type ApiSlapdashGrandPrixIndividualAward = {
	id: string;
	award: string;
	pointsGained: string;
	gameplay: ApiSlapdashGrandPrixGameplay;
};

export type ApiMainEvents = {
	id: string;
	slapdashGrandPrix: ApiSlapdashGrandPrix;
	hurdles: ApiHurtlingHurdles | null;
	baskets: ApiBlazingBaskets | null;
	gauntlet: ApiGourmetGauntlet | null;
	dodgeball: ApiDodgeballDemolition | null;
};

export type ApiHowToPlaySection = {
	id: string;
	eventId: string;
	description: string;
	instructions: ApiInstruction[];
	hurdles: ApiHurtlingHurdles | null;
	baskets: ApiBlazingBaskets | null;
	gauntlet: ApiGourmetGauntlet | null;
	dodgeball: ApiDodgeballDemolition | null;
};

export type ApiInstruction = {
	id: string;
	title: string;
	description: string;
	howToPlay: ApiHowToPlaySection;
};

export type ApiMainEventGallery = {
	id: string;
	eventId: string;
	images: ApiMainEventGalleryImage[];
	hurdles: ApiHurtlingHurdles | null;
	baskets: ApiBlazingBaskets | null;
	gauntlet: ApiGourmetGauntlet | null;
	dodgeball: ApiDodgeballDemolition | null;
};

export type ApiMainEventGalleryImage = {
	id: string;
	basicImage: ApiBasicImage;
	gallery: ApiMainEventGallery;
};

export type ApiMainEventCameo = {
	id: string;
	eventId: string;
	name: string;
};

export type ApiHurtlingHurdles = {
	id: string;
	introduction: string;
	description: string;
	gallery: ApiMainEventGallery | null;
	howToPlay: ApiHowToPlaySection;
	portraitImage: ApiBasicImage;
	iconImage: ApiBasicImage | null;
	mainEvents: ApiMainEvents;
	items: ApiHurtlingHurdlesItem[];
	stats: ApiHurtlingHurdlesStat[];
};

export type ApiHurtlingHurdlesItem = {
	id: string;
	itemName: string;
	effect: string;
	iconImage: ApiBasicImage;
	hurtlingHurdles: ApiHurtlingHurdles;
};

export type ApiHurtlingHurdlesStat = {
	id: string;
	stat: string;
	effect: string;
	hurtlingHurdles: ApiHurtlingHurdles;
};

export type ApiBlazingBaskets = {
	id: string;
	introduction: string;
	description: string;
	gallery: ApiMainEventGallery | null;
	howToPlay: ApiHowToPlaySection;
	portraitImage: ApiBasicImage;
	iconImage: ApiBasicImage | null;
	mainEvents: ApiMainEvents;
	fieldEffects: ApiBlazingBasketsFieldEffect[];
	ballTypes: ApiBlazingBasketsBallType[];
	stats: ApiBlazingBasketsStat[];
};

export type ApiBlazingBasketsFieldEffect = {
	id: string;
	name: string;
	effect: string;
	blazingBaskets: ApiBlazingBaskets;
};

export type ApiBlazingBasketsBallType = {
	id: string;
	ballType: string;
	effect: string;
	textureImage: ApiBasicImage;
	blazingBaskets: ApiBlazingBaskets;
};

export type ApiBlazingBasketsStat = {
	id: string;
	stat: string;
	effect: string;
	blazingBaskets: ApiBlazingBaskets;
};

export type ApiGourmetGauntlet = {
	id: string;
	introduction: string;
	description: string;
	gallery: ApiMainEventGallery | null;
	howToPlay: ApiHowToPlaySection;
	portraitImage: ApiBasicImage;
	iconImage: ApiBasicImage | null;
	mainEvents: ApiMainEvents;
	specialDishes: ApiGourmetGauntletSpecialDish[];
	statsSections: ApiGourmetGauntletStatsSection[];
};

export type ApiGourmetGauntletSpecialDish = {
	id: string;
	name: string;
	effect: string;
	iconImage: ApiBasicImage;
	gourmetGauntlet: ApiGourmetGauntlet;
};

export type ApiGourmetGauntletStatsSection = {
	id: string;
	title: string;
	gourmetGauntlet: ApiGourmetGauntlet;
	gauntletStats: ApiGourmetGauntletStat[];
};

export type ApiGourmetGauntletStat = {
	id: string;
	stat: string;
	effect: string;
	statsSection: ApiGourmetGauntletStatsSection;
};

export type ApiDodgeballDemolition = {
	id: string;
	introduction: string;
	description: string;
	gallery: ApiMainEventGallery | null;
	howToPlay: ApiHowToPlaySection;
	portraitImage: ApiBasicImage;
	iconImage: ApiBasicImage | null;
	mainEvents: ApiMainEvents;
	ballTypes: ApiDodgeballDemolitionBallType[];
	stats: ApiDodgeballDemolitionStat[];
};

export type ApiDodgeballDemolitionBallType = {
	id: string;
	ballType: string;
	effect: string;
	textureImage: ApiBasicImage;
	dodgeballDemolition: ApiDodgeballDemolition;
};

export type ApiDodgeballDemolitionStat = {
	id: string;
	stat: string;
	effect: string;
	dodgeballDemolition: ApiDodgeballDemolition;
};

export type ApiPartyDash = {
	id: string;
	prologueStory: ApiPrologueStory | null;
	mainPage: ApiPartyDashMainPage;
	grandPrixes: ApiSlapdashGrandPrix | null;
	stories: ApiStory | null;
	teams: ApiTeam[];
};

export type ApiPartyDashMainPage = {
	id: string;
	introduction: string | null;
	about: string | null;
	infobox: ApiPartyDashInfoBox | null;
	gamePicture: ApiBasicImage | null;
	partyDash: ApiPartyDash;
	partyDashTriviaEntries: ApiPartyDashTriviaEntry[];
};

export type ApiPartyDashInfoBox = {
	id: string;
	title: string | null;
	gameInformation: ApiPartyDashGameInformation | null;
	names: ApiPartyDashInfoBoxNames | null;
	mainPage: ApiPartyDashMainPage;
	images: ApiPartyDashInfoBoxImage[];
};

export type ApiPartyDashTriviaEntry = {
	id: string;
	description: string;
	triviaEntry: ApiPartyDashTriviaEntry | null;
	mainPage: ApiPartyDashMainPage;
};

export type ApiPartyDashInfoBoxNames = {
	id: string;
	english: string | null;
	kanji: string | null;
	romaji: string | null;
	chinese_traditional: string | null;
	infobox: ApiPartyDashInfoBox;
};

export type ApiPartyDashGameInformation = {
	id: string;
	publisher: string | null;
	release: string | null;
	engine: string | null;
	infobox: ApiPartyDashInfoBox;
	partyDashDevelopers: ApiPartyDashDeveloper[];
	partyDashPlatforms: ApiPartyDashPlatform[];
};

export type ApiPartyDashInfoBoxImage = {
	id: string;
	basicImage: ApiBasicImage;
	infobox: ApiPartyDashInfoBox;
};

export type ApiPartyDashDeveloper = {
	id: string;
	name: string;
	gameInformation: ApiPartyDashGameInformation;
};

export type ApiPartyDashPlatform = {
	id: string;
	name: string;
	gameInformation: ApiPartyDashGameInformation;
};

export type ApiStory = {
	id: string;
	synopsis: string;
	storyImage: ApiBasicImage | null;
	partyDash: ApiPartyDash;
	episodes: ApiStoryEpisode[];
	chapters: ApiStoryChapter[];
	transcriptBlocks: ApiStoryTranscriptBlock[];
	transcriptLineBlocks: ApiStoryTranscriptLineBlock[];
	eventsInEveryChapter: ApiEventInEveryChapter[];
	rewards: ApiReward[];
};

export type ApiPrologueStory = {
	id: string;
	synopsis: string;
	partyDash: ApiPartyDash;
	prologueTranscriptEntries: ApiPrologueTranscriptEntry[];
	characters: ApiPrologueStoryCharacter[];
	prologueTranscriptLineBlocks: ApiPrologueTranscriptLineBlock[];
	prologueCategories: ApiPrologueCategory[];
};

export type ApiStoryEpisode = {
	id: string;
	episode: number;
	name: string;
	text: string | null;
	story: ApiStory;
};

export type ApiStoryChapter = {
	id: string;
	chapter: number;
	story: ApiStory;
	characters: ApiStoryChapterCharacter[];
};

export type ApiStoryTranscriptBlock = {
	id: string;
	title: string;
	chapter: number;
	story: ApiStory;
	storyTranscriptEntries: ApiStoryTranscriptEntry[];
};

export type ApiStoryTranscriptLineBlock = {
	id: string;
	amountOfDialogues: number;
	story: ApiStory;
	storyTranscriptLineCharacters: ApiStoryTranscriptLineCharacter[];
};

export type ApiEventInEveryChapter = {
	id: string;
	chapter: number;
	event: string;
	characterOfThePlayer: string;
	characterOfTheNPC: string;
	difficulty: string;
	story: ApiStory;
};

export type ApiReward = {
	id: string;
	chapter: number;
	matchCompletion: string;
	storyCompletionFirstTime: string;
	matchCompletionFirstTime: string;
	story: ApiStory;
};

export type ApiPrologueTranscriptEntry = {
	id: string;
	prologueImage: ApiBasicImage | null;
	prologueStory: ApiPrologueStory;
	prologueDialogues: ApiPrologueDialogue[];
};

export type ApiPrologueStoryCharacter = {
	id: string;
	characterName: string;
	profileImage: ApiBasicImage;
	prologueStory: ApiPrologueStory;
};

export type ApiPrologueTranscriptLineBlock = {
	id: string;
	amountOfDialogues: number;
	prologueStory: ApiPrologueStory;
	prologueTranscriptLineCharacters: ApiPrologueTranscriptLineCharacter[];
};

export type ApiPrologueCategory = {
	id: string;
	name: string;
	prologueStory: ApiPrologueStory;
};

export type ApiStoryChapterCharacter = {
	id: string;
	characterName: string;
	chapter: ApiStoryChapter;
};

export type ApiStoryTranscriptEntry = {
	id: string;
	prologueImage: ApiBasicImage | null;
	transcriptBlock: ApiStoryTranscriptBlock;
	storyDialogues: ApiStoryDialogue[];
};

export type ApiStoryTranscriptLineCharacter = {
	id: string;
	name: string;
	transcriptLineBlock: ApiStoryTranscriptLineBlock;
};

export type ApiPrologueDialogue = {
	id: string;
	speaker: string | null;
	dialogue: string;
	transcriptEntry: ApiPrologueTranscriptEntry;
};

export type ApiPrologueTranscriptLineCharacter = {
	id: string;
	name: string;
	transcriptLineBlock: ApiPrologueTranscriptLineBlock;
};

export type ApiStoryDialogue = {
	id: string;
	speaker: string | null;
	dialogue: string;
	transcriptEntry: ApiStoryTranscriptEntry;
};

export type ApiTeam = {
	id: string;
	name: string;
	teamStory: string | null;
	description: string;
	partyDash: ApiPartyDash;
	members: ApiTeamMember[];
};

export type ApiTeamMember = {
	id: string;
	name: string;
	biography: string;
	characterSpriteImage: ApiBasicImage;
	team: ApiTeam;
	characters: ApiCharacter[];
	stats: ApiTeamMemberStat[];
	skills: ApiTeamMemberSkill[];
};

export type ApiTeamMemberStat = {
	id: string;
	name: string;
	rank: string;
	statImage: ApiBasicImage;
	teamMember: ApiTeamMember;
};

export type ApiTeamMemberSkill = {
	id: string;
	mainEvent: string;
	name: string;
	type: string | null;
	description: string;
	skillIcon: ApiBasicImage;
	teamMember: ApiTeamMember;
};
