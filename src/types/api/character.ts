import type { ApiTeamMember } from "./partyDash.js";
import type { ApiTrainee } from "./trainee.js";
import type { ApiBasicImage } from "./basicImage.js";

export type ApiCharacter = {
	id: string;
	name: string;
	franchise: string;
	partyDashCharacter: ApiTeamMember | null;
	irlPage: ApiIrlPage | null;
	galleryPage: ApiGalleryPage | null;
	mainPage: ApiMainPage | null;
	infoBoxes: ApiCharacterInfoBox | null;
	trainees: ApiTrainee[];
};

export type ApiGalleryPage = {
	id: string;
	character: ApiCharacter;
	gallerySections: ApiGallerySection[];
};

export type ApiGallerySection = {
	id: string;
	sectionName: string;
	galleryPage: ApiGalleryPage;
	images: ApiGallerySectionImage[];
};

export type ApiGallerySectionImage = {
	id: string;
	basicImage: ApiBasicImage;
	section: ApiGallerySection;
};

export type ApiIrlHorseQuote = {
	id: string;
	quoteHeader: string | null;
	quoteContent: string | null;
	quoteReference: string | null;
	irlPages: ApiIrlPage[];
};

export type ApiHorse = {
	id: string;
	name: string;
	country: string;
	dam: ApiHorse | null;
	sire: ApiHorse | null;
	irlPages: ApiIrlPage[];
};

export type ApiBreedingRecord = {
	id: string;
	description: string | null;
	irlPages: ApiIrlPage[];
	entries: ApiBreedingRecordEntry[];
};

export type ApiIrlPage = {
	id: string;
	introduction: string | null;
	nameOrigin: string | null;
	infobox: ApiRacehorseInfoBox | null;
	breedingRecord: ApiBreedingRecord | null;
	horse: ApiHorse | null;
	racingCareer: ApiRacingCareer | null;
	quote: ApiIrlHorseQuote | null;
	character: ApiCharacter;
	raceRecordEntries: ApiRaceRecordEntry[];
	horseIrlRelationships: ApiHorseIrlRelationship[];
	deathAndRetirements: ApiDeathAndRetirement[];
	retirementAndBreedingCareers: ApiRetirementAndBreedingCareer[];
	retirements: ApiRetirement[];
	backgrounds: ApiBackground[];
	breedingCareers: ApiBreedingCareer[];
	honors: ApiHonor[];
	externalReferences: ApiExternalReference[];
	notes: ApiNote[];
	irlTriviaEntries: ApiIrlTriviaEntry[];
	categories: ApiIrlPageCategory[];
};

export type ApiRacingCareer = {
	id: string;
	irlPage: ApiIrlPage;
	paragraphs: ApiRacingCareerParagraph[];
	quotes: ApiRacingCareerQuote[];
	media: ApiRacingCareerMedia[];
};

export type ApiRaceRecordEntry = {
	id: string;
	date: string;
	raceCourse: string;
	race: string;
	grade: string;
	distance: number;
	trackType: "Turf" | "Dirt";
	gate: number;
	odds: number;
	fav: number;
	fin: number;
	time: string;
	margin: number;
	jockey: string;
	winnerRunnerUp: string;
	irlPage: ApiIrlPage;
	otherUmamusume: ApiRaceRecordEntry_OtherUmamusume[];
};

export type ApiHorseIrlRelationship = {
	id: string;
	type: string;
	irlPage: ApiIrlPage;
	horseRelationshipEntries: ApiHorseRelationshipEntry[];
};

export type ApiDeathAndRetirement = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiRetirementAndBreedingCareer = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiRetirement = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiBackground = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiBreedingCareer = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiHonor = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiExternalReference = {
	id: string;
	content: string;
	irlPage: ApiIrlPage;
};

export type ApiNote = {
	id: string;
	description: string;
	irlPage: ApiIrlPage;
	facts: ApiNoteFact[];
};

