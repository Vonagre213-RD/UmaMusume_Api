import type { TTraineeAptitudes, TTraineeInitialStatsBonus, TTraineeInitialStatsByStarLevel } from "../../types/dataParser/trainee/trainee.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { traineeTables } from "../../variables/dataParserTables/trainee/traineeTables.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseTraineeStats(traineeId: string, trainee: Trainee): void {
	const aptitudesRow: TTraineeAptitudes = {
		id: `trainee_aptitudes-${traineeTables.tables.traineeAptitudes.rows.length}`,
		traineeId,
		turfAptitude: trainee.aptitudes.surface.turf,
		dirtAptitude: trainee.aptitudes.surface.dirt,
		sprintAptitude: trainee.aptitudes.distance.sprint,
		mileAptitude: trainee.aptitudes.distance.mile,
		middleAptitude: trainee.aptitudes.distance.middle,
		longAptitude: trainee.aptitudes.distance.long,
		frontAptitude: trainee.aptitudes.strategy.front,
		paceAptitude: trainee.aptitudes.strategy.pace,
		lateAptitude: trainee.aptitudes.strategy.late,
		endAptitude: trainee.aptitudes.strategy.end
	};
	insertToTable(traineeTables.tables.traineeAptitudes, aptitudesRow.id, aptitudesRow);

	const bonusRow: TTraineeInitialStatsBonus = {
		id: `trainee_initial_stats_bonus-${traineeTables.tables.traineeInitialStatsBonuses.rows.length}`,
		traineeId,
		speed: trainee.initialStats.bonuses.speed,
		stamina: trainee.initialStats.bonuses.stamina,
		power: trainee.initialStats.bonuses.power,
		wit: trainee.initialStats.bonuses.wit,
		guts: trainee.initialStats.bonuses.guts
	};
	insertToTable(traineeTables.tables.traineeInitialStatsBonuses, bonusRow.id, bonusRow);

	for (const statEntry of trainee.initialStats.stats) {
		const statRow: TTraineeInitialStatsByStarLevel = {
			id: `trainee_initial_stats_by_star_level-${traineeTables.tables.traineeInitialStatsByStarLevel.rows.length}`,
			traineeId,
			starLevel: statEntry.starLevel,
			speed: statEntry.stats.speed,
			stamina: statEntry.stats.stamina,
			power: statEntry.stats.power,
			wit: statEntry.stats.wit,
			guts: statEntry.stats.guts
		};
		insertToTable(traineeTables.tables.traineeInitialStatsByStarLevel, statRow.id, statRow);
	}
}

