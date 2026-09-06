import type { SlapdashGrandPrix } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";
import { parseGameplay } from "./parseGameplay.js";
import { parseMainEvents } from "./parseMainEvents.js";

export function parseGrandPrix(grandPrix: SlapdashGrandPrix): string {

    const portraitImageId = InsertImage(null, "GrandPrixPortrait", grandPrix.portrait.path, grandPrix.portrait.url);

    const row = {
        id: `grand_prix-${gamemodesTables.grandPrixes.rows.length}`,
        introduction: grandPrix.introduction,
        portraitImageId,
        story: JSON.stringify(grandPrix.story),
        gameplayId: parseGameplay(grandPrix.gameplay),
        mainEventsId: parseMainEvents(grandPrix.mainEvents)
    };

    return insertToTable(gamemodesTables.grandPrixes, row.id, row);
}
