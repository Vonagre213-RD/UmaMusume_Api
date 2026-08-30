import type { TriviaEntry } from "../../../types/models/uma_main_page/trivia.js";
import type { IrlPage } from "../../../types/models/irl_page/irl_page.js";
import type { TIrlTriviaEntry } from "../../../types/dataParser/character/irlPage/irlTrivia.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseTriviaIrl(page: IrlPage): void {
    if (page.trivia) {
        for (const triviaEntry of page.trivia) {
            const trivia_entry: TIrlTriviaEntry = {
                id: `irl_trivia_entry-${irlPageTables.irlTriviaEntries.rows.length}`,
                irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
                triviaEntryId: null,
                description: triviaEntry.description
            };

            insertToTable(irlPageTables.irlTriviaEntries, trivia_entry.id, trivia_entry);

            if (triviaEntry.facts) {
                for (const fact of triviaEntry.facts) {
                    parseTriviaEntry(fact, null);
                }
            }
        }
    }
}

function parseTriviaEntry(fact: TriviaEntry, parentId: string | null) {
    let TFact: TIrlTriviaEntry = { id: `irl_trivia_entry-${irlPageTables.irlTriviaEntries.rows.length}`, irlPageId: null, description: fact.description, triviaEntryId: parentId };

    insertToTable<TIrlTriviaEntry>(irlPageTables.irlTriviaEntries, TFact.id!, TFact);

    if (fact.facts) {
        for (const subFact of fact.facts) {
            parseTriviaEntry(subFact, TFact.id);
        }
    }
}
