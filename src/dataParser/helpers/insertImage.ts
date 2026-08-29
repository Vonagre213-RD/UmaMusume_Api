import { mainPageTables } from "../character/mainPage/mainPageTables.js";
import { insertToTable } from "./insertToTable.js";

export default function InsertImage(customId: null | string, name: string, path: string, url: string) {
    const row: typeof mainPageTables.basicImages.rows[number] = {
        id: `basic_image-${customId ?? mainPageTables.basicImages.rows.length}`,
        name,
        path,
        url
    };

    return insertToTable(mainPageTables.basicImages, row.id, row);
}
