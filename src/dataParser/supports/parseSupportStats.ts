import type { TSupportStatGain, TSupportStatGainBlock } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "./supportTables.js";

export function parseSupportStats(support: Support): void {
    const id = `support-${supportTables.supports.rows.length}`;

    if (support.stats) {
        for (const stat of support.stats) {
            const parsedStat: TSupportStatGainBlock = {
                id: `support_stat_gain_block-${supportTables.supportStatGainBlocks.rows.length}`,
                supportId: id,
                unlocksAt: stat.unlocksAt
            };

            insertToTable(supportTables.supportStatGainBlocks, parsedStat.id, parsedStat);

            for (const statGain of stat.stats) {
                const parsedStatGain: TSupportStatGain = {
                    id: `support_stat_gain-${supportTables.supportStatGains.rows.length}`,
                    statGainBlockId: parsedStat.id,
                    name: statGain.name,
                    values: JSON.stringify(statGain.values)
                };

                insertToTable(supportTables.supportStatGains, parsedStatGain.id, parsedStatGain)
            }
        }
    }
}
