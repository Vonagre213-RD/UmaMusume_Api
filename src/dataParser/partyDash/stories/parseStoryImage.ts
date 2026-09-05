import type { BasicImageType } from "../../../types/models/party_dash/shared_types.js";
import InsertImage from "../../helpers/insertImage.js";

export function parseStoryImage(image: BasicImageType): string {
    return InsertImage(null, image.name, image.path, image.url);
}
