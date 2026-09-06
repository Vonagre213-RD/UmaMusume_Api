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
	stories: { rows: [], index: new Map(), sqlTableName: "stories" },
	storyTranscripts: { rows: [], index: new Map(), sqlTableName: "story_transcripts" },
	storyTranscriptEntries: { rows: [], index: new Map(), sqlTableName: "story_transcript_entries" },
	storyDialogues: { rows: [], index: new Map(), sqlTableName: "story_dialogues" },
	storyTranscriptLines: { rows: [], index: new Map(), sqlTableName: "story_transcript_lines" },
	storyTranscriptLineCharacters: { rows: [], index: new Map(), sqlTableName: "story_transcript_line_characters" },
	storyEpisodes: { rows: [], index: new Map(), sqlTableName: "story_episodes" },
	storyChapters: { rows: [], index: new Map(), sqlTableName: "story_chapters" },
	storyChapterCharacters: { rows: [], index: new Map(), sqlTableName: "story_chapter_characters" },
	storyPrologueCharacters: { rows: [], index: new Map(), sqlTableName: "story_prologue_characters" },
	eventsInEveryChapter: { rows: [], index: new Map(), sqlTableName: "events_in_every_chapter" },
	rewards: { rows: [], index: new Map(), sqlTableName: "rewards" }
};
