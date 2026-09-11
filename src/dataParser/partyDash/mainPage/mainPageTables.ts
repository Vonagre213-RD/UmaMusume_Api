import type { TMainPage, TPartyDashDeveloper, TPartyDashGameInformation, TPartyDashInfoBox, TPartyDashInfoBoxImage, TPartyDashInfoBoxNames, TPartyDashPlatform } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { TTable, TTablesContainer } from "../../character/mainPage/tables.js";

export interface IPartyDashMainPageTables extends TTablesContainer {
	tables: {
		mainPages: TTable<TMainPage>;
		partyDashInfoBoxes: TTable<TPartyDashInfoBox>;
		partyDashInfoBoxNames: TTable<TPartyDashInfoBoxNames>;
		partyDashGameInformations: TTable<TPartyDashGameInformation>;
		partyDashDevelopers: TTable<TPartyDashDeveloper>;
		partyDashPlatforms: TTable<TPartyDashPlatform>;
		partyDashInfoBoxImages: TTable<TPartyDashInfoBoxImage>;
	};
}

export const partyDashMainPageTables: IPartyDashMainPageTables = {
	sectionName: "partyDash",
	tables: {
		mainPages: { rows: [], index: new Map(), sqlTableName: "party_dash_main_pages", order: 0 },
		partyDashInfoBoxes: { rows: [], index: new Map(), sqlTableName: "party_dash_info_boxes", order: 1 },
		partyDashInfoBoxNames: { rows: [], index: new Map(), sqlTableName: "party_dash_info_box_names", order: 0 },
		partyDashGameInformations: { rows: [], index: new Map(), sqlTableName: "party_dash_game_informations", order: 0 },
		partyDashDevelopers: { rows: [], index: new Map(), sqlTableName: "party_dash_developers", order: 1 },
		partyDashPlatforms: { rows: [], index: new Map(), sqlTableName: "party_dash_platforms", order: 1 },
		partyDashInfoBoxImages: { rows: [], index: new Map(), sqlTableName: "party_dash_info_box_images", order: 2 }
	}
};
