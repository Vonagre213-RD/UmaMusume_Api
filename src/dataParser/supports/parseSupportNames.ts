import type { TSupportName } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";

export function parseSupportNames(supportId: string, support: Support): void {
	const row: TSupportName = {
		id: `support_name-${supportTables.tables.supportNames.rows.length}`,
		supportId,
		en: support.names.en,
		jp: support.names.jp,
		ko: support.names.ko,
		tw: support.names.tw
	};

	insertToTable(supportTables.tables.supportNames, row.id, row);
}
