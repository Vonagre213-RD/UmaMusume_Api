export function toSqlValue(value: unknown): string | number | null {
    if (value === null || value === undefined) {
        return null;
    }
    if (typeof value === "boolean") {
        return value ? "true" : "false";
    }
    if (typeof value === "number") {
        return Number.isNaN(value) ? null : value;
    }
    return String(value);
}

