// one to one (TBasicImage)
export type TStory = {
    id: string;
    storyImageId: string | null;
    sypnosis: string;
};

// many to one (TStory)
export type TStoryTranscript = {
    id: string;
    storyId: string;
    title: string;
    chapter: number;
};

// many to one (TStoryTranscript) and one to one (TBasicImage)
export type TStoryTranscriptEntry = {
    id: string;
    transcriptId: string;
    prologueImageId: string | null;
};

// many to one (TStoryTranscriptEntry)
export type TStoryDialogue = {
    id: string;
    transcriptEntryId: string;
    speaker: string | null;
    dialogue: string;
};

// many to one (TStory)
export type TStoryTranscriptLine = {
    id: string;
    storyId: string;
    amountOfDialogues: number;
};

// many to one (TStoryTranscriptLine)
export type TStoryTranscriptLineCharacter = {
    id: string;
    transcriptLineId: string;
    name: string;
};

// many to one (TStory)
export type TStoryEpisode = {
    id: string;
    storyId: string;
    episode: number;
    name: string;
    text: string | null;
};

// many to one (TStory)
export type TStoryChapter = {
    id: string;
    storyId: string;
    chapter: number;
};

// many to one (TStoryChapter)
export type TStoryChapterCharacter = {
    id: string;
    chapterId: string;
    name: string;
};

// many to one (TStory) and one to one (TBasicImage)
export type TStoryPrologueCharacter = {
    id: string;
    storyId: string;
    characterId: string;
    profileImageId: string;
};

// many to one (TStory)
export type TEventInEveryChapter = {
    id: string;
    storyId: string;
    chapter: number;
    event: string;
    characterOfThePlayer: string;
    characterOfTheNPC: string;
    dificulty: string;
};

// many to one (TStory)
export type TReward = {
    id: string;
    storyId: string;
    chapter: number;
    matchCompletion: string;
    storyCompletionFirstTime: string;
    matchCompletionFirstTIme: string;
};
