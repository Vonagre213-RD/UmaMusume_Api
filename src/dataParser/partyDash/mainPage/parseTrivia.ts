import type { TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { TriviaEntry } from "../../../types/models/character.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import { mainPageTables } from "../../character/mainPage/mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parsePartyDashMainPageTrivia(partyDashMainPage: PartyDashMainPage): void {
    if (partyDashMainPage.trivia) {
        for (const triviaEntry of partyDashMainPage.trivia) {
            const trivia_entry: TTriviaEntry = {
                id: `trivia_entry-${mainPageTables.triviaEntries.rows.length}`,
                mainPageId: `party_dash_main_page-${mainPageTables.mainPages.rows.length}`,
                triviaEntryId: null,
                description: triviaEntry.description
            };


            insertToTable(mainPageTables.triviaEntries, trivia_entry.id, trivia_entry);

            if (triviaEntry.facts) {
                for (const fact of triviaEntry.facts) {
                    parseTriviaEntry(fact, null);
                }
            }
        }
    }
}

function parseTriviaEntry(fact: TriviaEntry, parentId: string | null) {
    let TFact: TTriviaEntry = { id: `trivia_entry-${mainPageTables.triviaEntries.rows.length}`, mainPageId: null, description: fact.description, triviaEntryId: parentId };

    insertToTable<TTriviaEntry>(mainPageTables.triviaEntries, TFact.id!, TFact);

    if (fact.facts) {
        for (const subFact of fact.facts) {
            parseTriviaEntry(subFact, TFact.id);
        }
    }
}
