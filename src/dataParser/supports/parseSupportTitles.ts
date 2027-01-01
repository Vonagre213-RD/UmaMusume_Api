import type { TSupportTitle } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseSupportTitles(supportId: string, support: Support): void {
	const row: TSupportTitle = {
		id: `support_title-${supportTables.tables.supportTitles.rows.length}`,
		supportId,
		en: support.titles.en,
		jp: support.titles.jp,
		ko: support.titles.ko,
		tw: support.titles.tw
	};

	insertToTable(supportTables.tables.supportTitles, row.id, row);
}

