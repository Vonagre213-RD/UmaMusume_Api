export const itemsQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS items (
        id TEXT PRIMARY KEY,
        "itemId" REAL NOT NULL,
        "iconImageId" TEXT NOT NULL,
        "type" REAL NOT NULL,
        "cap" REAL NOT NULL,
        "inactive" TEXT NOT NULL,
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS item_names (
        id TEXT PRIMARY KEY,
        "itemTableId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "enGl" TEXT,
        "jp" TEXT NOT NULL,
        "ko" TEXT,
        "tw" TEXT,
        FOREIGN KEY ("itemTableId") REFERENCES items(id)
    )`,
    `CREATE TABLE IF NOT EXISTS item_descriptions (
        id TEXT PRIMARY KEY,
        "itemTableId" TEXT NOT NULL,
        "en" TEXT NOT NULL,
        "enGl" TEXT,
        "jp" TEXT,
        "ko" TEXT,
        "tw" TEXT,
        FOREIGN KEY ("itemTableId") REFERENCES items(id)
    )`,
    `CREATE TABLE IF NOT EXISTS item_uses (
        id TEXT PRIMARY KEY,
        "itemTableId" TEXT NOT NULL,
        "use" TEXT NOT NULL,
        FOREIGN KEY ("itemTableId") REFERENCES items(id)
    )`,
    `CREATE TABLE IF NOT EXISTS item_how_to_gets (
        id TEXT PRIMARY KEY,
        "itemTableId" TEXT NOT NULL,
        "method" TEXT NOT NULL,
        FOREIGN KEY ("itemTableId") REFERENCES items(id)
    )`
];

export const itemsQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_items_iconImageId ON items ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_item_names_itemTableId ON item_names ("itemTableId")`,
    `CREATE INDEX IF NOT EXISTS idx_item_descriptions_itemTableId ON item_descriptions ("itemTableId")`,
    `CREATE INDEX IF NOT EXISTS idx_item_uses_itemTableId ON item_uses ("itemTableId")`,
    `CREATE INDEX IF NOT EXISTS idx_item_how_to_gets_itemTableId ON item_how_to_gets ("itemTableId")`
];
