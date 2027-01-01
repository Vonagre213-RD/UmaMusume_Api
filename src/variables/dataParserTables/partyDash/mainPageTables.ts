import type {
	TPartyDash,
	TPartyDashDeveloper,
	TPartyDashGameInformation,
	TPartyDashInfoBox,
	TPartyDashInfoBoxImage,
	TPartyDashInfoBoxNames,
	TPartyDashMainPage,
	TPartyDashPlatform,
	TPartyDashTriviaEntry
} from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type PartyDashMainPageTableType = TTablesContainer & {
	tables: {
		partyDashes: TTable<TPartyDash>;
		partyDashMainPages: TTable<TPartyDashMainPage>;
		partyDashInfoBoxes: TTable<TPartyDashInfoBox>;
		partyDashTriviaEntries: TTable<TPartyDashTriviaEntry>;
		partyDashInfoBoxNames: TTable<TPartyDashInfoBoxNames>;
		partyDashGameInformations: TTable<TPartyDashGameInformation>;
		partyDashInfoBoxImages: TTable<TPartyDashInfoBoxImage>;
		partyDashDevelopers: TTable<TPartyDashDeveloper>;
		partyDashPlatforms: TTable<TPartyDashPlatform>;
	};
};

export const partyDashMainPageTables: PartyDashMainPageTableType = {
	sectionName: "partyDash",
	tables: {
		partyDashes: { rows: [], index: new Map(), sqlTableName: "party_dashes", order: 0 },
		partyDashMainPages: { rows: [], index: new Map(), sqlTableName: "party_dash_main_pages", order: 1 },
		partyDashInfoBoxes: { rows: [], index: new Map(), sqlTableName: "party_dash_info_boxes", order: 2 },
		partyDashTriviaEntries: { rows: [], index: new Map(), sqlTableName: "party_dash_trivia_entries", order: 2 },
		partyDashInfoBoxNames: { rows: [], index: new Map(), sqlTableName: "party_dash_info_box_names", order: 3 },
		partyDashGameInformations: { rows: [], index: new Map(), sqlTableName: "party_dash_game_informations", order: 3 },
		partyDashInfoBoxImages: { rows: [], index: new Map(), sqlTableName: "party_dash_info_box_images", order: 3 },
		partyDashDevelopers: { rows: [], index: new Map(), sqlTableName: "party_dash_developers", order: 4 },
		partyDashPlatforms: { rows: [], index: new Map(), sqlTableName: "party_dash_platforms", order: 4 }
	}
};
