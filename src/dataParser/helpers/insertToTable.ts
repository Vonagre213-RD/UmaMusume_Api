import type { TTable } from "../character/mainPage/tables.js";

interface WithId {
    id: string;
}
export function insertToTable<T extends WithId>(table: TTable<T>, indexingValue: string, data: T): string {
    const match = table.index.get(indexingValue);

    if (match) {
        return match;
    }

    table.rows.push(data);
    table.index.set(indexingValue, data.id);

    return data.id;
}

export function isIndexingValueUnique<T extends WithId>(table: TTable<T>, indexingValue: string) {
    const match = table.index.get(indexingValue);

    if (match) {
        return true;
    }

    return false
}
