import type { TPartyDashInfoBoxImage } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { BasicImageType } from "../../../types/models/party_dash/shared_types.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "./mainPageTables.js";

export function parsePartyDashInfoBoxImages(imageEntries: BasicImageType[], infoboxId: string): void {
    for (const image of imageEntries) {
        const parsedImage: TPartyDashInfoBoxImage = {
            id: `party_dash_infobox_image-${partyDashMainPageTables.partyDashInfoBoxImages.rows.length}`,
            infoboxId,
            basicImageId: InsertImage(null, image.name, image.path, image.url)
        };

        insertToTable(partyDashMainPageTables.partyDashInfoBoxImages, parsedImage.id, parsedImage);
    }
}