import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import InsertImage from "../helpers/insertImage.js";

export function parseSupportPortrait(supportId: string, portrait: BasicImageType): string {
    return InsertImage(null, portrait.name, portrait.path, portrait.url);
}
