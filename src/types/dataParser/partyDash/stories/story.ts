// one to one (TPartyDash) — the main story
export type TStory = {
	id: string;
	partyDashId: string;
	storyImageId: string | null; // FK -> TBasicImage
	synopsis: string;
};

// many to one (TStory) — ordered episodes
export type TStoryEpisode = {
	id: string;
	storyId: string;
	episode: number;
	name: string;
	text: string | null;
};

// many to one (TStory) — chapter metadata
export type TStoryChapter = {
	id: string;
	storyId: string;
	chapter: number;
};

// many to one (TStoryChapter) — which characters appear in a chapter
export type TStoryChapterCharacter = {
	id: string;
	chapterId: string;
	characterName: string;
};

// many to one (TStory) — transcript blocks (one per chapter)
export type TStoryTranscriptBlock = {
	id: string;
	storyId: string;
	title: string;
	chapter: number;
};

// many to one (TStoryTranscriptBlock) — individual transcript entries
export type TStoryTranscriptEntry = {
	id: string;
	transcriptBlockId: string;
	prologueImageId: string | null; // FK -> TBasicImage
};

// many to one (TStoryTranscriptEntry) — dialogue lines
export type TStoryDialogue = {
	id: string;
	transcriptEntryId: string;
	speaker: string | null;
	dialogue: string;
};

// many to one (TStory) — transcript line summary (characters + dialogue count)
export type TStoryTranscriptLineBlock = {
	id: string;
	storyId: string;
	amountOfDialogues: number;
};

// many to one (TStoryTranscriptLineBlock)
export type TStoryTranscriptLineCharacter = {
	id: string;
	transcriptLineBlockId: string;
	name: string;
};

// many to one (TStory) — events in every chapter table
export type TEventInEveryChapter = {
	id: string;
	storyId: string;
	chapter: number;
	event: string;
	characterOfThePlayer: string;
	characterOfTheNPC: string;
	difficulty: string;
};

// many to one (TStory) — rewards table per chapter
export type TReward = {
	id: string;
	storyId: string;
	chapter: number;
	matchCompletion: string;
	storyCompletionFirstTime: string;
	matchCompletionFirstTime: string;
};

// one to one (TPartyDash) — the prologue story (separate from main story)
export type TPrologueStory = {
	id: string;
	partyDashId: string;
	synopsis: string;
};

// many to one (TPrologueStory) — prologue transcript entries
export type TPrologueTranscriptEntry = {
	id: string;
	prologueStoryId: string;
	prologueImageId: string | null; // FK -> TBasicImage
};

// many to one (TPrologueTranscriptEntry) — dialogue lines in the prologue
export type TPrologueDialogue = {
	id: string;
	transcriptEntryId: string;
	speaker: string | null;
	dialogue: string;
};

// many to one (TPrologueStory) — which characters appear with their profile image
export type TPrologueStoryCharacter = {
	id: string;
	prologueStoryId: string;
	characterName: string;
	profileImageId: string; // FK -> TBasicImage
};

// many to one (TPrologueStory) — line summary blocks
export type TPrologueTranscriptLineBlock = {
	id: string;
	prologueStoryId: string;
	amountOfDialogues: number;
};

// many to one (TPrologueTranscriptLineBlock)
export type TPrologueTranscriptLineCharacter = {
	id: string;
	transcriptLineBlockId: string;
	name: string;
};

// many to one (TPrologueStory) — categories
export type TPrologueCategory = {
	id: string;
	prologueStoryId: string;
	name: string;
};
