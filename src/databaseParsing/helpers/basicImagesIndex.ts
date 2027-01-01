import type { DatabaseSync } from "node:sqlite";

export const basicImagesIndex = new Map<string, Record<string, unknown>>();

export function indexBasicImages(database: DatabaseSync): void {
    basicImagesIndex.clear();
    const rows = database.prepare(`SELECT * FROM basic_images`).all() as Record<string, unknown>[];

    for (const row of rows) {
        basicImagesIndex.set(String(row.id), row);
    }
}

