import type { TStudentIntroduction } from "../../../types/dataParser/character/mainPage/student.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseStudentIntroduction(mainPage: CharacterMainPage): void {
	if (mainPage.studentIntroduction) {
		for (const studentIntroduction of mainPage.studentIntroduction) {
			const row: TStudentIntroduction = {
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				region: studentIntroduction.region,
				videoUrl: studentIntroduction.videoUrl,
				portraitImageId: InsertImage(null, studentIntroduction.portrait.name, studentIntroduction.portrait.path, studentIntroduction.portrait.url),
				videoTitle: studentIntroduction.videoTitle,
				videoPath: studentIntroduction.videoPath,
				id: `student_introduction-${mainPageTables.tables.studentIntroductions.rows.length}`
			};

			insertToTable<TStudentIntroduction>(mainPageTables.tables.studentIntroductions, row.id, row);
		}
	}
}
