import type { RawDomImgData } from "../../../scraper/helpers/get_image.js";
import type { EventsInEveryChapterEntry, RewardsEntry } from "./events.js";
import type { BasicImageType } from "./shared_types.js";

export type Story = {
    storyImage: BasicImageType | null;
    transcript: null | StoryTranscriptBlock[];
    transcriptLines: StoryTranscriptLineBlock[] | null;
    sypnosis: string;
    episodes: Episode[];
    chapters: Chapter[];
    eventsInEveryChapter: EventsInEveryChapterEntry[];
    rewards: RewardsEntry[];
};

export type StoryTranscriptBlock = {
    title: string;
    chapter: number;
    transcript: TranscriptEntry[];
};

export type StoryTranscriptLineBlock = {
    characters: string[];
    amountOfDialogues: number;
};

export type PrologueStory = {
    sypnosis: string;
    transcript: TranscriptEntry[];
    characters: { characterName: string; profileImage: BasicImageType }[];
    lines: {
        characters: string[];
        amountOfDialogues: number;
    }[];
    categories: string[];
};

export type TranscriptEntry = {
    prologueImage: BasicImageType | null;
    dialogues: {
        speaker: null | string;
        dialogue: string;
    }[];
};

export type TranscriptEntryRawExtractedData = {
    prologueImage: RawDomImgData | null;
    dialogues: {
        speaker: null | string;
        dialogue: string;
    }[];
};

export type Episode = {
    episode: number;
    name: string;
    text: string | null;
};

export type Chapter = {
    chapter: number;
    characters: string[];
};
