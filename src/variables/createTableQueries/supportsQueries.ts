export const supportsQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS supports (
        id TEXT PRIMARY KEY,
        "supportId" REAL NOT NULL,
        "charId" REAL NOT NULL,
        "tid" TEXT NOT NULL,
        "portraitImageId" TEXT NOT NULL,
        "fullPortraitImageId" TEXT NOT NULL,
        "rarity" TEXT NOT NULL,
        "type" TEXT NOT NULL,
        "obtainedMethod" TEXT NOT NULL,
        "uniqueDescription" TEXT,
        "uniqueLevel" REAL,
        "uniqueEffects" TEXT,
        "rareStuff" TEXT NOT NULL,
        "character" TEXT NOT NULL,
        "cardIdentificator" TEXT NOT NULL,
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("fullPortraitImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_names (
        id TEXT PRIMARY KEY,
        "supportId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "jp" TEXT NOT NULL,
        "ko" TEXT NOT NULL,
        "tw" TEXT NOT NULL,
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_titles (
        id TEXT PRIMARY KEY,
        "supportId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "jp" TEXT NOT NULL,
        "ko" TEXT NOT NULL,
        "tw" TEXT NOT NULL,
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_release_dates (
        id TEXT PRIMARY KEY,
        "supportId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "jp" TEXT NOT NULL,
        "ko" TEXT NOT NULL,
        "tw" TEXT NOT NULL,
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_effect_levels (
        id TEXT PRIMARY KEY,
        "supportId" TEXT NOT NULL,
        "level" REAL NOT NULL,
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_stat_gain_blocks (
        id TEXT PRIMARY KEY,
        "supportId" TEXT NOT NULL,
        "unlocksAt" REAL NOT NULL,
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_event_sections (
        id TEXT PRIMARY KEY,
        "supportId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_hint_skills (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "supportId" TEXT NOT NULL,
        FOREIGN KEY ("skillId") REFERENCES skills(id),
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_event_skills (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "supportId" TEXT NOT NULL,
        FOREIGN KEY ("skillId") REFERENCES skills(id),
        FOREIGN KEY ("supportId") REFERENCES supports(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_effects (
        id TEXT PRIMARY KEY,
        "effectLevelId" TEXT NOT NULL,
        "effectId" REAL NOT NULL,
        "unlockedAt" REAL NOT NULL,
        "name" TEXT NOT NULL,
        "enName" TEXT NOT NULL,
        "enEonName" TEXT NOT NULL,
        "jpName" TEXT NOT NULL,
        "koName" TEXT NOT NULL,
        "twName" TEXT NOT NULL,
        "enDescription" TEXT NOT NULL,
        "enEonDescription" TEXT NOT NULL,
        "jpDescription" TEXT NOT NULL,
        "koDescription" TEXT NOT NULL,
        "twDescription" TEXT NOT NULL,
        "value" REAL NOT NULL,
        "symbol" TEXT,
        "calc" TEXT,
        "inactive" TEXT NOT NULL,
        "noValue" TEXT NOT NULL,
        "note" TEXT NOT NULL,
        FOREIGN KEY ("effectLevelId") REFERENCES support_effect_levels(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_stat_gains (
        id TEXT PRIMARY KEY,
        "statGainBlockId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "statValues" TEXT NOT NULL,
        FOREIGN KEY ("statGainBlockId") REFERENCES support_stat_gain_blocks(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_events (
        id TEXT PRIMARY KEY,
        "eventSectionId" TEXT NOT NULL,
        "eventId" REAL NOT NULL,
        "rawEventId" REAL NOT NULL,
        "storyId" REAL NOT NULL,
        "jaName" TEXT NOT NULL,
        "enName" TEXT,
        "koName" TEXT,
        "zhTwName" TEXT,
        "hasChoices" TEXT NOT NULL,
        "flags" TEXT NOT NULL,
        FOREIGN KEY ("eventSectionId") REFERENCES support_event_sections(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_event_choices (
        id TEXT PRIMARY KEY,
        "supportEventId" TEXT NOT NULL,
        "rawChoiceId" REAL NOT NULL,
        "choiceIndex" REAL NOT NULL,
        "optionText" TEXT NOT NULL,
        FOREIGN KEY ("supportEventId") REFERENCES support_events(id)
    )`,
    `CREATE TABLE IF NOT EXISTS support_event_rewards (
        id TEXT PRIMARY KEY,
        "eventChoiceId" TEXT NOT NULL,
        "type" TEXT,
        "value" TEXT,
        "skillId" REAL,
        "targetCardId" REAL,
        "rawRewardId" REAL,
        FOREIGN KEY ("eventChoiceId") REFERENCES support_event_choices(id)
    )`
];

export const supportsQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_supports_portraitImageId ON supports ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_supports_fullPortraitImageId ON supports ("fullPortraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_names_supportId ON support_names ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_titles_supportId ON support_titles ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_release_dates_supportId ON support_release_dates ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_effect_levels_supportId ON support_effect_levels ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_stat_gain_blocks_supportId ON support_stat_gain_blocks ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_event_sections_supportId ON support_event_sections ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_hint_skills_skillId ON support_hint_skills ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_hint_skills_supportId ON support_hint_skills ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_event_skills_skillId ON support_event_skills ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_event_skills_supportId ON support_event_skills ("supportId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_effects_effectLevelId ON support_effects ("effectLevelId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_stat_gains_statGainBlockId ON support_stat_gains ("statGainBlockId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_events_eventSectionId ON support_events ("eventSectionId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_event_choices_supportEventId ON support_event_choices ("supportEventId")`,
    `CREATE INDEX IF NOT EXISTS idx_support_event_rewards_eventChoiceId ON support_event_rewards ("eventChoiceId")`
];
