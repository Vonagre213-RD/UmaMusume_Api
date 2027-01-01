export const epithetsQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS epithets (
        id TEXT PRIMARY KEY,
        "epithetId" REAL NOT NULL,
        "iconImageId" TEXT NOT NULL,
        "dispOrder" REAL NOT NULL,
        "rank" TEXT NOT NULL,
        "char" REAL,
        "scenario" REAL,
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS epithet_names (
        id TEXT PRIMARY KEY,
        "epithetId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "enGl" TEXT,
        "jp" TEXT NOT NULL,
        "ko" TEXT,
        "tw" TEXT,
        FOREIGN KEY ("epithetId") REFERENCES epithets(id)
    )`,
    `CREATE TABLE IF NOT EXISTS epithet_conditions (
        id TEXT PRIMARY KEY,
        "epithetId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "enGl" TEXT,
        "jp" TEXT NOT NULL,
        "ko" TEXT,
        "tw" TEXT,
        FOREIGN KEY ("epithetId") REFERENCES epithets(id)
    )`
];

export const epithetsQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_epithets_iconImageId ON epithets ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_epithet_names_epithetId ON epithet_names ("epithetId")`,
    `CREATE INDEX IF NOT EXISTS idx_epithet_conditions_epithetId ON epithet_conditions ("epithetId")`
];
