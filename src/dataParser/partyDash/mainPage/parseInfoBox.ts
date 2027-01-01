import type { TPartyDashInfoBox } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "../../../variables/dataParserTables/partyDash/mainPageTables.js";
import { parsePartyDashGameInformation } from "./parseGameInformation.js";
import { parsePartyDashInfoBoxImages } from "./parseInfoBoxImages.js";
import { parsePartyDashInfoBoxNames } from "./parseInfoBoxNames.js";

export function parsePartyDashMainPageInfoBox(partyDashMainPage: PartyDashMainPage, mainPageId: string): string | null {
	const infobox = partyDashMainPage.infobox;

	if (!infobox) {
		return null;
	}

	const infoboxId = `party_dash_infobox-${partyDashMainPageTables.tables.partyDashInfoBoxes.rows.length}`;
	const namesId = parsePartyDashInfoBoxNames(infobox.names, infoboxId);
	const gameInformationId = parsePartyDashGameInformation(infobox.gameInformation, infoboxId);

	const parsedInfoBox: TPartyDashInfoBox = {
		id: infoboxId,
		mainPageId,
		title: infobox.title,
		namesId,
		gameInformationId
	};

	parsePartyDashInfoBoxImages(infobox.imageEntries, parsedInfoBox.id);

	insertToTable(partyDashMainPageTables.tables.partyDashInfoBoxes, parsedInfoBox.id, parsedInfoBox);
	return parsedInfoBox.id;
}
