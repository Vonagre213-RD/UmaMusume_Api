import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "./supportTables.js";

export function parseSupportNames(supportId: string, support: Support): void {
    const row = {
        id: `support_name-${supportTables.supportNames.rows.length}`,
        supportId,
        en: support.names.en,
        jp: support.names.jp
    };

    insertToTable(supportTables.supportNames, row.id, row);
}
