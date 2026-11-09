import type { StatGain, StatGainBlock } from "../../types/supports/support.js";
import type { RawSupportCard, RawSupportCardStatGain } from "../../types/tempData/rawSupportCard.js";
import { HINT_CODES } from "../../variables/hintCodes.js";

export function getSupportStats(support: RawSupportCard): StatGainBlock[] | null {
    const hintOthers = support.hints?.hint_others;

    if (!hintOthers?.length) {
        return null;
    }

    const toStatGain = (gain: RawSupportCardStatGain): StatGain => ({
        name: HINT_CODES.get(gain.hint_type) ?? "unknown",
        values: [gain.hint_value]
    });

    const blocks: StatGainBlock[] = [];
    const baseGains: RawSupportCardStatGain[] = [];

    for (const hintOther of hintOthers) {
        if (Array.isArray(hintOther)) {
            blocks.push({ unlocksAt: 0, stats: hintOther.map(toStatGain) });
        } else if ("level" in hintOther) {
            blocks.push({ unlocksAt: hintOther.level, stats: hintOther.stats.map(toStatGain) });
        } else {
            baseGains.push(hintOther);
        }
    }

    if (baseGains.length > 0) {
        blocks.push({ unlocksAt: 0, stats: baseGains.map(toStatGain) });
    }

    return blocks;
}
