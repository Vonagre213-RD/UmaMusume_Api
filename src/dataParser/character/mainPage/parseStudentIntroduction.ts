import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TStudentIntroduction } from "../../../types/dataParser/character/mainPage/student.js";
import { mainPageTables } from "./mainPageTables.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseStudentIntroduction(mainPage: CharacterMainPage): void {
    if (mainPage.studentIntroduction) {
        for (const studentIntroduction of mainPage.studentIntroduction) {
            const row: TStudentIntroduction = {
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                region: studentIntroduction.region,
                videoUrl: studentIntroduction.videoUrl,
                portraitId: InsertImage(null, studentIntroduction.portrait.name, studentIntroduction.portrait.path, studentIntroduction.portrait.url),
                videoTitle: studentIntroduction.videoTitle,
                videoPath: studentIntroduction.videoPath,
                id: `student_introduction-${mainPageTables.studentIntroductions.rows.length}`
            };

            insertToTable<TStudentIntroduction>(mainPageTables.studentIntroductions, row.id, row);
        }
    }
}
