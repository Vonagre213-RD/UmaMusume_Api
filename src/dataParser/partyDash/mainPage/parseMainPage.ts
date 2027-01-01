import type { TPartyDashMainPage } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "../../../variables/dataParserTables/partyDash/mainPageTables.js";
import { parsePartyDashMainPageInfoBox } from "./parseInfoBox.js";
import { parsePartyDashMainPageTrivia } from "./parseTrivia.js";

export function parsePartyDashMainPage(partyDashMainPage: PartyDashMainPage, partyDashId: string): string {
	const image = partyDashMainPage.gamePicture;
	const mainPageId = `party_dash_main_page-${partyDashMainPageTables.tables.partyDashMainPages.rows.length}`;

	const parsedMainPage: TPartyDashMainPage = {
		id: mainPageId,
		partyDashId,
		introduction: partyDashMainPage.introduction,
		about: partyDashMainPage.about,
		gamePictureId: InsertImage(null, image.name, image.path, image.url),
		infoboxId: parsePartyDashMainPageInfoBox(partyDashMainPage, mainPageId)
	};

	parsePartyDashMainPageTrivia(partyDashMainPage, mainPageId);

	return insertToTable(partyDashMainPageTables.tables.partyDashMainPages, parsedMainPage.id, parsedMainPage);
}
