import type { TSupportEvent, TSupportEventChoice, TSupportEventReward, TSupportEventSection } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";

export function parseSupportEvents(support: Support): void {
	const supportId = `support-${supportTables.tables.supports.rows.length}`;

	for (const section of support.events) {
		const sectionRow: TSupportEventSection = {
			id: `support_event_section-${supportTables.tables.supportEventSections.rows.length}`,
			supportId,
			name: section.name
		};

		const sectionId = insertToTable(supportTables.tables.supportEventSections, sectionRow.id, sectionRow);

		for (const event of section.events) {
			const eventRow: TSupportEvent = {
				id: `support_event-${supportTables.tables.supportEvents.rows.length}`,
				eventSectionId: sectionId,
				eventId: event.id,
				rawEventId: event.rawEventId,
				storyId: event.storyId,
				jaName: event.names.ja,
				enName: event.names.en,
				koName: event.names.ko,
				zhTwName: event.names.zh_tw,
				hasChoices: event.hasChoices,
				flags: JSON.stringify(event.flags)
			};

			const supportEventId = insertToTable(supportTables.tables.supportEvents, eventRow.id, eventRow);

			for (const choice of event.choices) {
				const choiceRow: TSupportEventChoice = {
					id: `support_event_choice-${supportTables.tables.supportEventChoices.rows.length}`,
					supportEventId,
					rawChoiceId: choice.rawChoiceId,
					choiceIndex: choice.choiceIndex,
					optionText: choice.optionText
				};

				const eventChoiceId = insertToTable(supportTables.tables.supportEventChoices, choiceRow.id, choiceRow);

				for (const reward of choice.rewards) {
					const rewardRow: TSupportEventReward = {
						id: `support_event_reward-${supportTables.tables.supportEventRewards.rows.length}`,
						eventChoiceId,
						type: reward.type ?? null,
						value: reward.value !== undefined ? String(reward.value) : null,
						skillId: reward.skillId ?? null,
						targetCardId: reward.targetCardId ?? null,
						rawRewardId: reward.rawRewardId ?? null
					};

					insertToTable(supportTables.tables.supportEventRewards, rewardRow.id, rewardRow);
				}
			}
		}
	}
}
