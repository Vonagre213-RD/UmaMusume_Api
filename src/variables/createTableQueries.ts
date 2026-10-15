export const createTableQueries: string[] = [
	// No dependencies
	`CREATE TABLE IF NOT EXISTS basic_images (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        url TEXT NOT NULL,
        path TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS irl_horse_quotes (
        id TEXT PRIMARY KEY,
        quoteHeader TEXT,
        quoteContent TEXT,
        quoteReference TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS racing_careers (
        id TEXT PRIMARY KEY
    )`,
	`CREATE TABLE IF NOT EXISTS horses (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        country TEXT NOT NULL,
        sireId TEXT,
        damId TEXT,
        FOREIGN KEY (sireId) REFERENCES horses(id),
        FOREIGN KEY (damId) REFERENCES horses(id)
    )`,
	`CREATE TABLE IF NOT EXISTS breeding_records (
        id TEXT PRIMARY KEY,
        description TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS owners (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS trainers (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS introductions (
        id TEXT PRIMARY KEY,
        franchise TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS songs (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS albums (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS main_events (
        id TEXT PRIMARY KEY
    )`,
	`CREATE TABLE IF NOT EXISTS how_to_plays (
        id TEXT PRIMARY KEY,
        description TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS items (
        id TEXT PRIMARY KEY,
        iconImageId TEXT NOT NULL,
        description TEXT NOT NULL,
        cap INTEGER NOT NULL,
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS teams (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        teamStory TEXT,
        description TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS supports (
        id TEXT PRIMARY KEY,
        portraitImageId TEXT NOT NULL,
        rarity TEXT NOT NULL,
        type TEXT NOT NULL,
        FOREIGN KEY (portraitImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_names (
        id TEXT PRIMARY KEY,
        en TEXT,
        jp TEXT,
        enDescription TEXT NOT NULL,
        jpDescription TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS epithets (
        id TEXT PRIMARY KEY,
        iconImageId TEXT NOT NULL,
        rank TEXT NOT NULL,
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS party_dash_info_box_names (
        id TEXT PRIMARY KEY,
        english TEXT,
        kanji TEXT,
        romaji TEXT,
        chinese_traditional TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS party_dash_game_informations (
        id TEXT PRIMARY KEY,
        publisher TEXT,
        release TEXT,
        engine TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS infobox_names (
        id TEXT PRIMARY KEY,
        english TEXT,
        korean TEXT,
        japanese TEXT,
        romaji TEXT,
        chinese_traditional TEXT,
        kana TEXT,
        chinese_simplified TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS three_sizes (
        id TEXT PRIMARY KEY,
        bust INTEGER,
        waist INTEGER,
        hips INTEGER
    )`,
	`CREATE TABLE IF NOT EXISTS profile_shoe_sizes (
        id TEXT PRIMARY KEY,
        size INTEGER NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS infobox_voices (
        id TEXT PRIMARY KEY,
        voiceActor TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_info_box_names (
        id TEXT PRIMARY KEY,
        romaji TEXT,
        kanji TEXT
    )`,
	`CREATE TABLE IF NOT EXISTS stories (
        id TEXT PRIMARY KEY,
        storyImageId TEXT,
        sypnosis TEXT NOT NULL,
        FOREIGN KEY (storyImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS races (
        id TEXT PRIMARY KEY,
        iconImageId TEXT NOT NULL,
        year TEXT NOT NULL,
        turn TEXT NOT NULL,
        surface TEXT NOT NULL,
        track TEXT NOT NULL,
        type TEXT NOT NULL,
        distance TEXT NOT NULL,
        gradeImageId TEXT NOT NULL,
        grade TEXT NOT NULL,
        direction TEXT NOT NULL,
        raceNamesId TEXT NOT NULL,
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id),
        FOREIGN KEY (gradeImageId) REFERENCES basic_images(id),
        FOREIGN KEY (raceNamesId) REFERENCES race_names(id)
    )`,

	// Level 1 dependencies
	`CREATE TABLE IF NOT EXISTS biographies (
        id TEXT PRIMARY KEY,
        quote TEXT,
        introductionId TEXT,
        FOREIGN KEY (introductionId) REFERENCES introductions(id)
    )`,
	`CREATE TABLE IF NOT EXISTS introduction_descriptions (
        id TEXT PRIMARY KEY,
        introductionId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (introductionId) REFERENCES introductions(id)
    )`,
	`CREATE TABLE IF NOT EXISTS song_discography_entries (
        id TEXT PRIMARY KEY,
        songId TEXT NOT NULL,
        type TEXT NOT NULL,
        FOREIGN KEY (songId) REFERENCES songs(id)
    )`,
	`CREATE TABLE IF NOT EXISTS album_song_links (
        id TEXT PRIMARY KEY,
        albumId TEXT NOT NULL,
        songId TEXT NOT NULL,
        FOREIGN KEY (albumId) REFERENCES albums(id),
        FOREIGN KEY (songId) REFERENCES songs(id)
    )`,
	`CREATE TABLE IF NOT EXISTS succession_orders (
        id TEXT PRIMARY KEY,
        gameplayId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (gameplayId) REFERENCES gameplays(id)
    )`,
	`CREATE TABLE IF NOT EXISTS scoring_systems (
        id TEXT PRIMARY KEY,
        gameplayId TEXT NOT NULL,
        placing INTEGER NOT NULL,
        pointsGained INTEGER NOT NULL,
        FOREIGN KEY (gameplayId) REFERENCES gameplays(id)
    )`,
	`CREATE TABLE IF NOT EXISTS individual_awards (
        id TEXT PRIMARY KEY,
        gameplayId TEXT NOT NULL,
        award TEXT NOT NULL,
        pointsGained TEXT NOT NULL,
        FOREIGN KEY (gameplayId) REFERENCES gameplays(id)
    )`,
	`CREATE TABLE IF NOT EXISTS instructions (
        id TEXT PRIMARY KEY,
        howToPlayId TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        FOREIGN KEY (howToPlayId) REFERENCES how_to_plays(id)
    )`,
	`CREATE TABLE IF NOT EXISTS item_names (
        id TEXT PRIMARY KEY,
        itemTableId TEXT NOT NULL,
        en TEXT NOT NULL,
        jp TEXT NOT NULL,
        FOREIGN KEY (itemTableId) REFERENCES items(id)
    )`,
	`CREATE TABLE IF NOT EXISTS item_uses (
        id TEXT PRIMARY KEY,
        itemTableId TEXT NOT NULL,
        use TEXT NOT NULL,
        FOREIGN KEY (itemTableId) REFERENCES items(id)
    )`,
	`CREATE TABLE IF NOT EXISTS item_how_to_gets (
        id TEXT PRIMARY KEY,
        itemTableId TEXT NOT NULL,
        method TEXT NOT NULL,
        FOREIGN KEY (itemTableId) REFERENCES items(id)
    )`,
	`CREATE TABLE IF NOT EXISTS team_members (
        id TEXT PRIMARY KEY,
        teamId TEXT NOT NULL,
        name TEXT NOT NULL,
        characterSpriteImageId TEXT NOT NULL,
        biography TEXT NOT NULL,
        FOREIGN KEY (teamId) REFERENCES teams(id),
        FOREIGN KEY (characterSpriteImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_names (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        en TEXT NOT NULL,
        jp TEXT NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_release_dates (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        en TEXT NOT NULL,
        jp TEXT NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_effect_levels (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        level INTEGER NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_stat_gain_blocks (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        unlocksAt INTEGER NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_event_sections (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skills (
        id TEXT PRIMARY KEY,
        skillNamingInformationId TEXT NOT NULL,
        iconImageId TEXT NOT NULL,
        baseCost INTEGER NOT NULL,
        activation TEXT NOT NULL,
        rarity TEXT NOT NULL,
        FOREIGN KEY (skillNamingInformationId) REFERENCES skill_names(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS epithet_names (
        id TEXT PRIMARY KEY,
        epithetId TEXT NOT NULL,
        en TEXT NOT NULL,
        jp TEXT NOT NULL,
        FOREIGN KEY (epithetId) REFERENCES epithets(id)
    )`,
	`CREATE TABLE IF NOT EXISTS epithet_conditions (
        id TEXT PRIMARY KEY,
        epithetId TEXT NOT NULL,
        condition TEXT NOT NULL,
        FOREIGN KEY (epithetId) REFERENCES epithets(id)
    )`,
	`CREATE TABLE IF NOT EXISTS party_dash_developers (
        id TEXT PRIMARY KEY,
        gameInformationId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (gameInformationId) REFERENCES party_dash_game_informations(id)
    )`,
	`CREATE TABLE IF NOT EXISTS party_dash_platforms (
        id TEXT PRIMARY KEY,
        gameInformationId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (gameInformationId) REFERENCES party_dash_game_informations(id)
    )`,
	`CREATE TABLE IF NOT EXISTS infobox_profiles (
        id TEXT PRIMARY KEY,
        birthday TEXT,
        dorm TEXT,
        height INTEGER,
        threeSizesId TEXT,
        shoeSizeId TEXT,
        roommate TEXT,
        emoji TEXT,
        callsSelf TEXT,
        FOREIGN KEY (threeSizesId) REFERENCES three_sizes(id),
        FOREIGN KEY (shoeSizeId) REFERENCES profile_shoe_sizes(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_transcripts (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        title TEXT NOT NULL,
        chapter INTEGER NOT NULL,
        FOREIGN KEY (storyId) REFERENCES stories(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_transcript_lines (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        amountOfDialogues INTEGER NOT NULL,
        FOREIGN KEY (storyId) REFERENCES stories(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_episodes (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        episode INTEGER NOT NULL,
        name TEXT NOT NULL,
        text TEXT,
        FOREIGN KEY (storyId) REFERENCES stories(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_chapters (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        chapter INTEGER NOT NULL,
        FOREIGN KEY (storyId) REFERENCES stories(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_prologue_characters (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        characterId TEXT NOT NULL,
        profileImageId TEXT NOT NULL,
        FOREIGN KEY (storyId) REFERENCES stories(id),
        FOREIGN KEY (characterId) REFERENCES characters(id),
        FOREIGN KEY (profileImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS events_in_every_chapter (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        chapter INTEGER NOT NULL,
        event TEXT NOT NULL,
        characterOfThePlayer TEXT NOT NULL,
        characterOfTheNPC TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        FOREIGN KEY (storyId) REFERENCES stories(id)
    )`,
	`CREATE TABLE IF NOT EXISTS rewards (
        id TEXT PRIMARY KEY,
        storyId TEXT NOT NULL,
        chapter INTEGER NOT NULL,
        matchCompletion TEXT NOT NULL,
        storyCompletionFirstTime TEXT NOT NULL,
        matchCompletionFirstTIme TEXT NOT NULL,
        FOREIGN KEY (storyId) REFERENCES stories(id)
    )`,
	`CREATE TABLE IF NOT EXISTS scenario_links (
        id TEXT PRIMARY KEY,
        scenarioId TEXT NOT NULL,
        link TEXT NOT NULL,
        FOREIGN KEY (scenarioId) REFERENCES scenarios(id)
    )`,
	`CREATE TABLE IF NOT EXISTS race_names (
        id TEXT PRIMARY KEY,
        raceId TEXT NOT NULL,
        en TEXT NOT NULL,
        jp TEXT NOT NULL,
        FOREIGN KEY (raceId) REFERENCES races(id)
    )`,

	// Level 2 dependencies
	`CREATE TABLE IF NOT EXISTS biography_backgrounds (
        id TEXT PRIMARY KEY,
        biographyId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (biographyId) REFERENCES biographies(id)
    )`,
	`CREATE TABLE IF NOT EXISTS wikitable_entries (
        id TEXT PRIMARY KEY,
        biographyId TEXT NOT NULL,
        trait TEXT NOT NULL,
        FOREIGN KEY (biographyId) REFERENCES biographies(id)
    )`,
	`CREATE TABLE IF NOT EXISTS profile_image_colors (
        id TEXT PRIMARY KEY,
        profileId TEXT NOT NULL,
        color TEXT NOT NULL,
        FOREIGN KEY (profileId) REFERENCES infobox_profiles(id)
    )`,
	`CREATE TABLE IF NOT EXISTS profile_solo_songs (
        id TEXT PRIMARY KEY,
        profileId TEXT NOT NULL,
        song TEXT NOT NULL,
        FOREIGN KEY (profileId) REFERENCES infobox_profiles(id)
    )`,
	`CREATE TABLE IF NOT EXISTS team_member_stats (
        id TEXT PRIMARY KEY,
        teamMemberId TEXT NOT NULL,
        name TEXT NOT NULL,
        rank TEXT NOT NULL,
        statImageId TEXT NOT NULL,
        FOREIGN KEY (teamMemberId) REFERENCES team_members(id),
        FOREIGN KEY (statImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS team_member_skills (
        id TEXT PRIMARY KEY,
        teamMemberId TEXT NOT NULL,
        mainEvent TEXT NOT NULL,
        name TEXT NOT NULL,
        type TEXT,
        description TEXT NOT NULL,
        skillIconId TEXT NOT NULL,
        FOREIGN KEY (teamMemberId) REFERENCES team_members(id),
        FOREIGN KEY (skillIconId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_effect_levels (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        level INTEGER NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_stat_gain_blocks (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        unlocksAt INTEGER NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_event_sections (
        id TEXT PRIMARY KEY,
        supportId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_characters (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        characterId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (characterId) REFERENCES characters(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_character_events (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        characterId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (characterId) REFERENCES characters(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_support_hints (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        supportId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_support_events (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        supportId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_scenarios (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        scenarioId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (scenarioId) REFERENCES scenarios(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_other_versions (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        otherVersionSkillId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (otherVersionSkillId) REFERENCES skills(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_evolutions (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        source TEXT NOT NULL,
        evolutionName TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_trigger_groups (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        baseDuration TEXT NOT NULL,
        baseCooldown INTEGER,
        FOREIGN KEY (skillId) REFERENCES skills(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_hint_skills (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        supportId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_event_skills (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        supportId TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (supportId) REFERENCES supports(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_chain_event_levels (
        id TEXT PRIMARY KEY,
        eventSectionId TEXT NOT NULL,
        level INTEGER NOT NULL,
        FOREIGN KEY (eventSectionId) REFERENCES support_event_sections(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_transcript_entries (
        id TEXT PRIMARY KEY,
        transcriptId TEXT NOT NULL,
        prologueImageId TEXT,
        FOREIGN KEY (transcriptId) REFERENCES story_transcripts(id),
        FOREIGN KEY (prologueImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_transcript_line_characters (
        id TEXT PRIMARY KEY,
        transcriptLineId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (transcriptLineId) REFERENCES story_transcript_lines(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_chapter_characters (
        id TEXT PRIMARY KEY,
        chapterId TEXT NOT NULL,
        characterId TEXT NOT NULL,
        FOREIGN KEY (chapterId) REFERENCES story_chapters(id),
        FOREIGN KEY (characterId) REFERENCES characters(id)
    )`,

	// Level 3 dependencies
	`CREATE TABLE IF NOT EXISTS wikitable_descriptions (
        id TEXT PRIMARY KEY,
        wikitableEntryId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (wikitableEntryId) REFERENCES wikitable_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_effects (
        id TEXT PRIMARY KEY,
        effectLevelId TEXT NOT NULL,
        unlockedAt INTEGER NOT NULL,
        name TEXT NOT NULL,
        value INTEGER NOT NULL,
        FOREIGN KEY (effectLevelId) REFERENCES support_effect_levels(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_stat_gains (
        id TEXT PRIMARY KEY,
        statGainBlockId TEXT NOT NULL,
        name TEXT NOT NULL,
        statValues TEXT NOT NULL,
        FOREIGN KEY (statGainBlockId) REFERENCES support_stat_gain_blocks(id)
    )`,
	`CREATE TABLE IF NOT EXISTS support_chain_events (
        id TEXT PRIMARY KEY,
        chainEventLevelId TEXT NOT NULL,
        name TEXT NOT NULL,
        level TEXT NOT NULL,
        conditions TEXT NOT NULL,
        showsAt TEXT NOT NULL,
        scenarioLink TEXT,
        FOREIGN KEY (chainEventLevelId) REFERENCES support_chain_event_levels(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_trigger_group_conditions (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        triggerGroupId TEXT NOT NULL,
        condition TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (triggerGroupId) REFERENCES skill_trigger_groups(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_trigger_group_preconditions (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        triggerGroupId TEXT NOT NULL,
        precondition TEXT NOT NULL,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (triggerGroupId) REFERENCES skill_trigger_groups(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_trigger_group_effects (
        id TEXT PRIMARY KEY,
        skillId TEXT NOT NULL,
        triggerGroupId TEXT NOT NULL,
        effectName TEXT NOT NULL,
        amount INTEGER NOT NULL,
        target TEXT,
        specialScalingId TEXT,
        FOREIGN KEY (skillId) REFERENCES skills(id),
        FOREIGN KEY (triggerGroupId) REFERENCES skill_trigger_groups(id),
        FOREIGN KEY (specialScalingId) REFERENCES skill_special_scalings(id)
    )`,
	`CREATE TABLE IF NOT EXISTS story_dialogues (
        id TEXT PRIMARY KEY,
        transcriptEntryId TEXT NOT NULL,
        speaker TEXT,
        dialogue TEXT NOT NULL,
        FOREIGN KEY (transcriptEntryId) REFERENCES story_transcript_entries(id)
    )`,

	// Level 4 dependencies
	`CREATE TABLE IF NOT EXISTS support_event_choices (
        id TEXT PRIMARY KEY,
        chainEventId TEXT NOT NULL,
        position TEXT NOT NULL,
        FOREIGN KEY (chainEventId) REFERENCES support_chain_events(id)
    )`,

	// Level 5 dependencies
	`CREATE TABLE IF NOT EXISTS support_event_outcomes (
        id TEXT PRIMARY KEY,
        eventChoiceId TEXT NOT NULL,
        note TEXT NOT NULL,
        FOREIGN KEY (eventChoiceId) REFERENCES support_event_choices(id)
    )`,

	// Level 6 dependencies
	`CREATE TABLE IF NOT EXISTS support_event_outcome_bonuses (
        id TEXT PRIMARY KEY,
        outcomeId TEXT NOT NULL,
        name TEXT NOT NULL,
        bonusValues TEXT NOT NULL,
        FOREIGN KEY (outcomeId) REFERENCES support_event_outcomes(id)
    )`,

	// Circular dependency: characters -> main_pages, gallery_pages, irl_pages
	// FKs declared inline; the column ORDER lets us insert main_pages/gallery_pages/irl_pages first
	// (relies on FK enforcement being OFF — the default in node:sqlite)
	`CREATE TABLE IF NOT EXISTS characters (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        franchise TEXT NOT NULL,
        mainPageId TEXT,
        galleryPageId TEXT,
        irlPageId TEXT,
        partyDashCharacterId TEXT,
        FOREIGN KEY (partyDashCharacterId) REFERENCES team_members(id),
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id),
        FOREIGN KEY (galleryPageId) REFERENCES gallery_pages(id),
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,

	// main_pages (needs biographies)
	`CREATE TABLE IF NOT EXISTS main_pages (
        id TEXT PRIMARY KEY,
        briefIntroduction TEXT,
        biographyId TEXT,
        FOREIGN KEY (biographyId) REFERENCES biographies(id)
    )`,

	// main_pages child tables
	`CREATE TABLE IF NOT EXISTS appearance_paragraphs (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS event_appearances (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS media_appearance_entries (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        media TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS relationship_entries (
        id TEXT PRIMARY KEY
    )`,
	`CREATE TABLE IF NOT EXISTS relationship_characters (
        id TEXT PRIMARY KEY,
        relationshipEntryId TEXT NOT NULL,
        characterId TEXT NOT NULL,
        FOREIGN KEY (relationshipEntryId) REFERENCES relationship_entries(id),
        FOREIGN KEY (characterId) REFERENCES characters(id)
    )`,
	`CREATE TABLE IF NOT EXISTS trivia_entries (
        id TEXT PRIMARY KEY,
        mainPageId TEXT,
        description TEXT NOT NULL,
        triviaEntryId TEXT,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id),
        FOREIGN KEY (triviaEntryId) REFERENCES trivia_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS relationship_trivia_links (
        id TEXT PRIMARY KEY,
        triviaEntryId TEXT NOT NULL,
        relationshipEntryId TEXT NOT NULL,
        FOREIGN KEY (triviaEntryId) REFERENCES trivia_entries(id),
        FOREIGN KEY (relationshipEntryId) REFERENCES relationship_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS external_links (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS page_categories (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS student_introductions (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        region TEXT NOT NULL,
        videoTitle TEXT NOT NULL,
        videoUrl TEXT NOT NULL,
        videoPath TEXT NOT NULL,
        portraitId TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id),
        FOREIGN KEY (portraitId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS names_in_other_languages (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        language TEXT NOT NULL,
        name TEXT NOT NULL,
        meaning TEXT NOT NULL,
        FOREIGN KEY (mainPageId) REFERENCES main_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS character_info_boxes (
        id TEXT PRIMARY KEY,
        characterId TEXT NOT NULL,
        title TEXT,
        profileId TEXT,
        namesId TEXT NOT NULL,
        voiceId TEXT NOT NULL,
        FOREIGN KEY (characterId) REFERENCES characters(id),
        FOREIGN KEY (profileId) REFERENCES infobox_profiles(id),
        FOREIGN KEY (namesId) REFERENCES infobox_names(id),
        FOREIGN KEY (voiceId) REFERENCES infobox_voices(id)
    )`,
	`CREATE TABLE IF NOT EXISTS name_notes (
        id TEXT PRIMARY KEY,
        nameInOtherLanguageId TEXT NOT NULL,
        note TEXT NOT NULL,
        FOREIGN KEY (nameInOtherLanguageId) REFERENCES names_in_other_languages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS media_appearance_paragraphs (
        id TEXT PRIMARY KEY,
        mediaAppearanceEntryId TEXT NOT NULL,
        text TEXT NOT NULL,
        FOREIGN KEY (mediaAppearanceEntryId) REFERENCES media_appearance_entries(id)
    )`,

	// gallery_pages (needs characters)
	`CREATE TABLE IF NOT EXISTS gallery_pages (
        id TEXT PRIMARY KEY,
        characterId TEXT NOT NULL,
        FOREIGN KEY (characterId) REFERENCES characters(id)
    )`,
	`CREATE TABLE IF NOT EXISTS gallery_sections (
        id TEXT PRIMARY KEY,
        galleryPageId TEXT NOT NULL,
        sectionName TEXT NOT NULL,
        FOREIGN KEY (galleryPageId) REFERENCES gallery_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS gallery_section_images (
        id TEXT PRIMARY KEY,
        sectionId TEXT NOT NULL,
        basicImageId TEXT NOT NULL,
        FOREIGN KEY (sectionId) REFERENCES gallery_sections(id),
        FOREIGN KEY (basicImageId) REFERENCES basic_images(id)
    )`,

	// infobox_images (needs character_info_boxes, basic_images)
	`CREATE TABLE IF NOT EXISTS infobox_images (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        basicImageId TEXT NOT NULL,
        FOREIGN KEY (infoboxId) REFERENCES character_info_boxes(id),
        FOREIGN KEY (basicImageId) REFERENCES basic_images(id)
    )`,

	// irl_pages (needs irl_horse_quotes, racing_careers, horses, breeding_records, racehorse_info_boxes)
	// racehorse_info_boxes is created later; FK declared inline (relies on FK enforcement being OFF)
	`CREATE TABLE IF NOT EXISTS irl_pages (
        id TEXT PRIMARY KEY,
        introduction TEXT,
        nameOrigin TEXT,
        quoteId TEXT,
        racingCareerId TEXT,
        horseId TEXT,
        breedingRecordId TEXT,
        infoboxId TEXT,
        FOREIGN KEY (quoteId) REFERENCES irl_horse_quotes(id),
        FOREIGN KEY (racingCareerId) REFERENCES racing_careers(id),
        FOREIGN KEY (horseId) REFERENCES horses(id),
        FOREIGN KEY (breedingRecordId) REFERENCES breeding_records(id),
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id)
    )`,

	// irl_pages child tables
	`CREATE TABLE IF NOT EXISTS racing_career_paragraphs (
        id TEXT PRIMARY KEY,
        racingCareerId TEXT NOT NULL,
        title TEXT NOT NULL,
        FOREIGN KEY (racingCareerId) REFERENCES racing_careers(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racing_career_paragraph_lines (
        id TEXT PRIMARY KEY,
        paragraphId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (paragraphId) REFERENCES racing_career_paragraphs(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racing_career_quotes (
        id TEXT PRIMARY KEY,
        racingCareerId TEXT NOT NULL,
        content TEXT NOT NULL,
        reference TEXT,
        FOREIGN KEY (racingCareerId) REFERENCES racing_careers(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racing_career_media (
        id TEXT PRIMARY KEY,
        racingCareerId TEXT NOT NULL,
        basicImageId TEXT NOT NULL,
        caption TEXT NOT NULL,
        FOREIGN KEY (racingCareerId) REFERENCES racing_careers(id),
        FOREIGN KEY (basicImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS horse_irl_relationships (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        type TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS horse_relationship_entries (
        id TEXT PRIMARY KEY,
        horseRelationshipId TEXT NOT NULL,
        parentEntryId TEXT,
        name TEXT NOT NULL,
        relationshipType TEXT NOT NULL,
        FOREIGN KEY (horseRelationshipId) REFERENCES horse_irl_relationships(id),
        FOREIGN KEY (parentEntryId) REFERENCES horse_relationship_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS race_record_entries (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        date TEXT NOT NULL,
        raceCourse TEXT NOT NULL,
        race TEXT NOT NULL,
        grade TEXT NOT NULL,
        distance INTEGER NOT NULL,
        trackType TEXT NOT NULL,
        gate INTEGER NOT NULL,
        odds INTEGER NOT NULL,
        fav INTEGER NOT NULL,
        fin INTEGER NOT NULL,
        time TEXT NOT NULL,
        margin INTEGER NOT NULL,
        jockey TEXT NOT NULL,
        winnerRunnerUp TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS race_record_entry_characters (
        id TEXT PRIMARY KEY,
        racingRecordId TEXT NOT NULL,
        characterId TEXT NOT NULL,
        FOREIGN KEY (racingRecordId) REFERENCES race_record_entries(id),
        FOREIGN KEY (characterId) REFERENCES characters(id)
    )`,
	`CREATE TABLE IF NOT EXISTS breeding_record_entries (
        id TEXT PRIMARY KEY,
        breedingRecordId TEXT NOT NULL,
        foalNumber INTEGER,
        name TEXT NOT NULL,
        dateOfBirth TEXT,
        sex TEXT,
        color TEXT,
        sire TEXT,
        dam TEXT,
        races INTEGER NOT NULL,
        wins INTEGER NOT NULL,
        mayorWin TEXT,
        FOREIGN KEY (breedingRecordId) REFERENCES breeding_records(id)
    )`,
	`CREATE TABLE IF NOT EXISTS breeding_record_owners (
        id TEXT PRIMARY KEY,
        ownerId TEXT NOT NULL,
        breedingRecordEntryId TEXT NOT NULL,
        FOREIGN KEY (ownerId) REFERENCES owners(id),
        FOREIGN KEY (breedingRecordEntryId) REFERENCES breeding_record_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS breeding_record_trainers (
        id TEXT PRIMARY KEY,
        traineerId TEXT NOT NULL,
        breedingRecordEntryId TEXT NOT NULL,
        FOREIGN KEY (traineerId) REFERENCES trainers(id),
        FOREIGN KEY (breedingRecordEntryId) REFERENCES breeding_record_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS breeding_record_references (
        id TEXT PRIMARY KEY,
        breedingRecordEntryId TEXT NOT NULL,
        ref TEXT NOT NULL,
        FOREIGN KEY (breedingRecordEntryId) REFERENCES breeding_record_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS death_and_retirements (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS retirement_and_breeding_careers (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS retirements (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS backgrounds (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS breeding_careers (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS honors (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS external_references (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS notes (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        content TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,
	`CREATE TABLE IF NOT EXISTS irl_trivia_entries (
        id TEXT PRIMARY KEY,
        irlPageId TEXT,
        description TEXT NOT NULL,
        triviaEntryId TEXT,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id),
        FOREIGN KEY (triviaEntryId) REFERENCES irl_trivia_entries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS irl_page_categories (
        id TEXT PRIMARY KEY,
        irlPageId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (irlPageId) REFERENCES irl_pages(id)
    )`,

	// Circular: racehorse_info_boxes <-> racehorse_profile_informations
	// FKs declared inline (relies on FK enforcement being OFF)
	`CREATE TABLE IF NOT EXISTS racehorse_profile_informations (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        silksImageId TEXT,
        birthday TEXT,
        foaled TEXT,
        died TEXT,
        sire TEXT,
        dam TEXT,
        damsire TEXT,
        sex TEXT,
        color TEXT,
        agency TEXT,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id),
        FOREIGN KEY (silksImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_info_boxes (
        id TEXT PRIMARY KEY,
        umaName TEXT,
        title TEXT,
        namesId TEXT,
        profileId TEXT,
        FOREIGN KEY (namesId) REFERENCES racehorse_info_box_names(id),
        FOREIGN KEY (profileId) REFERENCES racehorse_profile_informations(id)
    )`,

	// Add FK to racehorse_profile_informations
	// (SQLite doesn't support ADD CONSTRAINT, so we keep the table definition as-is for now)
	// The circular reference is acceptable since the data will be inserted in the correct order

	`CREATE TABLE IF NOT EXISTS racehorse_info_box_images (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        basicImageId TEXT NOT NULL,
        description TEXT,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id),
        FOREIGN KEY (basicImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_race_records (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        starts INTEGER,
        wins INTEGER,
        places INTEGER,
        shows INTEGER,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_earnings (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        amount INTEGER,
        currency TEXT,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_mayor_wins (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        name TEXT NOT NULL,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_externals (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        wikipedia TEXT,
        anilist TEXT,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_external_others (
        id TEXT PRIMARY KEY,
        externalId TEXT NOT NULL,
        url TEXT NOT NULL,
        FOREIGN KEY (externalId) REFERENCES racehorse_externals(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_info_box_owners (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        ownerId TEXT NOT NULL,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id),
        FOREIGN KEY (ownerId) REFERENCES owners(id)
    )`,
	`CREATE TABLE IF NOT EXISTS racehorse_info_box_trainers (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        trainerId TEXT NOT NULL,
        FOREIGN KEY (infoboxId) REFERENCES racehorse_info_boxes(id),
        FOREIGN KEY (trainerId) REFERENCES trainers(id)
    )`,

	// irl_pages -> racehorse_info_boxes FK is declared inline in irl_pages (relies on FK enforcement being OFF)

	// Circular: party_dash_main_pages <-> party_dash_info_boxes
	// FKs declared inline (relies on FK enforcement being OFF)
	`CREATE TABLE IF NOT EXISTS party_dash_main_pages (
        id TEXT PRIMARY KEY,
        introduction TEXT,
        about TEXT,
        gamePictureId TEXT,
        infoboxId TEXT,
        FOREIGN KEY (gamePictureId) REFERENCES basic_images(id),
        FOREIGN KEY (infoboxId) REFERENCES party_dash_info_boxes(id)
    )`,
	`CREATE TABLE IF NOT EXISTS party_dash_info_boxes (
        id TEXT PRIMARY KEY,
        mainPageId TEXT NOT NULL,
        title TEXT,
        namesId TEXT,
        gameInformationId TEXT,
        FOREIGN KEY (mainPageId) REFERENCES party_dash_main_pages(id),
        FOREIGN KEY (namesId) REFERENCES party_dash_info_box_names(id),
        FOREIGN KEY (gameInformationId) REFERENCES party_dash_game_informations(id)
    )`,
	`CREATE TABLE IF NOT EXISTS party_dash_info_box_images (
        id TEXT PRIMARY KEY,
        infoboxId TEXT NOT NULL,
        basicImageId TEXT NOT NULL,
        FOREIGN KEY (infoboxId) REFERENCES party_dash_info_boxes(id),
        FOREIGN KEY (basicImageId) REFERENCES basic_images(id)
    )`,

	// Circular: races <-> race_names
	// races and race_names are both defined above (races without FK to race_names)

	// Circular: scenarios <-> scenario_stats_caps
	// FKs declared inline (relies on FK enforcement being OFF)
	`CREATE TABLE IF NOT EXISTS scenarios (
        id TEXT PRIMARY KEY,
        logoImageId TEXT NOT NULL,
        releaseDate TEXT NOT NULL,
        hasSecretEvents INTEGER NOT NULL,
        statsCapId TEXT NOT NULL,
        FOREIGN KEY (logoImageId) REFERENCES basic_images(id),
        FOREIGN KEY (statsCapId) REFERENCES scenario_stats_caps(id)
    )`,
	`CREATE TABLE IF NOT EXISTS scenario_stats_caps (
        id TEXT PRIMARY KEY,
        scenarioId TEXT NOT NULL,
        speed INTEGER NOT NULL,
        stamina INTEGER NOT NULL,
        power INTEGER NOT NULL,
        guts INTEGER NOT NULL,
        wit INTEGER NOT NULL,
        FOREIGN KEY (scenarioId) REFERENCES scenarios(id)
    )`,

	// Update scenarios to reference scenario_stats_caps
	// (Since the FK was already defined in the scenarios table above, we skip redefining)

	// races (defined above without FK to race_names, race_names defined with FK to races)

	// How to plays and game events
	`CREATE TABLE IF NOT EXISTS hurdles (
        id TEXT PRIMARY KEY,
        mainEventsId TEXT NOT NULL,
        introduction TEXT NOT NULL,
        description TEXT NOT NULL,
        iconImageId TEXT,
        portraitImageId TEXT NOT NULL,
        howToPlayId TEXT NOT NULL,
        galleryId TEXT,
        FOREIGN KEY (mainEventsId) REFERENCES main_events(id),
        FOREIGN KEY (howToPlayId) REFERENCES how_to_plays(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id),
        FOREIGN KEY (portraitImageId) REFERENCES basic_images(id),
        FOREIGN KEY (galleryId) REFERENCES galleries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS baskets (
        id TEXT PRIMARY KEY,
        mainEventsId TEXT NOT NULL,
        introduction TEXT NOT NULL,
        description TEXT NOT NULL,
        iconImageId TEXT,
        portraitImageId TEXT NOT NULL,
        howToPlayId TEXT NOT NULL,
        galleryId TEXT,
        FOREIGN KEY (mainEventsId) REFERENCES main_events(id),
        FOREIGN KEY (howToPlayId) REFERENCES how_to_plays(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id),
        FOREIGN KEY (portraitImageId) REFERENCES basic_images(id),
        FOREIGN KEY (galleryId) REFERENCES galleries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS gauntlet (
        id TEXT PRIMARY KEY,
        mainEventsId TEXT NOT NULL,
        introduction TEXT NOT NULL,
        description TEXT NOT NULL,
        iconImageId TEXT,
        portraitImageId TEXT NOT NULL,
        howToPlayId TEXT NOT NULL,
        galleryId TEXT,
        FOREIGN KEY (mainEventsId) REFERENCES main_events(id),
        FOREIGN KEY (howToPlayId) REFERENCES how_to_plays(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id),
        FOREIGN KEY (portraitImageId) REFERENCES basic_images(id),
        FOREIGN KEY (galleryId) REFERENCES galleries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS dodgeball (
        id TEXT PRIMARY KEY,
        mainEventsId TEXT NOT NULL,
        introduction TEXT NOT NULL,
        description TEXT NOT NULL,
        iconImageId TEXT,
        portraitImageId TEXT NOT NULL,
        howToPlayId TEXT NOT NULL,
        galleryId TEXT,
        FOREIGN KEY (mainEventsId) REFERENCES main_events(id),
        FOREIGN KEY (howToPlayId) REFERENCES how_to_plays(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id),
        FOREIGN KEY (portraitImageId) REFERENCES basic_images(id),
        FOREIGN KEY (galleryId) REFERENCES galleries(id)
    )`,
	`CREATE TABLE IF NOT EXISTS hurdle_items (
        id TEXT PRIMARY KEY,
        hurtlingHurdlesId TEXT NOT NULL,
        iconImageId TEXT NOT NULL,
        itemName TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (hurtlingHurdlesId) REFERENCES hurdles(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS hurdle_stats (
        id TEXT PRIMARY KEY,
        hurtlingHurdlesId TEXT NOT NULL,
        stat TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (hurtlingHurdlesId) REFERENCES hurdles(id)
    )`,
	`CREATE TABLE IF NOT EXISTS basket_field_effects (
        id TEXT PRIMARY KEY,
        blazingBasketsId TEXT NOT NULL,
        name TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (blazingBasketsId) REFERENCES baskets(id)
    )`,
	`CREATE TABLE IF NOT EXISTS basket_ball_types (
        id TEXT PRIMARY KEY,
        blazingBasketsId TEXT NOT NULL,
        textureImageId TEXT NOT NULL,
        ballType TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (blazingBasketsId) REFERENCES baskets(id),
        FOREIGN KEY (textureImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS basket_stats (
        id TEXT PRIMARY KEY,
        blazingBasketsId TEXT NOT NULL,
        stat TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (blazingBasketsId) REFERENCES baskets(id)
    )`,
	`CREATE TABLE IF NOT EXISTS gauntlet_special_dishes (
        id TEXT PRIMARY KEY,
        gourmetGauntletId TEXT NOT NULL,
        iconImageId TEXT NOT NULL,
        name TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (gourmetGauntletId) REFERENCES gauntlet(id),
        FOREIGN KEY (iconImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS gauntlet_stats_sections (
        id TEXT PRIMARY KEY,
        gourmetGauntletId TEXT NOT NULL,
        title TEXT NOT NULL,
        FOREIGN KEY (gourmetGauntletId) REFERENCES gauntlet(id)
    )`,
	`CREATE TABLE IF NOT EXISTS gauntlet_stats (
        id TEXT PRIMARY KEY,
        statsSectionId TEXT NOT NULL,
        stat TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (statsSectionId) REFERENCES gauntlet_stats_sections(id)
    )`,
	`CREATE TABLE IF NOT EXISTS dodgeball_ball_types (
        id TEXT PRIMARY KEY,
        dodgeballDemolitionId TEXT NOT NULL,
        textureImageId TEXT NOT NULL,
        ballType TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (dodgeballDemolitionId) REFERENCES dodgeball(id),
        FOREIGN KEY (textureImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS dodgeball_stats (
        id TEXT PRIMARY KEY,
        dodgeballDemolitionId TEXT NOT NULL,
        stat TEXT NOT NULL,
        effect TEXT NOT NULL,
        FOREIGN KEY (dodgeballDemolitionId) REFERENCES dodgeball(id)
    )`,

	// Grand prix (needs main_events)
	`CREATE TABLE IF NOT EXISTS gameplays (
        id TEXT PRIMARY KEY,
        description TEXT NOT NULL,
        shufflingModes TEXT NOT NULL,
        endingRewards TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS grand_prixes (
        id TEXT PRIMARY KEY,
        introduction TEXT NOT NULL,
        portraitImageId TEXT NOT NULL,
        story TEXT NOT NULL,
        gameplayId TEXT,
        mainEventsId TEXT,
        FOREIGN KEY (gameplayId) REFERENCES gameplays(id),
        FOREIGN KEY (mainEventsId) REFERENCES main_events(id),
        FOREIGN KEY (portraitImageId) REFERENCES basic_images(id)
    )`,
	// gamemodeId is polymorphic: it points to hurdles/baskets/gauntlet/dodgeball ids,
	// so no single FOREIGN KEY can be declared for it.
	`CREATE TABLE IF NOT EXISTS cameos (
        id TEXT PRIMARY KEY,
        gamemodeId TEXT NOT NULL,
        name TEXT NOT NULL
    )`,
	// Each gamemode owns exactly one gallery (galleries.gamemodeId -> gamemodes, 1:1).
	// The images that gallery shows are stored via the gallery_images junction.
	`CREATE TABLE IF NOT EXISTS galleries (
        id TEXT PRIMARY KEY
    )`,
	`CREATE TABLE IF NOT EXISTS gallery_images (
        id TEXT PRIMARY KEY,
        galleryId TEXT NOT NULL,
        basicImageId TEXT NOT NULL,
        FOREIGN KEY (galleryId) REFERENCES galleries(id),
        FOREIGN KEY (basicImageId) REFERENCES basic_images(id)
    )`,
	`CREATE TABLE IF NOT EXISTS skill_special_scalings (
        id TEXT PRIMARY KEY,
        baseValue INTEGER NOT NULL,
        description TEXT NOT NULL
    )`,
	`CREATE TABLE IF NOT EXISTS skill_special_scaling_table_rows (
        id TEXT PRIMARY KEY,
        specialScalingId TEXT NOT NULL,
        multiplier INTEGER NOT NULL,
        stat TEXT NOT NULL,
        total INTEGER NOT NULL,
        FOREIGN KEY (specialScalingId) REFERENCES skill_special_scalings(id)
    )`
];
