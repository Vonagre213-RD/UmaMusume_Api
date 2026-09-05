import type {
    TPartyDashGameInformation,
    TPartyDashDeveloper,
    TPartyDashPlatform
} from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { InfoboxGameInformation } from "../../../types/models/party_dash/main_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "./mainPageTables.js";

export function parsePartyDashGameInformation(gameInformation: InfoboxGameInformation): string {
    const parsedGameInformation: TPartyDashGameInformation = {
        id: `party_dash_game_information-${partyDashMainPageTables.partyDashGameInformations.rows.length}`,
        publisher: gameInformation.publisher,
        release: gameInformation.release,
        engine: gameInformation.engine
    };

    insertToTable(partyDashMainPageTables.partyDashGameInformations, parsedGameInformation.id, parsedGameInformation);

    for (const developer of gameInformation.developer) {
        const parsedDeveloper: TPartyDashDeveloper = {
            id: `party_dash_developer-${partyDashMainPageTables.partyDashDevelopers.rows.length}`,
            gameInformationId: parsedGameInformation.id,
            name: developer
        };

        insertToTable(partyDashMainPageTables.partyDashDevelopers, parsedDeveloper.id, parsedDeveloper);
    }

    for (const platform of gameInformation.platforms) {
        const parsedPlatform: TPartyDashPlatform = {
            id: `party_dash_platform-${partyDashMainPageTables.partyDashPlatforms.rows.length}`,
            gameInformationId: parsedGameInformation.id,
            name: platform
        };

        insertToTable(partyDashMainPageTables.partyDashPlatforms, parsedPlatform.id, parsedPlatform);
    }

    return parsedGameInformation.id;
}