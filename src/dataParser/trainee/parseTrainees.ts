import * as fs from "node:fs";
import type { TTrainee } from "../../types/dataParser/trainee/trainee.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { traineeTables } from "../../variables/dataParserTables/trainee/traineeTables.js";
import { PATHS } from "../../variables/globals.js";
import { charactersIdReference } from "../dataIndexing/dataIndexing.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseTraineeEvolutionsAndEvents } from "./parseTraineeEvolutionsAndEvents.js";
import { parseTraineeMetadata } from "./parseTraineeMetadata.js";
import { parseTraineeSkillsAndObjectives } from "./parseTraineeSkillsAndObjectives.js";
import { parseTraineeStats } from "./parseTraineeStats.js";

export function parseTrainees(): void {
	const filePath = `${PATHS.webScrapper.trainees}/trainees.json`;
	if (!fs.existsSync(filePath)) return;

	const trainees: Trainee[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

	for (const trainee of trainees) {
		const traineeId = `trainee-${traineeTables.tables.trainees.rows.length}`;
		const parsedTrainee: TTrainee = {
			id: traineeId,
			characterId: charactersIdReference.get(trainee.basicInfo.trainee) ?? "",
			cardId: trainee.cardId ?? 0,
			charId: trainee.charId ?? 0,
			urlName: trainee.urlName ?? "",
			tid: trainee.tid ?? null,
			costume: trainee.costume ?? null,
			premium: trainee.premium ?? null,
			previewId: trainee.previewId ?? null,
			talentGroup: trainee.talentGroup ?? null,
			obtained: trainee.obtained ?? null,
			epithetId: trainee.epithet ?? null,
			objId: trainee.objId ?? null,
			stars: trainee.basicInfo.stars,
			event: trainee.basicInfo.event,
			variantName: trainee.basicInfo.variantName,
			traineeName: trainee.basicInfo.trainee,
			portraitImageId: InsertImage(null, trainee.basicInfo.portrait.name, trainee.basicInfo.portrait.path, trainee.basicInfo.portrait.url),
			avatarImageId: InsertImage(null, trainee.basicInfo.avatar.name, trainee.basicInfo.avatar.path, trainee.basicInfo.avatar.url)
		};

		parseTraineeMetadata(traineeId, trainee);
		parseTraineeStats(traineeId, trainee);
		parseTraineeSkillsAndObjectives(traineeId, trainee);
		parseTraineeEvolutionsAndEvents(traineeId, trainee);

		insertToTable(traineeTables.tables.trainees, parsedTrainee.id, parsedTrainee);
	}

	fs.mkdirSync(PATHS.parsedPaths.trainees, { recursive: true });
	fs.writeFileSync(`${PATHS.parsedPaths.trainees}/trainees.json`, JSON.stringify(traineeTables, null, 2));
}

