import type { TTraineeEventStatuses, TTraineeNames, TTraineeRelease, TTraineeTitles } from "../../types/dataParser/trainee/trainee.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { traineeTables } from "../../variables/dataParserTables/trainee/traineeTables.js";
import { insertToTable } from "../helpers/insertToTable.js";

export function parseTraineeMetadata(traineeId: string, trainee: Trainee): void {
	const eventStatusesRow: TTraineeEventStatuses = {
		id: `trainee_event_statuses-${traineeTables.tables.traineeEventStatuses.rows.length}`,
		traineeId,
		jpStatuses: JSON.stringify(trainee.eventStatuses.jp),
		enStatuses: trainee.eventStatuses.en ? JSON.stringify(trainee.eventStatuses.en) : null,
		koStatuses: trainee.eventStatuses.ko ? JSON.stringify(trainee.eventStatuses.ko) : null,
		twStatuses: trainee.eventStatuses.tw ? JSON.stringify(trainee.eventStatuses.tw) : null
	};
	insertToTable(traineeTables.tables.traineeEventStatuses, eventStatusesRow.id, eventStatusesRow);

	const releaseRow: TTraineeRelease = {
		id: `trainee_release-${traineeTables.tables.traineeReleases.rows.length}`,
		traineeId,
		jp: trainee.release.jp,
		en: trainee.release.en,
		ko: trainee.release.ko,
		tw: trainee.release.tw
	};
	insertToTable(traineeTables.tables.traineeReleases, releaseRow.id, releaseRow);

	const namesRow: TTraineeNames = {
		id: `trainee_names-${traineeTables.tables.traineeNames.rows.length}`,
		traineeId,
		enName: trainee.names.enName,
		jpName: trainee.names.jpName,
		koName: trainee.names.koName,
		twName: trainee.names.twName
	};
	insertToTable(traineeTables.tables.traineeNames, namesRow.id, namesRow);

	const titlesRow: TTraineeTitles = {
		id: `trainee_titles-${traineeTables.tables.traineeTitles.rows.length}`,
		traineeId,
		enTitle: trainee.titles.enTitle,
		enGlTitle: trainee.titles.enGlTitle,
		jpTitle: trainee.titles.jpTitle,
		koTitle: trainee.titles.koTitle,
		twTitle: trainee.titles.twTitle
	};
	insertToTable(traineeTables.tables.traineeTitles, titlesRow.id, titlesRow);
}

