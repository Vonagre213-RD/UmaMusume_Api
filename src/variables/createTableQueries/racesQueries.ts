export const racesQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS races (
        id TEXT PRIMARY KEY,
        "iconImageId" TEXT NOT NULL,
        "year" TEXT NOT NULL,
        "turn" TEXT NOT NULL,
        "surface" TEXT NOT NULL,
        "track" TEXT NOT NULL,
        "type" TEXT NOT NULL,
        "distance" TEXT NOT NULL,
        "gradeImageId" TEXT NOT NULL,
        "grade" TEXT NOT NULL,
        "direction" TEXT NOT NULL,
        "raceNamesId" TEXT NOT NULL,
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("gradeImageId") REFERENCES basic_images(id),
        FOREIGN KEY ("raceNamesId") REFERENCES race_names(id)
    )`,
    `CREATE TABLE IF NOT EXISTS race_names (
        id TEXT PRIMARY KEY,
        "raceId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "jp" TEXT NOT NULL,
        FOREIGN KEY ("raceId") REFERENCES races(id)
    )`
];

export const racesQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_races_iconImageId ON races ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_races_gradeImageId ON races ("gradeImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_races_raceNamesId ON races ("raceNamesId")`,
    `CREATE INDEX IF NOT EXISTS idx_race_names_raceId ON race_names ("raceId")`
];
