import type { TTraineeObjective, TTraineeSkills } from "../../types/dataParser/trainee/trainee.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { traineeTables } from "../../variables/dataParserTables/trainee/traineeTables.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseTraineeSkillsAndObjectives(traineeId: string, trainee: Trainee): void {
	const skillsRow: TTraineeSkills = {
		id: `trainee_skills-${traineeTables.tables.traineeSkills.rows.length}`,
		traineeId,
		awakeningsSkills: JSON.stringify(trainee.skills.awakeningsSkills),
		awakeningsSkillsEn: trainee.skills.awakeningsSkillsEn ? JSON.stringify(trainee.skills.awakeningsSkillsEn) : null,
		awakeningsSkillsKo: trainee.skills.awakeningsSkillsKo ? JSON.stringify(trainee.skills.awakeningsSkillsKo) : null,
		awakeningsSkillsTw: trainee.skills.awakeningsSkillsTw ? JSON.stringify(trainee.skills.awakeningsSkillsTw) : null,
		evolutionSkill: JSON.stringify(trainee.skills.evolutionSkill),
		uniqueSkills: JSON.stringify(trainee.skills.uniqueSkills),
		innateSkills: JSON.stringify(trainee.skills.innateSkills),
		eventSkills: JSON.stringify(trainee.skills.eventSkills)
	};
	insertToTable(traineeTables.tables.traineeSkills, skillsRow.id, skillsRow);

	for (const objective of trainee.objectives) {
		const objectiveRow: TTraineeObjective = {
			id: `trainee_objective-${traineeTables.tables.traineeObjectives.rows.length}`,
			traineeId,
			goal: objective.goal,
			type: objective.type,
			order: objective.order,
			condValue: objective.condValue,
			condValue2: objective.condValue2,
			raceChoice: objective.raceChoice,
			raceChoiceDetails: objective.raceChoiceDetails,
			raceType: objective.raceType,
			targetType: objective.targetType,
			turn: objective.turn,
			raceIds: JSON.stringify(objective.raceIds),
			races: objective.races ? JSON.stringify(objective.races) : null
		};
		insertToTable(traineeTables.tables.traineeObjectives, objectiveRow.id, objectiveRow);
	}
}

