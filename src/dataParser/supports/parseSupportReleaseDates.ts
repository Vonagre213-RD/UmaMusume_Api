import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "./supportTables.js";

export function parseSupportReleaseDates(supportId: string, support: Support): void {
    const row = {
        id: `support_release_date-${supportTables.supportReleaseDates.rows.length}`,
        supportId,
        en: support.releaseDates.en,
        jp: support.releaseDates.jp
    };

    insertToTable(supportTables.supportReleaseDates, row.id, row);
}
