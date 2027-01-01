import type { TSupportStatGain, TSupportStatGainBlock } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";

export function parseSupportStats(support: Support): void {
	const id = `support-${supportTables.tables.supports.rows.length}`;

	if (support.stats) {
		for (const stat of support.stats) {
			const parsedStat: TSupportStatGainBlock = {
				id: `support_stat_gain_block-${supportTables.tables.supportStatGainBlocks.rows.length}`,
				supportId: id,
				unlocksAt: stat.unlocksAt
			};

			insertToTable(supportTables.tables.supportStatGainBlocks, parsedStat.id, parsedStat);

			for (const statGain of stat.stats) {
				const parsedStatGain: TSupportStatGain = {
					id: `support_stat_gain-${supportTables.tables.supportStatGains.rows.length}`,
					statGainBlockId: parsedStat.id,
					name: statGain.name,
					statValues: JSON.stringify(statGain.values)
				};

				insertToTable(supportTables.tables.supportStatGains, parsedStatGain.id, parsedStatGain);
			}
		}
	}
}
