import type { TPartyDashTriviaEntry } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { TriviaEntry } from "../../../types/models/character.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import { partyDashMainPageTables } from "../../../variables/dataParserTables/partyDash/mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parsePartyDashMainPageTrivia(partyDashMainPage: PartyDashMainPage, mainPageId: string): void {
	if (partyDashMainPage.trivia) {
		for (const triviaEntry of partyDashMainPage.trivia) {
			const trivia_entry: TPartyDashTriviaEntry = {
				id: `party_dash_trivia_entry-${partyDashMainPageTables.tables.partyDashTriviaEntries.rows.length}`,
				mainPageId,
				triviaEntryId: null,
				description: triviaEntry.description
			};

			insertToTable(partyDashMainPageTables.tables.partyDashTriviaEntries, trivia_entry.id, trivia_entry);

			if (triviaEntry.facts) {
				for (const fact of triviaEntry.facts) {
					parseTriviaEntry(fact, mainPageId, trivia_entry.id);
				}
			}
		}
	}
}

function parseTriviaEntry(fact: TriviaEntry, mainPageId: string, parentId: string | null) {
	const TFact: TPartyDashTriviaEntry = {
		id: `party_dash_trivia_entry-${partyDashMainPageTables.tables.partyDashTriviaEntries.rows.length}`,
		mainPageId,
		description: fact.description,
		triviaEntryId: parentId
	};

	insertToTable<TPartyDashTriviaEntry>(partyDashMainPageTables.tables.partyDashTriviaEntries, TFact.id, TFact);

	if (fact.facts) {
		for (const subFact of fact.facts) {
			parseTriviaEntry(subFact, mainPageId, TFact.id);
		}
	}
}
