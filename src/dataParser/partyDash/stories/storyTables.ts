import type { TEventInEveryChapter, TReward, TStory, TStoryChapter, TStoryChapterCharacter, TStoryDialogue, TStoryEpisode, TStoryPrologueCharacter, TStoryTranscript, TStoryTranscriptEntry, TStoryTranscriptLine, TStoryTranscriptLineCharacter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { TTable, TTablesContainer } from "../../character/mainPage/tables.js";

export interface IStoryTables extends TTablesContainer {
	tables: {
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
	};
}

export const storyTables: IStoryTables = {
	sectionName: "partyDash",
	tables: {
		stories: { rows: [], index: new Map(), sqlTableName: "stories", order: 0 },
		storyTranscripts: { rows: [], index: new Map(), sqlTableName: "story_transcripts", order: 1 },
		storyTranscriptEntries: { rows: [], index: new Map(), sqlTableName: "story_transcript_entries", order: 2 },
		storyDialogues: { rows: [], index: new Map(), sqlTableName: "story_dialogues", order: 3 },
		storyTranscriptLines: { rows: [], index: new Map(), sqlTableName: "story_transcript_lines", order: 1 },
		storyTranscriptLineCharacters: { rows: [], index: new Map(), sqlTableName: "story_transcript_line_characters", order: 2 },
		storyEpisodes: { rows: [], index: new Map(), sqlTableName: "story_episodes", order: 1 },
		storyChapters: { rows: [], index: new Map(), sqlTableName: "story_chapters", order: 1 },
		storyChapterCharacters: { rows: [], index: new Map(), sqlTableName: "story_chapter_characters", order: 2 },
		storyPrologueCharacters: { rows: [], index: new Map(), sqlTableName: "story_prologue_characters", order: 1 },
		eventsInEveryChapter: { rows: [], index: new Map(), sqlTableName: "events_in_every_chapter", order: 1 },
		rewards: { rows: [], index: new Map(), sqlTableName: "rewards", order: 1 }
	}
};
