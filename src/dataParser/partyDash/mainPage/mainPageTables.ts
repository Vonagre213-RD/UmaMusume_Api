import type { TTable } from "../../character/mainPage/tables.js";
import type {
    TMainPage,
    TPartyDashInfoBox,
    TPartyDashInfoBoxNames,
    TPartyDashGameInformation,
    TPartyDashDeveloper,
    TPartyDashPlatform,
    TPartyDashInfoBoxImage
} from "../../../types/dataParser/partyDash/mainPage/mainPage.js";

export interface IPartyDashMainPageTables {
    mainPages: TTable<TMainPage>;
    partyDashInfoBoxes: TTable<TPartyDashInfoBox>;
    partyDashInfoBoxNames: TTable<TPartyDashInfoBoxNames>;
    partyDashGameInformations: TTable<TPartyDashGameInformation>;
    partyDashDevelopers: TTable<TPartyDashDeveloper>;
    partyDashPlatforms: TTable<TPartyDashPlatform>;
    partyDashInfoBoxImages: TTable<TPartyDashInfoBoxImage>;
}

export const partyDashMainPageTables: IPartyDashMainPageTables = {
    mainPages: { rows: [], index: new Map(), sqlTableName: "party_dash_main_pages" },
    partyDashInfoBoxes: { rows: [], index: new Map(), sqlTableName: "party_dash_info_boxes" },
    partyDashInfoBoxNames: { rows: [], index: new Map(), sqlTableName: "party_dash_info_box_names" },
    partyDashGameInformations: { rows: [], index: new Map(), sqlTableName: "party_dash_game_informations" },
    partyDashDevelopers: { rows: [], index: new Map(), sqlTableName: "party_dash_developers" },
    partyDashPlatforms: { rows: [], index: new Map(), sqlTableName: "party_dash_platforms" },
    partyDashInfoBoxImages: { rows: [], index: new Map(), sqlTableName: "party_dash_info_box_images" }
};
