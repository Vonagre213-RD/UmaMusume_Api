import type {
	TTraineeEvolution,
	TTraineeTrainingEvent,
	TTraineeTrainingEventChoice,
	TTraineeTrainingEventReward,
	TTraineeTrainingEventSection
} from "../../types/dataParser/trainee/trainee.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { traineeTables } from "../../variables/dataParserTables/trainee/traineeTables.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseTraineeEvolutionsAndEvents(traineeId: string, trainee: Trainee): void {
	if (trainee.evolutions) {
		const evolutionRow: TTraineeEvolution = {
			id: `trainee_evolution-${traineeTables.tables.traineeEvolutions.rows.length}`,
			traineeId,
			cardId: trainee.evolutions.card_id ?? null,
			scenarioId: trainee.evolutions.scenario_id ?? null,
			evolutions: JSON.stringify(trainee.evolutions.evolutions)
		};
		insertToTable(traineeTables.tables.traineeEvolutions, evolutionRow.id, evolutionRow);
	}

	for (const section of trainee.trainingEvents) {
		const sectionRow: TTraineeTrainingEventSection = {
			id: `trainee_training_event_section-${traineeTables.tables.traineeTrainingEventSections.rows.length}`,
			traineeId,
			name: section.name
		};
		const sectionId = insertToTable(traineeTables.tables.traineeTrainingEventSections, sectionRow.id, sectionRow);

		for (const event of section.events) {
			const eventRow: TTraineeTrainingEvent = {
				id: `trainee_training_event-${traineeTables.tables.traineeTrainingEvents.rows.length}`,
				eventSectionId: sectionId,
				eventId: event.id,
				rawEventId: event.rawEventId,
				storyId: Number(event.storyId),
				jaName: event.names.ja,
				enName: event.names.en,
				koName: event.names.ko,
				zhTwName: event.names.zh_tw,
				hasChoices: event.hasChoices,
				flags: JSON.stringify(event.flags)
			};
			const trainingEventId = insertToTable(traineeTables.tables.traineeTrainingEvents, eventRow.id, eventRow);

			for (const choice of event.choices) {
				const choiceRow: TTraineeTrainingEventChoice = {
					id: `trainee_training_event_choice-${traineeTables.tables.traineeTrainingEventChoices.rows.length}`,
					trainingEventId,
					rawChoiceId: choice.rawChoiceId,
					choiceIndex: choice.choiceIndex,
					optionText: choice.optionText
				};
				const eventChoiceId = insertToTable(traineeTables.tables.traineeTrainingEventChoices, choiceRow.id, choiceRow);

				for (const reward of choice.rewards) {
					const rewardRow: TTraineeTrainingEventReward = {
						id: `trainee_training_event_reward-${traineeTables.tables.traineeTrainingEventRewards.rows.length}`,
						eventChoiceId,
						type: reward.type ?? null,
						value: reward.value !== undefined ? String(reward.value) : null,
						skillId: reward.skillId ?? null,
						targetCardId: reward.targetCardId ?? null,
						rawRewardId: reward.rawRewardId ?? null
					};
					insertToTable(traineeTables.tables.traineeTrainingEventRewards, rewardRow.id, rewardRow);
				}
			}
		}
	}
}

