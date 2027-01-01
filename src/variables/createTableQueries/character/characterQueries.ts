export const characterQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS characters (
        id TEXT PRIMARY KEY,
        "name" TEXT NOT NULL,
        "franchise" TEXT NOT NULL,
        "mainPageId" TEXT,
        "galleryPageId" TEXT,
        "irlPageId" TEXT,
        "partyDashCharacterId" TEXT,
        FOREIGN KEY ("mainPageId") REFERENCES main_pages(id),
        FOREIGN KEY ("galleryPageId") REFERENCES gallery_pages(id),
        FOREIGN KEY ("irlPageId") REFERENCES irl_pages(id),
        FOREIGN KEY ("partyDashCharacterId") REFERENCES team_members(id)
    )`
];

export const characterQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_characters_mainPageId ON characters ("mainPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_characters_galleryPageId ON characters ("galleryPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_characters_irlPageId ON characters ("irlPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_characters_partyDashCharacterId ON characters ("partyDashCharacterId")`
];