export type ApiRacehorseInfoBox = {
	id: string;
	umaName: string | null;
	title: string | null;
	externalLinks: ApiRacehorseExternalLinks | null;
	profile: ApiRacehorseProfileInformation | null;
	names: ApiRacehorseInfoBoxNames | null;
	irlPage: ApiIrlPage;
	images: ApiRacehorseInfoBoxImage[];
};

export type ApiIrlTriviaEntry = {
	id: string;
	description: string;
	triviaEntry: ApiIrlTriviaEntry | null;
	irlPage: ApiIrlPage | null;
};

export type ApiIrlPageCategory = {
	id: string;
	name: string;
	irlPage: ApiIrlPage;
};

export type ApiBreedingRecordEntry = {
	id: string;
	foalNumber: number | null;
	name: string;
	dateOfBirth: string | null;
	sex: "mare" | "stallion" | null;
	color: string | null;
	sire: string | null;
	dam: string | null;
	races: number;
	wins: number;
	mayorWin: string | null;
	breedingRecord: ApiBreedingRecord;
	breedingRecordOwners: ApiBreedingRecord_Owner[];
	breedingRecordTrainers: ApiBreedingRecord_Trainer[];
	breedingRecordReferences: ApiBreedingRecordReference[];
};

export type ApiRacingCareerParagraph = {
	id: string;
	title: string;
	racingCareer: ApiRacingCareer;
	lines: ApiRacingCareerParagraphLine[];
};

export type ApiRacingCareerQuote = {
	id: string;
	content: string;
	reference: string | null;
	racingCareer: ApiRacingCareer;
};

export type ApiRacingCareerMedia = {
	id: string;
	caption: string;
	basicImage: ApiBasicImage;
	racingCareer: ApiRacingCareer;
};

export type ApiRaceRecordEntry_OtherUmamusume = {
	id: string;
	characterName: string;
	raceRecordEntry: ApiRaceRecordEntry;
};

export type ApiHorseRelationshipEntry = {
	id: string;
	name: string;
	relationshipType: string | null;
	parentEntry: ApiHorseRelationshipEntry | null;
	horseRelationship: ApiHorseIrlRelationship;
};

export type ApiNoteFact = {
	id: string;
	content: string;
	note: ApiNote;
};

export type ApiRacehorseInfoBoxNames = {
	id: string;
	romaji: string | null;
	kanji: string | null;
	infobox: ApiRacehorseInfoBox;
};

export type ApiRacehorseInfoBoxImage = {
	id: string;
	description: string | null;
	basicImage: ApiBasicImage;
	infobox: ApiRacehorseInfoBox;
};

export type ApiRacehorseProfileInformation = {
	id: string;
	birthday: string | null;
	foaled: string | null;
	died: string | null;
	sire: string | null;
	dam: string | null;
	damsire: string | null;
	sex: string | null;
	color: string | null;
	agency: string | null;
	silksImage: ApiBasicImage | null;
	infobox: ApiRacehorseInfoBox;
	racehorseRaceRecords: ApiRacehorseRaceRecord | null;
	racehorseEarnings: ApiRacehorseEarnings | null;
	racehorseMayorWins: ApiRacehorseMayorWin[];
	racehorseOwners: ApiRacehorseOwner[];
	racehorseTrainers: ApiRacehorseTrainer[];
};

export type ApiRacehorseExternalLinks = {
	id: string;
	wikipedia: string | null;
	anilist: string | null;
	infobox: ApiRacehorseInfoBox;
	racehorseExternalOthers: ApiRacehorseExternalOther[];
};

export type ApiBreedingRecord_Owner = {
	id: string;
	owner: ApiRacehorseOwner;
	breedingRecordEntry: ApiBreedingRecordEntry;
};

export type ApiBreedingRecord_Trainer = {
	id: string;
	traineer: ApiRacehorseTrainer;
	breedingRecordEntry: ApiBreedingRecordEntry;
};

