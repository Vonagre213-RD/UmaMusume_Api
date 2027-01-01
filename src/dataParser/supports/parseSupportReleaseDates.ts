import type { TSupportReleaseDate } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";

export function parseSupportReleaseDates(supportId: string, support: Support): void {
	const row: TSupportReleaseDate = {
		id: `support_release_date-${supportTables.tables.supportReleaseDates.rows.length}`,
		supportId,
		en: support.releaseDates.en,
		jp: support.releaseDates.jp,
		ko: support.releaseDates.ko,
		tw: support.releaseDates.tw
	};

	insertToTable(supportTables.tables.supportReleaseDates, row.id, row);
}
