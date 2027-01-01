import type { TReward } from "../../../types/dataParser/partyDash/stories/story.js";
import type { RewardsEntry } from "../../../types/models/party_dash/events.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";

export function parseStoryRewards(rewards: RewardsEntry[]): void {
	const storyId = `story-${storyTables.tables.stories.rows.length}`;

	for (const reward of rewards) {
		const parsedReward: TReward = {
			id: `reward-${storyTables.tables.rewards.rows.length}`,
			storyId,
			chapter: reward.chapter,
			matchCompletion: reward.matchCompletion,
			storyCompletionFirstTime: reward.storyCompletionFirstTime,
			matchCompletionFirstTime: reward.matchCompletionFirstTIme
		};

		insertToTable(storyTables.tables.rewards, parsedReward.id, parsedReward);
	}
}