export type ApiBreedingRecordReference = {
	id: string;
	ref: string;
	breedingRecordEntry: ApiBreedingRecordEntry;
};

export type ApiRacingCareerParagraphLine = {
	id: string;
	content: string;
	paragraph: ApiRacingCareerParagraph;
};

export type ApiRacehorseRaceRecord = {
	id: string;
	starts: number | null;
	wins: number | null;
	places: number | null;
	shows: number | null;
	profile: ApiRacehorseProfileInformation;
};

export type ApiRacehorseEarnings = {
	id: string;
	amount: number | null;
	currency: string | null;
	profile: ApiRacehorseProfileInformation;
};

export type ApiRacehorseMayorWin = {
	id: string;
	name: string;
	profile: ApiRacehorseProfileInformation;
};

export type ApiRacehorseOwner = {
	id: string;
	name: string;
	profile: ApiRacehorseProfileInformation;
	breedingRecordOwners: ApiBreedingRecord_Owner[];
};

export type ApiRacehorseTrainer = {
	id: string;
	name: string;
	profile: ApiRacehorseProfileInformation;
	breedingRecordTrainers: ApiBreedingRecord_Trainer[];
};

export type ApiRacehorseExternalOther = {
	id: string;
	url: string;
	externalLinks: ApiRacehorseExternalLinks;
};

export type ApiSong = {
	id: string;
	name: string;
	discographyEntries: ApiSongDiscographyEntry[];
	albumSongLinks: ApiAlbum_Song[];
};

export type ApiAlbum = {
	id: string;
	name: string;
	songLinks: ApiAlbum_Song[];
};

export type ApiInfoboxNames = {
	id: string;
	english: string | null;
	korean: string | null;
	japanese: string | null;
	romaji: string | null;
	chinese_traditional: string | null;
	kana: string | null;
	chinese_simplified: string | null;
	characterInfoBoxes: ApiCharacterInfoBox[];
};

export type ApiInfoboxVoice = {
	id: string;
	voiceActor: string | null;
	characterInfoBoxes: ApiCharacterInfoBox[];
};

export type ApiThreeSizes = {
	id: string;
	bust: number | null;
	waist: number | null;
	hips: number | null;
	infoboxProfiles: ApiInfoboxProfile[];
};

export type ApiProfileShoeSize = {
	id: string;
	size: number;
	infoboxProfiles: ApiInfoboxProfile[];
};

export type ApiInfoboxProfile = {
	id: string;
	birthday: string | null;
	dorm: string | null;
	height: number | null;
	roommate: string | null;
	emoji: string | null;
	callsSelf: string | null;
	shoeSize: ApiProfileShoeSize | null;
	threeSizes: ApiThreeSizes | null;
	characterInfoBoxes: ApiCharacterInfoBox[];
	profileImageColors: ApiProfileImageColor[];
	profileSoloSongs: ApiProfileSoloSong[];
};

export type ApiMainPage = {
	id: string;
	briefIntroduction: string | null;
	biography: ApiBiography | null;
	characters: ApiCharacter[];
	appearanceParagraphs: ApiAppearanceParagraph[];
	eventAppearances: ApiEventAppearances[];
	mediaAppearanceEntries: ApiMediaAppearanceEntry[];
	relationshipEntries: ApiRelationshipEntry[];
	triviaEntries: ApiTriviaEntry[];
	externalLinks: ApiExternalLinks[];
	pageCategories: ApiPageCategory[];
	studentIntroductions: ApiStudentIntroduction[];
	namesInOtherLanguages: ApiNameInOtherLanguage[];
};

export type ApiCharacterInfoBox = {
	id: string;
	title: string | null;
	voice: ApiInfoboxVoice;
	names: ApiInfoboxNames;
	profile: ApiInfoboxProfile | null;
	character: ApiCharacter;
	infoboxImages: ApiInfoboxImage[];
};

