export const partyDashMainPageQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS party_dashes (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "prologueStoryId" TEXT,
        FOREIGN KEY ("mainPageId") REFERENCES party_dash_main_pages(id),
        FOREIGN KEY ("prologueStoryId") REFERENCES prologue_stories(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_main_pages (
        id TEXT PRIMARY KEY,
        "partyDashId" TEXT NOT NULL,
        "introduction" TEXT,
        "about" TEXT,
        "gamePictureId" TEXT,
        "infoboxId" TEXT,
        FOREIGN KEY ("partyDashId") REFERENCES party_dashes(id),
        FOREIGN KEY ("gamePictureId") REFERENCES basic_images(id),
        FOREIGN KEY ("infoboxId") REFERENCES party_dash_info_boxes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_info_boxes (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "title" TEXT,
        "namesId" TEXT,
        "gameInformationId" TEXT,
        FOREIGN KEY ("mainPageId") REFERENCES party_dash_main_pages(id),
        FOREIGN KEY ("namesId") REFERENCES party_dash_info_box_names(id),
        FOREIGN KEY ("gameInformationId") REFERENCES party_dash_game_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_trivia_entries (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "triviaEntryId" TEXT,
        FOREIGN KEY ("mainPageId") REFERENCES party_dash_main_pages(id),
        FOREIGN KEY ("triviaEntryId") REFERENCES party_dash_trivia_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_info_box_names (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "english" TEXT,
        "kanji" TEXT,
        "romaji" TEXT,
        "chinese_traditional" TEXT,
        FOREIGN KEY ("infoboxId") REFERENCES party_dash_info_boxes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_game_informations (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "publisher" TEXT,
        "release" TEXT,
        "engine" TEXT,
        FOREIGN KEY ("infoboxId") REFERENCES party_dash_info_boxes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_info_box_images (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "basicImageId" TEXT NOT NULL,
        FOREIGN KEY ("infoboxId") REFERENCES party_dash_info_boxes(id),
        FOREIGN KEY ("basicImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_developers (
        id TEXT PRIMARY KEY,
        "gameInformationId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("gameInformationId") REFERENCES party_dash_game_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS party_dash_platforms (
        id TEXT PRIMARY KEY,
        "gameInformationId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("gameInformationId") REFERENCES party_dash_game_informations(id)
    )`
];

export const partyDashMainPageQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_party_dashes_mainPageId ON party_dashes ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dashes_prologueStoryId ON party_dashes ("prologueStoryId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_main_pages_partyDashId ON party_dash_main_pages ("partyDashId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_main_pages_gamePictureId ON party_dash_main_pages ("gamePictureId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_main_pages_infoboxId ON party_dash_main_pages ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_info_boxes_mainPageId ON party_dash_info_boxes ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_info_boxes_namesId ON party_dash_info_boxes ("namesId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_info_boxes_gameInformationId ON party_dash_info_boxes ("gameInformationId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_trivia_entries_mainPageId ON party_dash_trivia_entries ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_trivia_entries_triviaEntryId ON party_dash_trivia_entries ("triviaEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_info_box_names_infoboxId ON party_dash_info_box_names ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_game_informations_infoboxId ON party_dash_game_informations ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_info_box_images_infoboxId ON party_dash_info_box_images ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_info_box_images_basicImageId ON party_dash_info_box_images ("basicImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_developers_gameInformationId ON party_dash_developers ("gameInformationId")`,
    `CREATE INDEX IF NOT EXISTS idx_party_dash_platforms_gameInformationId ON party_dash_platforms ("gameInformationId")`
];
