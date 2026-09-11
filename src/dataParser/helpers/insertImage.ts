import type { TBasicImage } from "../../types/dataParser/basicImage.js";
import { basicImagesTable } from "../basicImages.js";
import { insertToTable } from "./insertToTable.js";

export default function InsertImage(customId: null | string, name: string, path: string, url: string) {
    const basicImages = basicImagesTable.tables.basicImages;
    const match = basicImages.index.get(name);
    if (match) {
        return match;
    }

    const row: TBasicImage = {
        id: `basic_image-${customId ?? basicImages.rows.length}`,
        name,
        path,
        url
    };

    return insertToTable(basicImages, row.name, row);
}
