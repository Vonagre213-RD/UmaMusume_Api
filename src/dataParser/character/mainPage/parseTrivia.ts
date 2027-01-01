import type { TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { CharacterMainPage, TriviaEntry } from "../../../types/models/character.js";
import type { IrlPage } from "../../../types/models/irl_page/irl_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseTrivia(mainPage: CharacterMainPage | IrlPage): void {
	if (mainPage.trivia) {
		for (const triviaEntry of mainPage.trivia) {
			const trivia_entry: TTriviaEntry = {
				id: `trivia_entry-${mainPageTables.tables.triviaEntries.rows.length}`,
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				triviaEntryId: null,
				description: triviaEntry.description
			};

			insertToTable(mainPageTables.tables.triviaEntries, trivia_entry.id, trivia_entry);

			if (triviaEntry.facts) {
				for (const fact of triviaEntry.facts) {
					parseTriviaEntry(fact, null);
				}
			}
		}
	}
}

function parseTriviaEntry(fact: TriviaEntry, parentId: string | null) {
	const TFact: TTriviaEntry = { id: `trivia_entry-${mainPageTables.tables.triviaEntries.rows.length}`, mainPageId: null, description: fact.description, triviaEntryId: parentId };

	insertToTable<TTriviaEntry>(mainPageTables.tables.triviaEntries, TFact.id!, TFact);

	if (fact.facts) {
		for (const subFact of fact.facts) {
			parseTriviaEntry(subFact, TFact.id);
		}
	}
}
