import { stringToCamelCase } from "../../scraper/helpers/string_to_camel_case.js";

export function getIncomingFieldKey(parentTable: string, incomingTable: string): string {
    const singularParent = parentTable
        .replace(/ies$/, "y")
        .replace(/(ss|sh|ch|x|z)es$/, "$1")
        .replace(/s$/, "");
    const prefix = `${singularParent}_`;
    const cleanName = incomingTable.startsWith(prefix)
        ? incomingTable.slice(prefix.length)
        : incomingTable;
    return stringToCamelCase(cleanName, "_");
}

