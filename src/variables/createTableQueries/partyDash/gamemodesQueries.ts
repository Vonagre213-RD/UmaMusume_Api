export const gamemodesQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS gameplays (
        id TEXT PRIMARY KEY,
        "slapdashGrandPrixId" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "shufflingModes" TEXT NOT NULL,
        "endingRewards" TEXT NOT NULL,
        FOREIGN KEY ("slapdashGrandPrixId") REFERENCES grand_prixes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS main_events (
        id TEXT PRIMARY KEY,
        "slapdashGrandPrixId" TEXT NOT NULL,
        FOREIGN KEY ("slapdashGrandPrixId") REFERENCES grand_prixes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS how_to_plays (
        id TEXT PRIMARY KEY,
        "eventId" TEXT NOT NULL,
        "description" TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS galleries (
        id TEXT PRIMARY KEY,
        "eventId" TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS grand_prixes (
        id TEXT PRIMARY KEY,
        "partyDashId" TEXT NOT NULL,
        "introduction" TEXT NOT NULL,
        "portraitImageId" TEXT NOT NULL,
        "gameplayId" TEXT NOT NULL,
        "mainEventsId" TEXT NOT NULL,
        FOREIGN KEY ("partyDashId") REFERENCES party_dashes(id),
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("gameplayId") REFERENCES gameplays(id),
        FOREIGN KEY ("mainEventsId") REFERENCES main_events(id)
    )`,
    `CREATE TABLE IF NOT EXISTS succession_orders (
        id TEXT PRIMARY KEY,
        "gameplayId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("gameplayId") REFERENCES gameplays(id)
    )`,
    `CREATE TABLE IF NOT EXISTS scoring_systems (
        id TEXT PRIMARY KEY,
        "gameplayId" TEXT NOT NULL,
        "placing" REAL NOT NULL,
        "pointsGained" REAL NOT NULL,
        FOREIGN KEY ("gameplayId") REFERENCES gameplays(id)
    )`,
    `CREATE TABLE IF NOT EXISTS individual_awards (
        id TEXT PRIMARY KEY,
        "gameplayId" TEXT NOT NULL,
        "award" TEXT NOT NULL,
        "pointsGained" TEXT NOT NULL,
        FOREIGN KEY ("gameplayId") REFERENCES gameplays(id)
    )`,
    `CREATE TABLE IF NOT EXISTS instructions (
        id TEXT PRIMARY KEY,
        "howToPlayId" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        FOREIGN KEY ("howToPlayId") REFERENCES how_to_plays(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gallery_images (
        id TEXT PRIMARY KEY,
        "galleryId" TEXT NOT NULL,
        "basicImageId" TEXT NOT NULL,
        FOREIGN KEY ("galleryId") REFERENCES galleries(id),
        FOREIGN KEY ("basicImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS hurdles (
        id TEXT PRIMARY KEY,
        "mainEventsId" TEXT NOT NULL,
        "introduction" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "iconImageId" TEXT,
        "portraitImageId" TEXT NOT NULL,
        "howToPlayId" TEXT NOT NULL,
        "galleryId" TEXT,
        FOREIGN KEY ("mainEventsId") REFERENCES main_events(id),
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("howToPlayId") REFERENCES how_to_plays(id),
        FOREIGN KEY ("galleryId") REFERENCES galleries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS baskets (
        id TEXT PRIMARY KEY,
        "mainEventsId" TEXT NOT NULL,
        "introduction" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "iconImageId" TEXT,
        "portraitImageId" TEXT NOT NULL,
        "howToPlayId" TEXT NOT NULL,
        "galleryId" TEXT,
        FOREIGN KEY ("mainEventsId") REFERENCES main_events(id),
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("howToPlayId") REFERENCES how_to_plays(id),
        FOREIGN KEY ("galleryId") REFERENCES galleries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gauntlet (
        id TEXT PRIMARY KEY,
        "mainEventsId" TEXT NOT NULL,
        "introduction" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "iconImageId" TEXT,
        "portraitImageId" TEXT NOT NULL,
        "howToPlayId" TEXT NOT NULL,
        "galleryId" TEXT,
        FOREIGN KEY ("mainEventsId") REFERENCES main_events(id),
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("howToPlayId") REFERENCES how_to_plays(id),
        FOREIGN KEY ("galleryId") REFERENCES galleries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS dodgeball (
        id TEXT PRIMARY KEY,
        "mainEventsId" TEXT NOT NULL,
        "introduction" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "iconImageId" TEXT,
        "portraitImageId" TEXT NOT NULL,
        "howToPlayId" TEXT NOT NULL,
        "galleryId" TEXT,
        FOREIGN KEY ("mainEventsId") REFERENCES main_events(id),
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("portraitImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("howToPlayId") REFERENCES how_to_plays(id),
        FOREIGN KEY ("galleryId") REFERENCES galleries(id)
    )`,
    `CREATE TABLE IF NOT EXISTS grand_prix_story_lines (
        id TEXT PRIMARY KEY,
        "slapdashGrandPrixId" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        FOREIGN KEY ("slapdashGrandPrixId") REFERENCES grand_prixes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS cameos (
        id TEXT PRIMARY KEY,
        "eventId" TEXT NOT NULL,
        "name" TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS hurdle_items (
        id TEXT PRIMARY KEY,
        "hurtlingHurdlesId" TEXT NOT NULL,
        "iconImageId" TEXT NOT NULL,
        "itemName" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("hurtlingHurdlesId") REFERENCES hurdles(id),
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS hurdle_stats (
        id TEXT PRIMARY KEY,
        "hurtlingHurdlesId" TEXT NOT NULL,
        "stat" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("hurtlingHurdlesId") REFERENCES hurdles(id)
    )`,
    `CREATE TABLE IF NOT EXISTS basket_field_effects (
        id TEXT PRIMARY KEY,
        "blazingBasketsId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("blazingBasketsId") REFERENCES baskets(id)
    )`,
    `CREATE TABLE IF NOT EXISTS basket_ball_types (
        id TEXT PRIMARY KEY,
        "blazingBasketsId" TEXT NOT NULL,
        "textureImageId" TEXT NOT NULL,
        "ballType" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("blazingBasketsId") REFERENCES baskets(id),
        FOREIGN KEY ("textureImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS basket_stats (
        id TEXT PRIMARY KEY,
        "blazingBasketsId" TEXT NOT NULL,
        "stat" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("blazingBasketsId") REFERENCES baskets(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gauntlet_special_dishes (
        id TEXT PRIMARY KEY,
        "gourmetGauntletId" TEXT NOT NULL,
        "iconImageId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("gourmetGauntletId") REFERENCES gauntlet(id),
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gauntlet_stats_sections (
        id TEXT PRIMARY KEY,
        "gourmetGauntletId" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        FOREIGN KEY ("gourmetGauntletId") REFERENCES gauntlet(id)
    )`,
    `CREATE TABLE IF NOT EXISTS dodgeball_ball_types (
        id TEXT PRIMARY KEY,
        "dodgeballDemolitionId" TEXT NOT NULL,
        "textureImageId" TEXT NOT NULL,
        "ballType" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("dodgeballDemolitionId") REFERENCES dodgeball(id),
        FOREIGN KEY ("textureImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS dodgeball_stats (
        id TEXT PRIMARY KEY,
        "dodgeballDemolitionId" TEXT NOT NULL,
        "stat" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("dodgeballDemolitionId") REFERENCES dodgeball(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gauntlet_stats (
        id TEXT PRIMARY KEY,
        "statsSectionId" TEXT NOT NULL,
        "stat" TEXT NOT NULL,
        "effect" TEXT NOT NULL,
        FOREIGN KEY ("statsSectionId") REFERENCES gauntlet_stats_sections(id)
    )`
];

export const gamemodesQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_gameplays_slapdashGrandPrixId ON gameplays ("slapdashGrandPrixId")`,
    `CREATE INDEX IF NOT EXISTS idx_main_events_slapdashGrandPrixId ON main_events ("slapdashGrandPrixId")`,
    `CREATE INDEX IF NOT EXISTS idx_grand_prixes_partyDashId ON grand_prixes ("partyDashId")`,
    `CREATE INDEX IF NOT EXISTS idx_grand_prixes_portraitImageId ON grand_prixes ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_grand_prixes_gameplayId ON grand_prixes ("gameplayId")`,
    `CREATE INDEX IF NOT EXISTS idx_grand_prixes_mainEventsId ON grand_prixes ("mainEventsId")`,
    `CREATE INDEX IF NOT EXISTS idx_succession_orders_gameplayId ON succession_orders ("gameplayId")`,
    `CREATE INDEX IF NOT EXISTS idx_scoring_systems_gameplayId ON scoring_systems ("gameplayId")`,
    `CREATE INDEX IF NOT EXISTS idx_individual_awards_gameplayId ON individual_awards ("gameplayId")`,
    `CREATE INDEX IF NOT EXISTS idx_instructions_howToPlayId ON instructions ("howToPlayId")`,
    `CREATE INDEX IF NOT EXISTS idx_gallery_images_galleryId ON gallery_images ("galleryId")`,
    `CREATE INDEX IF NOT EXISTS idx_gallery_images_basicImageId ON gallery_images ("basicImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdles_mainEventsId ON hurdles ("mainEventsId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdles_iconImageId ON hurdles ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdles_portraitImageId ON hurdles ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdles_howToPlayId ON hurdles ("howToPlayId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdles_galleryId ON hurdles ("galleryId")`,
    `CREATE INDEX IF NOT EXISTS idx_baskets_mainEventsId ON baskets ("mainEventsId")`,
    `CREATE INDEX IF NOT EXISTS idx_baskets_iconImageId ON baskets ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_baskets_portraitImageId ON baskets ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_baskets_howToPlayId ON baskets ("howToPlayId")`,
    `CREATE INDEX IF NOT EXISTS idx_baskets_galleryId ON baskets ("galleryId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_mainEventsId ON gauntlet ("mainEventsId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_iconImageId ON gauntlet ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_portraitImageId ON gauntlet ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_howToPlayId ON gauntlet ("howToPlayId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_galleryId ON gauntlet ("galleryId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_mainEventsId ON dodgeball ("mainEventsId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_iconImageId ON dodgeball ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_portraitImageId ON dodgeball ("portraitImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_howToPlayId ON dodgeball ("howToPlayId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_galleryId ON dodgeball ("galleryId")`,
    `CREATE INDEX IF NOT EXISTS idx_grand_prix_story_lines_slapdashGrandPrixId ON grand_prix_story_lines ("slapdashGrandPrixId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdle_items_hurtlingHurdlesId ON hurdle_items ("hurtlingHurdlesId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdle_items_iconImageId ON hurdle_items ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_hurdle_stats_hurtlingHurdlesId ON hurdle_stats ("hurtlingHurdlesId")`,
    `CREATE INDEX IF NOT EXISTS idx_basket_field_effects_blazingBasketsId ON basket_field_effects ("blazingBasketsId")`,
    `CREATE INDEX IF NOT EXISTS idx_basket_ball_types_blazingBasketsId ON basket_ball_types ("blazingBasketsId")`,
    `CREATE INDEX IF NOT EXISTS idx_basket_ball_types_textureImageId ON basket_ball_types ("textureImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_basket_stats_blazingBasketsId ON basket_stats ("blazingBasketsId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_special_dishes_gourmetGauntletId ON gauntlet_special_dishes ("gourmetGauntletId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_special_dishes_iconImageId ON gauntlet_special_dishes ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_stats_sections_gourmetGauntletId ON gauntlet_stats_sections ("gourmetGauntletId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_ball_types_dodgeballDemolitionId ON dodgeball_ball_types ("dodgeballDemolitionId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_ball_types_textureImageId ON dodgeball_ball_types ("textureImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_dodgeball_stats_dodgeballDemolitionId ON dodgeball_stats ("dodgeballDemolitionId")`,
    `CREATE INDEX IF NOT EXISTS idx_gauntlet_stats_statsSectionId ON gauntlet_stats ("statsSectionId")`
];
