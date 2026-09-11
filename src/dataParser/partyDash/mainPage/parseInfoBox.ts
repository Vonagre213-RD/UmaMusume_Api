import type { TPartyDashInfoBox } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "./mainPageTables.js";
import { parsePartyDashGameInformation } from "./parseGameInformation.js";
import { parsePartyDashInfoBoxImages } from "./parseInfoBoxImages.js";
import { parsePartyDashInfoBoxNames } from "./parseInfoBoxNames.js";

export function parsePartyDashMainPageInfoBox(partyDashMainPage: PartyDashMainPage): string {
	const infobox = partyDashMainPage.infobox;

	if (!infobox) {
		return "";
	}

	const namesId = parsePartyDashInfoBoxNames(infobox.names);
	const gameInformationId = parsePartyDashGameInformation(infobox.gameInformation);

	const parsedInfoBox: TPartyDashInfoBox = {
		id: `party_dash_infobox-${partyDashMainPageTables.tables.partyDashInfoBoxes.rows.length}`,
		mainPageId: `party_dash_main_page-${partyDashMainPageTables.tables.mainPages.rows.length}`,
		title: infobox.title,
		namesId,
		gameInformationId
	};

	parsePartyDashInfoBoxImages(infobox.imageEntries, parsedInfoBox.id);

	insertToTable(partyDashMainPageTables.tables.partyDashInfoBoxes, parsedInfoBox.id, parsedInfoBox);
	return parsedInfoBox.id;
}
