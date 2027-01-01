import type {
	TTrainee,
	TTraineeAptitudes,
	TTraineeEventStatuses,
	TTraineeEvolution,
	TTraineeInitialStatsByStarLevel,
	TTraineeInitialStatsBonus,
	TTraineeNames,
	TTraineeObjective,
	TTraineeRelease,
	TTraineeSkills,
	TTraineeTitles,
	TTraineeTrainingEvent,
	TTraineeTrainingEventChoice,
	TTraineeTrainingEventReward,
	TTraineeTrainingEventSection
} from "../../../types/dataParser/trainee/trainee.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type TraineeTableType = TTablesContainer & {
	tables: {
		trainees: TTable<TTrainee>;
		traineeEventStatuses: TTable<TTraineeEventStatuses>;
		traineeReleases: TTable<TTraineeRelease>;
		traineeNames: TTable<TTraineeNames>;
		traineeTitles: TTable<TTraineeTitles>;
		traineeAptitudes: TTable<TTraineeAptitudes>;
		traineeInitialStatsBonuses: TTable<TTraineeInitialStatsBonus>;
		traineeInitialStatsByStarLevel: TTable<TTraineeInitialStatsByStarLevel>;
		traineeSkills: TTable<TTraineeSkills>;
		traineeObjectives: TTable<TTraineeObjective>;
		traineeEvolutions: TTable<TTraineeEvolution>;
		traineeTrainingEventSections: TTable<TTraineeTrainingEventSection>;
		traineeTrainingEvents: TTable<TTraineeTrainingEvent>;
		traineeTrainingEventChoices: TTable<TTraineeTrainingEventChoice>;
		traineeTrainingEventRewards: TTable<TTraineeTrainingEventReward>;
	};
};

export const traineeTables: TraineeTableType = {
	sectionName: "trainees",
	tables: {
		trainees: { rows: [], index: new Map(), sqlTableName: "trainees", order: 1 },
		traineeEventStatuses: { rows: [], index: new Map(), sqlTableName: "trainee_event_statuses", order: 2 },
		traineeReleases: { rows: [], index: new Map(), sqlTableName: "trainee_releases", order: 2 },
		traineeNames: { rows: [], index: new Map(), sqlTableName: "trainee_names", order: 2 },
		traineeTitles: { rows: [], index: new Map(), sqlTableName: "trainee_titles", order: 2 },
		traineeAptitudes: { rows: [], index: new Map(), sqlTableName: "trainee_aptitudes", order: 2 },
		traineeInitialStatsBonuses: { rows: [], index: new Map(), sqlTableName: "trainee_initial_stats_bonuses", order: 2 },
		traineeInitialStatsByStarLevel: { rows: [], index: new Map(), sqlTableName: "trainee_initial_stats_by_star_level", order: 2 },
		traineeSkills: { rows: [], index: new Map(), sqlTableName: "trainee_skills", order: 2 },
		traineeObjectives: { rows: [], index: new Map(), sqlTableName: "trainee_objectives", order: 2 },
		traineeEvolutions: { rows: [], index: new Map(), sqlTableName: "trainee_evolutions", order: 2 },
		traineeTrainingEventSections: { rows: [], index: new Map(), sqlTableName: "trainee_training_event_sections", order: 2 },
		traineeTrainingEvents: { rows: [], index: new Map(), sqlTableName: "trainee_training_events", order: 3 },
		traineeTrainingEventChoices: { rows: [], index: new Map(), sqlTableName: "trainee_training_event_choices", order: 4 },
		traineeTrainingEventRewards: { rows: [], index: new Map(), sqlTableName: "trainee_training_event_rewards", order: 5 }
	}
};