export type ApiSongDiscographyEntry = {
	id: string;
	type: string;
	song: ApiSong;
};

export type ApiAlbum_Song = {
	id: string;
	song: ApiSong;
	album: ApiAlbum;
};

export type ApiBiography = {
	id: string;
	quote: string | null;
	introduction: ApiIntroduction | null;
	mainPage: ApiMainPage;
	backgrounds: ApiBiographyBackground[];
	wikitableEntries: ApiWikitableEntry[];
};

export type ApiAppearanceParagraph = {
	id: string;
	text: string;
	mainPage: ApiMainPage;
};

export type ApiEventAppearances = {
	id: string;
	text: string;
	mainPage: ApiMainPage;
};

export type ApiMediaAppearanceEntry = {
	id: string;
	media: string;
	mainPage: ApiMainPage;
	mediaAppearanceParagraphs: ApiMediaAppearanceParagraph[];
};

export type ApiRelationshipEntry = {
	id: string;
	mainPage: ApiMainPage;
	characters: ApiRelationshipEntryCharacter[];
	relationshipFacts: ApiRelationshipFact[];
	relationshipTriviaLinks: ApiRelationshipTriviaLink[];
};

export type ApiTriviaEntry = {
	id: string;
	description: string;
	triviaEntry: ApiTriviaEntry | null;
	mainPage: ApiMainPage | null;
	relationshipTriviaLinks: ApiRelationshipTriviaLink[];
};

export type ApiExternalLinks = {
	id: string;
	text: string;
	mainPage: ApiMainPage;
};

export type ApiPageCategory = {
	id: string;
	name: string;
	mainPage: ApiMainPage;
};

export type ApiStudentIntroduction = {
	id: string;
	region: string;
	videoTitle: string;
	videoUrl: string;
	videoPath: string;
	portraitImage: ApiBasicImage;
	mainPage: ApiMainPage;
};

export type ApiNameInOtherLanguage = {
	id: string;
	language: string;
	name: string;
	meaning: string;
	mainPage: ApiMainPage;
	nameNotes: ApiNameNote[];
};

export type ApiInfoboxImage = {
	id: string;
	basicImage: ApiBasicImage;
	infobox: ApiCharacterInfoBox;
};

export type ApiProfileImageColor = {
	id: string;
	color: string;
	profile: ApiInfoboxProfile;
};

export type ApiProfileSoloSong = {
	id: string;
	song: string;
	profile: ApiInfoboxProfile;
};

export type ApiBiographyBackground = {
	id: string;
	text: string;
	biography: ApiBiography;
};

export type ApiWikitableEntry = {
	id: string;
	trait: string;
	biography: ApiBiography;
	wikitableDescriptions: ApiWikitableDescription[];
};

export type ApiIntroduction = {
	id: string;
	franchise: string;
	descriptions: ApiIntroductionDescriptionParagraph[];
	biographies: ApiBiography[];
};

export type ApiMediaAppearanceParagraph = {
	id: string;
	text: string;
	mediaAppearanceEntry: ApiMediaAppearanceEntry;
};

export type ApiRelationshipEntryCharacter = {
	id: string;
	characterName: string;
	relationshipEntry: ApiRelationshipEntry;
};

export type ApiRelationshipFact = {
	id: string;
	description: string;
	factEntry: ApiRelationshipFact | null;
	relationshipEntry: ApiRelationshipEntry;
};

export type ApiNameNote = {
	id: string;
	note: string;
	nameInOtherLanguage: ApiNameInOtherLanguage;
};

export type ApiWikitableDescription = {
	id: string;
	text: string;
	wikitableEntry: ApiWikitableEntry;
};

export type ApiIntroductionDescriptionParagraph = {
	id: string;
	text: string;
	introduction: ApiIntroduction;
};

export type ApiRelationshipTriviaLink = {
	id: string;
	relationshipEntry: ApiRelationshipEntry;
	triviaEntry: ApiTriviaEntry;
};
