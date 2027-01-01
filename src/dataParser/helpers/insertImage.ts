import nodePath from "node:path";
import type { TBasicImage } from "../../types/dataParser/basicImage.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { basicImagesTable } from "../basicImages.js";
import { insertToTable } from "./insertToTable.js";

export default function InsertImage(customId: null | string, name: string, path: string, url: string) {
    const basicImages = basicImagesTable.tables.basicImages;
    const match = basicImages.index.get(url);
    if (match) {
        return match;
    }

    let sanitizedPath = path.replaceAll("\\", "/").replaceAll(/[:'<>"|?*]/g, "");
    if (!sanitizedPath.startsWith("./resources") && !sanitizedPath.startsWith("resources")) {
        sanitizedPath = sanitizedPath.startsWith("/") ? `./resources${sanitizedPath}` : `./resources/${sanitizedPath}`;
    }
    const ext = nodePath.extname(sanitizedPath);
    if (CONFIGURATION_DATA.config.convertImagesToWebp && ext && ext !== ".webp" && ext !== ".gif") {
        sanitizedPath = `${sanitizedPath.slice(0, -ext.length)}.webp`;
    }

    const row: TBasicImage = {
        id: `basic_image-${customId ?? basicImages.rows.length}`,
        name,
        path: sanitizedPath,
        url
    };

    return insertToTable(basicImages, row.url, row);
}
