export const scenariosQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS scenarios (
        id TEXT PRIMARY KEY,
        "name" TEXT NOT NULL,
        "logoImageId" TEXT NOT NULL,
        "releaseDate" TEXT NOT NULL,
        "hasSecretEvents" TEXT NOT NULL,
        "statsCapId" TEXT NOT NULL,
        FOREIGN KEY ("logoImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("statsCapId") REFERENCES scenario_stats_caps(id)
    )`,
    `CREATE TABLE IF NOT EXISTS scenario_stats_caps (
        id TEXT PRIMARY KEY,
        "scenarioId" TEXT NOT NULL,
        "speed" REAL NOT NULL,
        "stamina" REAL NOT NULL,
        "power" REAL NOT NULL,
        "guts" REAL NOT NULL,
        "wit" REAL NOT NULL,
        FOREIGN KEY ("scenarioId") REFERENCES scenarios(id)
    )`,
    `CREATE TABLE IF NOT EXISTS scenario_links (
        id TEXT PRIMARY KEY,
        "scenarioId" TEXT NOT NULL,
        "link" TEXT NOT NULL,
        FOREIGN KEY ("scenarioId") REFERENCES scenarios(id)
    )`
];

export const scenariosQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_scenarios_logoImageId ON scenarios ("logoImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_scenarios_statsCapId ON scenarios ("statsCapId")`,
    `CREATE INDEX IF NOT EXISTS idx_scenario_stats_caps_scenarioId ON scenario_stats_caps ("scenarioId")`,
    `CREATE INDEX IF NOT EXISTS idx_scenario_links_scenarioId ON scenario_links ("scenarioId")`
];
