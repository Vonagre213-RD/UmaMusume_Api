import type {
	TEventInEveryChapter,
	TPrologueCategory,
	TPrologueDialogue,
	TPrologueStory,
	TPrologueStoryCharacter,
	TPrologueTranscriptEntry,
	TPrologueTranscriptLineBlock,
	TPrologueTranscriptLineCharacter,
	TReward,
	TStory,
	TStoryChapter,
	TStoryChapterCharacter,
	TStoryDialogue,
	TStoryEpisode,
	TStoryTranscriptBlock,
	TStoryTranscriptEntry,
	TStoryTranscriptLineBlock,
	TStoryTranscriptLineCharacter
} from "../../../types/dataParser/partyDash/stories/story.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type StoryTableType = TTablesContainer & {
	tables: {
		stories: TTable<TStory>;
		prologueStories: TTable<TPrologueStory>;
		storyEpisodes: TTable<TStoryEpisode>;
		storyChapters: TTable<TStoryChapter>;
		storyTranscriptBlocks: TTable<TStoryTranscriptBlock>;
		storyTranscriptLineBlocks: TTable<TStoryTranscriptLineBlock>;
		eventsInEveryChapter: TTable<TEventInEveryChapter>;
		rewards: TTable<TReward>;
		prologueTranscriptEntries: TTable<TPrologueTranscriptEntry>;
		prologueStoryCharacters: TTable<TPrologueStoryCharacter>;
		prologueTranscriptLineBlocks: TTable<TPrologueTranscriptLineBlock>;
		prologueCategories: TTable<TPrologueCategory>;
		storyChapterCharacters: TTable<TStoryChapterCharacter>;
		storyTranscriptEntries: TTable<TStoryTranscriptEntry>;
		storyTranscriptLineCharacters: TTable<TStoryTranscriptLineCharacter>;
		prologueDialogues: TTable<TPrologueDialogue>;
		prologueTranscriptLineCharacters: TTable<TPrologueTranscriptLineCharacter>;
		storyDialogues: TTable<TStoryDialogue>;
	};
};

export const storyTables: StoryTableType = {
	sectionName: "partyDash",
	tables: {
		stories: { rows: [], index: new Map(), sqlTableName: "stories", order: 1 },
		prologueStories: { rows: [], index: new Map(), sqlTableName: "prologue_stories", order: 1 },
		storyEpisodes: { rows: [], index: new Map(), sqlTableName: "story_episodes", order: 2 },
		storyChapters: { rows: [], index: new Map(), sqlTableName: "story_chapters", order: 2 },
		storyTranscriptBlocks: { rows: [], index: new Map(), sqlTableName: "story_transcript_blocks", order: 2 },
		storyTranscriptLineBlocks: { rows: [], index: new Map(), sqlTableName: "story_transcript_line_blocks", order: 2 },
		eventsInEveryChapter: { rows: [], index: new Map(), sqlTableName: "events_in_every_chapter", order: 2 },
		rewards: { rows: [], index: new Map(), sqlTableName: "rewards", order: 2 },
		prologueTranscriptEntries: { rows: [], index: new Map(), sqlTableName: "prologue_transcript_entries", order: 2 },
		prologueStoryCharacters: { rows: [], index: new Map(), sqlTableName: "prologue_story_characters", order: 2 },
		prologueTranscriptLineBlocks: { rows: [], index: new Map(), sqlTableName: "prologue_transcript_line_blocks", order: 2 },
		prologueCategories: { rows: [], index: new Map(), sqlTableName: "prologue_categories", order: 2 },
		storyChapterCharacters: { rows: [], index: new Map(), sqlTableName: "story_chapter_characters", order: 3 },
		storyTranscriptEntries: { rows: [], index: new Map(), sqlTableName: "story_transcript_entries", order: 3 },
		storyTranscriptLineCharacters: { rows: [], index: new Map(), sqlTableName: "story_transcript_line_characters", order: 3 },
		prologueDialogues: { rows: [], index: new Map(), sqlTableName: "prologue_dialogues", order: 3 },
		prologueTranscriptLineCharacters: { rows: [], index: new Map(), sqlTableName: "prologue_transcript_line_characters", order: 3 },
		storyDialogues: { rows: [], index: new Map(), sqlTableName: "story_dialogues", order: 4 }
	}
};
