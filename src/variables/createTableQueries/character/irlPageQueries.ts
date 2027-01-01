export const irlPageQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS irl_horse_quotes (
        id TEXT PRIMARY KEY,
        "quoteHeader" TEXT,
        "quoteContent" TEXT,
        "quoteReference" TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS horses (
        id TEXT PRIMARY KEY,
        "name" TEXT NOT NULL,
        "country" TEXT NOT NULL,
        "sireId" TEXT,
        "damId" TEXT,
        FOREIGN KEY ("sireId") REFERENCES horses(id),
        FOREIGN KEY ("damId") REFERENCES horses(id)
    )`,
    `CREATE TABLE IF NOT EXISTS breeding_records (
        id TEXT PRIMARY KEY,
        "description" TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS irl_pages (
        id TEXT PRIMARY KEY,
        "characterId" TEXT NOT NULL,
        "introduction" TEXT,
        "nameOrigin" TEXT,
        "quoteId" TEXT,
        "racingCareerId" TEXT,
        "horseId" TEXT,
        "breedingRecordId" TEXT,
        "infoboxId" TEXT,
        FOREIGN KEY ("characterId") REFERENCES characters(id),
        FOREIGN KEY ("quoteId") REFERENCES irl_horse_quotes(id),
        FOREIGN KEY ("racingCareerId") REFERENCES racing_careers(id),
        FOREIGN KEY ("horseId") REFERENCES horses(id),
        FOREIGN KEY ("breedingRecordId") REFERENCES breeding_records(id),
        FOREIGN KEY ("infoboxId") REFERENCES racehorse_info_boxes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racing_careers (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS race_record_entries (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "date" TEXT NOT NULL,
        "raceCourse" TEXT NOT NULL,
        "race" TEXT NOT NULL,
        "grade" TEXT NOT NULL,
        "distance" REAL NOT NULL,
        "trackType" TEXT NOT NULL,
        "gate" REAL NOT NULL,
        "odds" REAL NOT NULL,
        "fav" REAL NOT NULL,
        "fin" REAL NOT NULL,
        "time" TEXT NOT NULL,
        "margin" REAL NOT NULL,
        "jockey" TEXT NOT NULL,
        "winnerRunnerUp" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS horse_irl_relationships (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "type" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS death_and_retirements (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS retirement_and_breeding_careers (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS retirements (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS backgrounds (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS breeding_careers (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS honors (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS external_references (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS notes (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_info_boxes (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "umaName" TEXT,
        "title" TEXT,
        "namesId" TEXT,
        "profileId" TEXT,
        "externalLinksId" TEXT,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id),
        FOREIGN KEY ("namesId") REFERENCES racehorse_info_box_names(id),
        FOREIGN KEY ("profileId") REFERENCES racehorse_profile_informations(id),
        FOREIGN KEY ("externalLinksId") REFERENCES racehorse_external_links(id)
    )`,
    `CREATE TABLE IF NOT EXISTS irl_trivia_entries (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT,
        "description" TEXT NOT NULL,
        "triviaEntryId" TEXT,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id),
        FOREIGN KEY ("triviaEntryId") REFERENCES irl_trivia_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS irl_page_categories (
        id TEXT PRIMARY KEY,
        "irlPageId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS breeding_record_entries (
        id TEXT PRIMARY KEY,
        "breedingRecordId" TEXT NOT NULL,
        "foalNumber" REAL,
        "name" TEXT NOT NULL,
        "dateOfBirth" TEXT,
        "sex" TEXT,
        "color" TEXT,
        "sire" TEXT,
        "dam" TEXT,
        "races" REAL NOT NULL,
        "wins" REAL NOT NULL,
        "mayorWin" TEXT,
        FOREIGN KEY ("breedingRecordId") REFERENCES breeding_records(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racing_career_paragraphs (
        id TEXT PRIMARY KEY,
        "racingCareerId" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        FOREIGN KEY ("racingCareerId") REFERENCES racing_careers(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racing_career_quotes (
        id TEXT PRIMARY KEY,
        "racingCareerId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        "reference" TEXT,
        FOREIGN KEY ("racingCareerId") REFERENCES racing_careers(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racing_career_media (
        id TEXT PRIMARY KEY,
        "racingCareerId" TEXT NOT NULL,
        "basicImageId" TEXT NOT NULL,
        "caption" TEXT NOT NULL,
        FOREIGN KEY ("racingCareerId") REFERENCES racing_careers(id),
        FOREIGN KEY ("basicImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS race_record_entry_other_umamusume (
        id TEXT PRIMARY KEY,
        "raceRecordEntryId" TEXT NOT NULL,
        "characterName" TEXT NOT NULL,
        FOREIGN KEY ("raceRecordEntryId") REFERENCES race_record_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS horse_relationship_entries (
        id TEXT PRIMARY KEY,
        "horseRelationshipId" TEXT NOT NULL,
        "parentEntryId" TEXT,
        "name" TEXT NOT NULL,
        "relationshipType" TEXT,
        FOREIGN KEY ("horseRelationshipId") REFERENCES horse_irl_relationships(id),
        FOREIGN KEY ("parentEntryId") REFERENCES horse_relationship_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS note_facts (
        id TEXT PRIMARY KEY,
        "noteId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("noteId") REFERENCES notes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_info_box_names (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "romaji" TEXT,
        "kanji" TEXT,
        FOREIGN KEY ("infoboxId") REFERENCES racehorse_info_boxes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_info_box_images (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "basicImageId" TEXT NOT NULL,
        "description" TEXT,
        FOREIGN KEY ("infoboxId") REFERENCES racehorse_info_boxes(id),
        FOREIGN KEY ("basicImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_profile_informations (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "silksImageId" TEXT,
        "birthday" TEXT,
        "foaled" TEXT,
        "died" TEXT,
        "sire" TEXT,
        "dam" TEXT,
        "damsire" TEXT,
        "sex" TEXT,
        "color" TEXT,
        "agency" TEXT,
        FOREIGN KEY ("infoboxId") REFERENCES racehorse_info_boxes(id),
        FOREIGN KEY ("silksImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_external_links (
        id TEXT PRIMARY KEY,
        "infoboxId" TEXT NOT NULL,
        "wikipedia" TEXT,
        "anilist" TEXT,
        FOREIGN KEY ("infoboxId") REFERENCES racehorse_info_boxes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS breeding_record_owners (
        id TEXT PRIMARY KEY,
        "breedingRecordEntryId" TEXT NOT NULL,
        "ownerId" TEXT NOT NULL,
        FOREIGN KEY ("breedingRecordEntryId") REFERENCES breeding_record_entries(id),
        FOREIGN KEY ("ownerId") REFERENCES racehorse_owners(id)
    )`,
    `CREATE TABLE IF NOT EXISTS breeding_record_trainers (
        id TEXT PRIMARY KEY,
        "breedingRecordEntryId" TEXT NOT NULL,
        "traineerId" TEXT NOT NULL,
        FOREIGN KEY ("breedingRecordEntryId") REFERENCES breeding_record_entries(id),
        FOREIGN KEY ("traineerId") REFERENCES racehorse_trainers(id)
    )`,
    `CREATE TABLE IF NOT EXISTS breeding_record_references (
        id TEXT PRIMARY KEY,
        "breedingRecordEntryId" TEXT NOT NULL,
        "ref" TEXT NOT NULL,
        FOREIGN KEY ("breedingRecordEntryId") REFERENCES breeding_record_entries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racing_career_paragraph_lines (
        id TEXT PRIMARY KEY,
        "paragraphId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("paragraphId") REFERENCES racing_career_paragraphs(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_race_records (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "starts" REAL,
        "wins" REAL,
        "places" REAL,
        "shows" REAL,
        FOREIGN KEY ("profileId") REFERENCES racehorse_profile_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_earnings (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "amount" REAL,
        "currency" TEXT,
        FOREIGN KEY ("profileId") REFERENCES racehorse_profile_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_mayor_wins (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("profileId") REFERENCES racehorse_profile_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_owners (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("profileId") REFERENCES racehorse_profile_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_trainers (
        id TEXT PRIMARY KEY,
        "profileId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("profileId") REFERENCES racehorse_profile_informations(id)
    )`,
    `CREATE TABLE IF NOT EXISTS racehorse_external_others (
        id TEXT PRIMARY KEY,
        "externalLinksId" TEXT NOT NULL,
        "url" TEXT NOT NULL,
        FOREIGN KEY ("externalLinksId") REFERENCES racehorse_external_links(id)
    )`
];

export const irlPageQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_horses_sireId ON horses ("sireId")`,
    `CREATE INDEX IF NOT EXISTS idx_horses_damId ON horses ("damId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_pages_characterId ON irl_pages ("characterId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_pages_quoteId ON irl_pages ("quoteId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_pages_racingCareerId ON irl_pages ("racingCareerId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_pages_horseId ON irl_pages ("horseId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_pages_breedingRecordId ON irl_pages ("breedingRecordId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_pages_infoboxId ON irl_pages ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_racing_careers_irlPageId ON racing_careers ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_race_record_entries_irlPageId ON race_record_entries ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_horse_irl_relationships_irlPageId ON horse_irl_relationships ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_death_and_retirements_irlPageId ON death_and_retirements ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_retirement_and_breeding_careers_irlPageId ON retirement_and_breeding_careers ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_retirements_irlPageId ON retirements ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_backgrounds_irlPageId ON backgrounds ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_careers_irlPageId ON breeding_careers ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_honors_irlPageId ON honors ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_external_references_irlPageId ON external_references ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_notes_irlPageId ON notes ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_boxes_irlPageId ON racehorse_info_boxes ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_boxes_namesId ON racehorse_info_boxes ("namesId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_boxes_profileId ON racehorse_info_boxes ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_boxes_externalLinksId ON racehorse_info_boxes ("externalLinksId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_trivia_entries_irlPageId ON irl_trivia_entries ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_trivia_entries_triviaEntryId ON irl_trivia_entries ("triviaEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_irl_page_categories_irlPageId ON irl_page_categories ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_record_entries_breedingRecordId ON breeding_record_entries ("breedingRecordId")`,
    `CREATE INDEX IF NOT EXISTS idx_racing_career_paragraphs_racingCareerId ON racing_career_paragraphs ("racingCareerId")`,
    `CREATE INDEX IF NOT EXISTS idx_racing_career_quotes_racingCareerId ON racing_career_quotes ("racingCareerId")`,
    `CREATE INDEX IF NOT EXISTS idx_racing_career_media_racingCareerId ON racing_career_media ("racingCareerId")`,
    `CREATE INDEX IF NOT EXISTS idx_racing_career_media_basicImageId ON racing_career_media ("basicImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_race_record_entry_other_umamusume_raceRecordEntryId ON race_record_entry_other_umamusume ("raceRecordEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_horse_relationship_entries_horseRelationshipId ON horse_relationship_entries ("horseRelationshipId")`,
    `CREATE INDEX IF NOT EXISTS idx_horse_relationship_entries_parentEntryId ON horse_relationship_entries ("parentEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_note_facts_noteId ON note_facts ("noteId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_box_names_infoboxId ON racehorse_info_box_names ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_box_images_infoboxId ON racehorse_info_box_images ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_info_box_images_basicImageId ON racehorse_info_box_images ("basicImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_profile_informations_infoboxId ON racehorse_profile_informations ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_profile_informations_silksImageId ON racehorse_profile_informations ("silksImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_external_links_infoboxId ON racehorse_external_links ("infoboxId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_record_owners_breedingRecordEntryId ON breeding_record_owners ("breedingRecordEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_record_owners_ownerId ON breeding_record_owners ("ownerId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_record_trainers_breedingRecordEntryId ON breeding_record_trainers ("breedingRecordEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_record_trainers_traineerId ON breeding_record_trainers ("traineerId")`,
    `CREATE INDEX IF NOT EXISTS idx_breeding_record_references_breedingRecordEntryId ON breeding_record_references ("breedingRecordEntryId")`,
    `CREATE INDEX IF NOT EXISTS idx_racing_career_paragraph_lines_paragraphId ON racing_career_paragraph_lines ("paragraphId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_race_records_profileId ON racehorse_race_records ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_earnings_profileId ON racehorse_earnings ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_mayor_wins_profileId ON racehorse_mayor_wins ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_owners_profileId ON racehorse_owners ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_trainers_profileId ON racehorse_trainers ("profileId")`,
    `CREATE INDEX IF NOT EXISTS idx_racehorse_external_others_externalLinksId ON racehorse_external_others ("externalLinksId")`
];
