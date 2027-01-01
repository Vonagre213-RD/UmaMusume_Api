import type { TIrlHorseQuote } from "../../../types/dataParser/character/irlPage/irlHorseQuote.js";
import type { IrlHorseQuote } from "../../../types/models/irl_page/irl_horse_quote.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseIrlQuote(quote: IrlHorseQuote): string {
	const parsedQuote: TIrlHorseQuote = {
		id: `irl_horse_quote-${irlPageTables.tables.irlHorseQuotes.rows.length}`,
		quoteContent: quote.quoteContent,
		quoteHeader: quote.quoteHeader,
		quoteReference: quote.quoteReference
	};

	insertToTable(irlPageTables.tables.irlHorseQuotes, parsedQuote.id, parsedQuote);

	return parsedQuote.id;
}
