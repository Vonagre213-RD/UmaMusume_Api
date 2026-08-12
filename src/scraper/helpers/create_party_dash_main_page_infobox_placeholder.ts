import type { PartyDashMainPageInfoBox } from "../../types/models/party_dash/party_dash.js";

export function createPartyDashMainPageInfoBoxPlaceholder(): PartyDashMainPageInfoBox {
    const partyDashMainPageInfoBox: PartyDashMainPageInfoBox = {
        title: "",
        imageEntries: [],
        names: {
            english: "",
            kanji: "",
            romaji: "",
            chinese_traditional: ""
        },
        gameInformation: {
            developer: [],
            publisher: "",
            platforms: [],
            release: "",
            engine: ""
        }
    };

    return partyDashMainPageInfoBox;
}
