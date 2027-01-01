export const storyQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS stories (
        id TEXT PRIMARY KEY,
        "partyDashId" TEXT NOT NULL,
        "storyImageId" TEXT,
        "synopsis" TEXT NOT NULL,
        FOREIGN KEY ("partyDashId") REFERENCES party_dashes(id),
        FOREIGN KEY ("storyImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_stories (
        id TEXT PRIMARY KEY,
        "partyDashId" TEXT NOT NULL,
        "synopsis" TEXT NOT NULL,
        FOREIGN KEY ("partyDashId") REFERENCES party_dashes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_episodes (
        id TEXT PRIMARY KEY,
        "storyId" TEXT NOT NULL,
        "episode" REAL NOT NULL,
        "name" TEXT NOT NULL,
        "text" TEXT,
        FOREIGN KEY ("storyId") REFERENCES stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_chapters (
        id TEXT PRIMARY KEY,
        "storyId" TEXT NOT NULL,
        "chapter" REAL NOT NULL,
        FOREIGN KEY ("storyId") REFERENCES stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_transcript_blocks (
        id TEXT PRIMARY KEY,
        "storyId" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        "chapter" REAL NOT NULL,
        FOREIGN KEY ("storyId") REFERENCES stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_transcript_line_blocks (
        id TEXT PRIMARY KEY,
        "storyId" TEXT NOT NULL,
        "amountOfDialogues" REAL NOT NULL,
        FOREIGN KEY ("storyId") REFERENCES stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS events_in_every_chapter (
        id TEXT PRIMARY KEY,
        "storyId" TEXT NOT NULL,
        "chapter" REAL NOT NULL,
        "event" TEXT NOT NULL,
        "characterOfThePlayer" TEXT NOT NULL,
        "characterOfTheNPC" TEXT NOT NULL,
        "difficulty" TEXT NOT NULL,
        FOREIGN KEY ("storyId") REFERENCES stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS rewards (
        id TEXT PRIMARY KEY,
        "storyId" TEXT NOT NULL,
        "chapter" REAL NOT NULL,
        "matchCompletion" TEXT NOT NULL,
        "storyCompletionFirstTime" TEXT NOT NULL,
        "matchCompletionFirstTime" TEXT NOT NULL,
        FOREIGN KEY ("storyId") REFERENCES stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_transcript_entries (
        id TEXT PRIMARY KEY,
        "prologueStoryId" TEXT NOT NULL,
        "prologueImageId" TEXT,
        FOREIGN KEY ("prologueStoryId") REFERENCES prologue_stories(id),
        FOREIGN KEY ("prologueImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_story_characters (
        id TEXT PRIMARY KEY,
        "prologueStoryId" TEXT NOT NULL,
        "characterName" TEXT NOT NULL,
        "profileImageId" TEXT NOT NULL,
        FOREIGN KEY ("prologueStoryId") REFERENCES prologue_stories(id),
        FOREIGN KEY ("profileImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_transcript_line_blocks (
        id TEXT PRIMARY KEY,
        "prologueStoryId" TEXT NOT NULL,
        "amountOfDialogues" REAL NOT NULL,
        FOREIGN KEY ("prologueStoryId") REFERENCES prologue_stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_categories (
        id TEXT PRIMARY KEY,
        "prologueStoryId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("prologueStoryId") REFERENCES prologue_stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_chapter_characters (
        id TEXT PRIMARY KEY,
        "chapterId" TEXT NOT NULL,
        "characterName" TEXT NOT NULL,
        FOREIGN KEY ("chapterId") REFERENCES story_chapters(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_transcript_entries (
        id TEXT PRIMARY KEY,
        "transcriptBlockId" TEXT NOT NULL,
        "prologueImageId" TEXT,
        FOREIGN KEY ("transcriptBlockId") REFERENCES story_transcript_blocks(id),
        FOREIGN KEY ("prologueImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_transcript_line_characters (
        id TEXT PRIMARY KEY,
        "transcriptLineBlockId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("transcriptLineBlockId") REFERENCES story_transcript_line_blocks(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_dialogues (
        id TEXT PRIMARY KEY,
        "transcriptEntryId" TEXT NOT NULL,
        "speaker" TEXT,
        "dialogue" TEXT NOT NULL,
        FOREIGN KEY ("transcriptEntryId") REFERENCES prologue_transcript_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS prologue_transcript_line_characters (
        id TEXT PRIMARY KEY,
        "transcriptLineBlockId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("transcriptLineBlockId") REFERENCES prologue_transcript_line_blocks(id)
    )`,
    `CREATE TABLE IF NOT EXISTS story_dialogues (
        id TEXT PRIMARY KEY,
        "transcriptEntryId" TEXT NOT NULL,
        "speaker" TEXT,
        "dialogue" TEXT NOT NULL,
        FOREIGN KEY ("transcriptEntryId") REFERENCES story_transcript_entries(id)
    )`
];

export const storyQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_stories_partyDashId ON stories ("partyDashId")`,
    `CREATE INDEX IF NOT EXISTS idx_stories_storyImageId ON stories ("storyImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_stories_partyDashId ON prologue_stories ("partyDashId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_episodes_storyId ON story_episodes ("storyId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_chapters_storyId ON story_chapters ("storyId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_transcript_blocks_storyId ON story_transcript_blocks ("storyId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_transcript_line_blocks_storyId ON story_transcript_line_blocks ("storyId")`,
    `CREATE INDEX IF NOT EXISTS idx_events_in_every_chapter_storyId ON events_in_every_chapter ("storyId")`,
    `CREATE INDEX IF NOT EXISTS idx_rewards_storyId ON rewards ("storyId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_transcript_entries_prologueStoryId ON prologue_transcript_entries ("prologueStoryId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_transcript_entries_prologueImageId ON prologue_transcript_entries ("prologueImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_story_characters_prologueStoryId ON prologue_story_characters ("prologueStoryId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_story_characters_profileImageId ON prologue_story_characters ("profileImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_transcript_line_blocks_prologueStoryId ON prologue_transcript_line_blocks ("prologueStoryId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_categories_prologueStoryId ON prologue_categories ("prologueStoryId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_chapter_characters_chapterId ON story_chapter_characters ("chapterId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_transcript_entries_transcriptBlockId ON story_transcript_entries ("transcriptBlockId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_transcript_entries_prologueImageId ON story_transcript_entries ("prologueImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_transcript_line_characters_transcriptLineBlockId ON story_transcript_line_characters ("transcriptLineBlockId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_dialogues_transcriptEntryId ON prologue_dialogues ("transcriptEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_prologue_transcript_line_characters_transcriptLineBlockId ON prologue_transcript_line_characters ("transcriptLineBlockId")`,
    `CREATE INDEX IF NOT EXISTS idx_story_dialogues_transcriptEntryId ON story_dialogues ("transcriptEntryId")`
];
