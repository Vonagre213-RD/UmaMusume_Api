export const characterMainPageQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS songs (
        id TEXT PRIMARY KEY,
        "name" TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS albums (
        id TEXT PRIMARY KEY,
        "name" TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS infobox_names (
        id TEXT PRIMARY KEY,
        "english" TEXT,
        "korean" TEXT,
        "japanese" TEXT,
        "romaji" TEXT,
        "chinese_traditional" TEXT,
        "kana" TEXT,
        "chinese_simplified" TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS infobox_voices (
        id TEXT PRIMARY KEY,
        "voiceActor" TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS three_sizes (
        id TEXT PRIMARY KEY,
        "bust" REAL,
        "waist" REAL,
        "hips" REAL
    )`,
    `CREATE TABLE IF NOT EXISTS profile_shoe_sizes (
        id TEXT PRIMARY KEY,
        "size" REAL NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS infobox_profiles (
        id TEXT PRIMARY KEY,
        "birthday" TEXT,
        "dorm" TEXT,
        "height" REAL,
        "threeSizesId" TEXT,
        "shoeSizeId" TEXT,
        "roommate" TEXT,
        "emoji" TEXT,
        "callsSelf" TEXT,
        FOREIGN KEY ("threeSizesId") REFERENCES three_sizes(id),
        FOREIGN KEY ("shoeSizeId") REFERENCES profile_shoe_sizes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS introductions (
        id TEXT PRIMARY KEY,
        "franchise" TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS main_pages (
        id TEXT PRIMARY KEY,
        "briefIntroduction" TEXT,
        "biographyId" TEXT,
        FOREIGN KEY ("biographyId") REFERENCES biographies(id)
    )`,
    `CREATE TABLE IF NOT EXISTS character_info_boxes (
        id TEXT PRIMARY KEY,
        "characterId" TEXT NOT NULL,
        "title" TEXT,
        "profileId" TEXT,
        "namesId" TEXT NOT NULL,
        "voiceId" TEXT NOT NULL,
        FOREIGN KEY ("characterId") REFERENCES characters(id),
        FOREIGN KEY ("profileId") REFERENCES infobox_profiles(id),
        FOREIGN KEY ("namesId") REFERENCES infobox_names(id),
        FOREIGN KEY ("voiceId") REFERENCES infobox_voices(id)
    )`,
    `CREATE TABLE IF NOT EXISTS song_discography_entries (
        id TEXT PRIMARY KEY,
        "songId" TEXT NOT NULL,
        "type" TEXT NOT NULL,
        FOREIGN KEY ("songId") REFERENCES songs(id)
    )`,
    `CREATE TABLE IF NOT EXISTS album_song_links (
        id TEXT PRIMARY KEY,
        "albumId" TEXT NOT NULL,
        "songId" TEXT NOT NULL,
        FOREIGN KEY ("albumId") REFERENCES albums(id),
        FOREIGN KEY ("songId") REFERENCES songs(id)
    )`,
    `CREATE TABLE IF NOT EXISTS introduction_descriptions (
        id TEXT PRIMARY KEY,
        "introductionId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("introductionId") REFERENCES introductions(id)
    )`,
    `CREATE TABLE IF NOT EXISTS biographies (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "quote" TEXT,
        "introductionId" TEXT,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id),
        FOREIGN KEY ("introductionId") REFERENCES introductions(id)
    )`,
    `CREATE TABLE IF NOT EXISTS appearance_paragraphs (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS event_appearances (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS media_appearance_entries (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "media" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS relationship_entries (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS trivia_entries (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT,
        "description" TEXT NOT NULL,
        "triviaEntryId" TEXT,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id),
        FOREIGN KEY ("triviaEntryId") REFERENCES trivia_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS external_links (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS page_categories (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS student_introductions (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "region" TEXT NOT NULL,
        "videoTitle" TEXT NOT NULL,
        "videoUrl" TEXT NOT NULL,
        "videoPath" TEXT NOT NULL,
        "portraitImageId" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id),
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS names_in_other_languages (
        id TEXT PRIMARY KEY,
        "mainPageId" TEXT NOT NULL,
        "language" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "meaning" TEXT NOT NULL,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS infobox_images (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "basicImageId" TEXT NOT NULL,
        FOREIGN KEY ("infoboxId") REFERENCES character_info_boxes(id),
        FOREIGN KEY ("basicImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS profile_image_colors (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "color" TEXT NOT NULL,
        FOREIGN KEY ("profileId") REFERENCES infobox_profiles(id)
    )`,
    `CREATE TABLE IF NOT EXISTS profile_solo_songs (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "song" TEXT NOT NULL,
        FOREIGN KEY ("profileId") REFERENCES infobox_profiles(id)
    )`,
    `CREATE TABLE IF NOT EXISTS biography_backgrounds (
        id TEXT PRIMARY KEY,
        "biographyId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("biographyId") REFERENCES biographies(id)
    )`,
    `CREATE TABLE IF NOT EXISTS wikitable_entries (
        id TEXT PRIMARY KEY,
        "biographyId" TEXT NOT NULL,
        "trait" TEXT NOT NULL,
        FOREIGN KEY ("biographyId") REFERENCES biographies(id)
    )`,
    `CREATE TABLE IF NOT EXISTS media_appearance_paragraphs (
        id TEXT PRIMARY KEY,
        "mediaAppearanceEntryId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("mediaAppearanceEntryId") REFERENCES media_appearance_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS relationship_entry_characters (
        id TEXT PRIMARY KEY,
        "relationshipEntryId" TEXT NOT NULL,
        "characterName" TEXT NOT NULL,
        FOREIGN KEY ("relationshipEntryId") REFERENCES relationship_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS relationship_facts (
        id TEXT PRIMARY KEY,
        "relationshipEntryId" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "factEntryId" TEXT,
        FOREIGN KEY ("relationshipEntryId") REFERENCES relationship_entries(id),
        FOREIGN KEY ("factEntryId") REFERENCES relationship_facts(id)
    )`,
    `CREATE TABLE IF NOT EXISTS name_notes (
        id TEXT PRIMARY KEY,
        "nameInOtherLanguageId" TEXT NOT NULL,
        "note" TEXT NOT NULL,
        FOREIGN KEY ("nameInOtherLanguageId") REFERENCES names_in_other_languages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS wikitable_descriptions (
        id TEXT PRIMARY KEY,
        "wikitableEntryId" TEXT NOT NULL,
        "text" TEXT NOT NULL,
        FOREIGN KEY ("wikitableEntryId") REFERENCES wikitable_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS relationship_trivia_links (
        id TEXT PRIMARY KEY,
        "triviaEntryId" TEXT NOT NULL,
        "relationshipEntryId" TEXT NOT NULL,
        FOREIGN KEY ("triviaEntryId") REFERENCES trivia_entries(id),
        FOREIGN KEY ("relationshipEntryId") REFERENCES relationship_entries(id)
    )`
];

export const characterMainPageQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_infobox_profiles_threeSizesId ON infobox_profiles ("threeSizesId")`,
    `CREATE INDEX IF NOT EXISTS idx_infobox_profiles_shoeSizeId ON infobox_profiles ("shoeSizeId")`,
    `CREATE INDEX IF NOT EXISTS idx_main_pages_biographyId ON main_pages ("biographyId")`,
    `CREATE INDEX IF NOT EXISTS idx_character_info_boxes_characterId ON character_info_boxes ("characterId")`,
    `CREATE INDEX IF NOT EXISTS idx_character_info_boxes_profileId ON character_info_boxes ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_character_info_boxes_namesId ON character_info_boxes ("namesId")`,
    `CREATE INDEX IF NOT EXISTS idx_character_info_boxes_voiceId ON character_info_boxes ("voiceId")`,
    `CREATE INDEX IF NOT EXISTS idx_song_discography_entries_songId ON song_discography_entries ("songId")`,
    `CREATE INDEX IF NOT EXISTS idx_album_song_links_albumId ON album_song_links ("albumId")`,
    `CREATE INDEX IF NOT EXISTS idx_album_song_links_songId ON album_song_links ("songId")`,
    `CREATE INDEX IF NOT EXISTS idx_introduction_descriptions_introductionId ON introduction_descriptions ("introductionId")`,
    `CREATE INDEX IF NOT EXISTS idx_biographies_mainPageId ON biographies ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_biographies_introductionId ON biographies ("introductionId")`,
    `CREATE INDEX IF NOT EXISTS idx_appearance_paragraphs_mainPageId ON appearance_paragraphs ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_event_appearances_mainPageId ON event_appearances ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_media_appearance_entries_mainPageId ON media_appearance_entries ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_relationship_entries_mainPageId ON relationship_entries ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_trivia_entries_mainPageId ON trivia_entries ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_trivia_entries_triviaEntryId ON trivia_entries ("triviaEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_external_links_mainPageId ON external_links ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_page_categories_mainPageId ON page_categories ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_student_introductions_mainPageId ON student_introductions ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_student_introductions_portraitImageId ON student_introductions ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_names_in_other_languages_mainPageId ON names_in_other_languages ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_infobox_images_infoboxId ON infobox_images ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_infobox_images_basicImageId ON infobox_images ("basicImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_profile_image_colors_profileId ON profile_image_colors ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_profile_solo_songs_profileId ON profile_solo_songs ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_biography_backgrounds_biographyId ON biography_backgrounds ("biographyId")`,
    `CREATE INDEX IF NOT EXISTS idx_wikitable_entries_biographyId ON wikitable_entries ("biographyId")`,
    `CREATE INDEX IF NOT EXISTS idx_media_appearance_paragraphs_mediaAppearanceEntryId ON media_appearance_paragraphs ("mediaAppearanceEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_relationship_entry_characters_relationshipEntryId ON relationship_entry_characters ("relationshipEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_relationship_facts_relationshipEntryId ON relationship_facts ("relationshipEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_relationship_facts_factEntryId ON relationship_facts ("factEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_name_notes_nameInOtherLanguageId ON name_notes ("nameInOtherLanguageId")`,
    `CREATE INDEX IF NOT EXISTS idx_wikitable_descriptions_wikitableEntryId ON wikitable_descriptions ("wikitableEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_relationship_trivia_links_triviaEntryId ON relationship_trivia_links ("triviaEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_relationship_trivia_links_relationshipEntryId ON relationship_trivia_links ("relationshipEntryId")`
];
