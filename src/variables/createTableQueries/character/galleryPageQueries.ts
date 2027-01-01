export const galleryPageQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS gallery_pages (
        id TEXT PRIMARY KEY,
        "characterId" TEXT NOT NULL,
        FOREIGN KEY ("characterId") REFERENCES characters(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gallery_sections (
        id TEXT PRIMARY KEY,
        "galleryPageId" TEXT NOT NULL,
        "sectionName" TEXT NOT NULL,
        FOREIGN KEY ("galleryPageId") REFERENCES gallery_pages(id)
    )`,
    `CREATE TABLE IF NOT EXISTS gallery_section_images (
        id TEXT PRIMARY KEY,
        "sectionId" TEXT NOT NULL,
        "basicImageId" TEXT NOT NULL,
        FOREIGN KEY ("sectionId") REFERENCES gallery_sections(id),
        FOREIGN KEY ("basicImageId") REFERENCES basic_images(id)
    )`
];

export const galleryPageQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_gallery_pages_characterId ON gallery_pages ("characterId")`,
    `CREATE INDEX IF NOT EXISTS idx_gallery_sections_galleryPageId ON gallery_sections ("galleryPageId")`,
    `CREATE INDEX IF NOT EXISTS idx_gallery_section_images_sectionId ON gallery_section_images ("sectionId")`,
    `CREATE INDEX IF NOT EXISTS idx_gallery_section_images_basicImageId ON gallery_section_images ("basicImageId")`
];
