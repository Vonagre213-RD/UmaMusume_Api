export function parseFromSql(value: unknown): unknown {
    if (typeof value !== "string") {
        return value;
    }

    if (value === "true" || value === "false") {
        return JSON.parse(value);
    }

    if ((value.startsWith("[") && value.endsWith("]")) || (value.startsWith("{") && value.endsWith("}"))) {
        try {
            return JSON.parse(value);
        } catch {
            return value;
        }
    }

    return value;
}

