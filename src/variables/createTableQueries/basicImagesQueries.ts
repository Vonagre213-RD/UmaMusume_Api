export const basicImagesQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS basic_images (
        id TEXT PRIMARY KEY,
        "name" TEXT NOT NULL,
        "url" TEXT NOT NULL,
        "path" TEXT NOT NULL
    )`
];

export const basicImagesQueriesIndexes: string[] = [

];
