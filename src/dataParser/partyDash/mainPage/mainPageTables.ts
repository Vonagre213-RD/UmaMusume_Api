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
    mainPages: { rows: [], index: new Map() },
    partyDashInfoBoxes: { rows: [], index: new Map() },
    partyDashInfoBoxNames: { rows: [], index: new Map() },
    partyDashGameInformations: { rows: [], index: new Map() },
    partyDashDevelopers: { rows: [], index: new Map() },
    partyDashPlatforms: { rows: [], index: new Map() },
    partyDashInfoBoxImages: { rows: [], index: new Map() }
};
