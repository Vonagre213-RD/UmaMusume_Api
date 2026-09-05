import type { TEventInEveryChapter, TReward, TStory, TStoryChapter, TStoryChapterCharacter, TStoryDialogue, TStoryEpisode, TStoryPrologueCharacter, TStoryTranscript, TStoryTranscriptEntry, TStoryTranscriptLine, TStoryTranscriptLineCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { TTable } from "../../character/mainPage/tables.js";

export interface IStoryTables {
	stories: TTable<TStory>;
	storyTranscripts: TTable<TStoryTranscript>;
	storyTranscriptEntries: TTable<TStoryTranscriptEntry>;
	storyDialogues: TTable<TStoryDialogue>;
	storyTranscriptLines: TTable<TStoryTranscriptLine>;
	storyTranscriptLineCharacters: TTable<TStoryTranscriptLineCharacter>;
	storyEpisodes: TTable<TStoryEpisode>;
	storyChapters: TTable<TStoryChapter>;
	storyChapterCharacters: TTable<TStoryChapterCharacter>;
	storyPrologueCharacters: TTable<TStoryPrologueCharacter>;
	eventsInEveryChapter: TTable<TEventInEveryChapter>;
	rewards: TTable<TReward>;
}

export const storyTables: IStoryTables = {
	stories: { rows: [], index: new Map() },
	storyTranscripts: { rows: [], index: new Map() },
	storyTranscriptEntries: { rows: [], index: new Map() },
	storyDialogues: { rows: [], index: new Map() },
	storyTranscriptLines: { rows: [], index: new Map() },
	storyTranscriptLineCharacters: { rows: [], index: new Map() },
	storyEpisodes: { rows: [], index: new Map() },
	storyChapters: { rows: [], index: new Map() },
	storyChapterCharacters: { rows: [], index: new Map() },
	storyPrologueCharacters: { rows: [], index: new Map() },
	eventsInEveryChapter: { rows: [], index: new Map() },
	rewards: { rows: [], index: new Map() }
};
