import type { TReward } from "../../../types/dataParser/partyDash/stories/story.js";
import type { RewardsEntry } from "../../../types/models/party_dash/events.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parseStoryRewards(rewards: RewardsEntry[]): void {
    const storyId = `story-${storyTables.stories.rows.length}`;

    for (const reward of rewards) {
        const parsedReward: TReward = {
            id: `reward-${storyTables.rewards.rows.length}`,
            storyId,
            chapter: reward.chapter,
            matchCompletion: reward.matchCompletion,
            storyCompletionFirstTime: reward.storyCompletionFirstTime,
            matchCompletionFirstTIme: reward.matchCompletionFirstTIme
        };

        insertToTable(storyTables.rewards, parsedReward.id, parsedReward);
    }
}
