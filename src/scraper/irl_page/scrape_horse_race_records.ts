import type { Page } from "playwright";
import type { ColumnWithHeader } from "../../types/models/irl_page/column_with_header.js";
import { createRaceRecordEntryPlaceHolder, type RaceRecordEntry } from "../../types/models/irl_page/irl_page.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseRaceRecords(page: Page): Promise<Result<RaceRecordEntry[], Error>> {
	try {
		const hasSection = await page.locator("div:has(h2#Race_Records)").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

		if (!hasSection) {
			throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseRaceRecords.ts", "warning", page.url(), "section not found", "section_not_found");
		}

		const scrapedTable = await scrapeTable(page);

		const sanitizedTable = sanitizeTable(scrapedTable);

		return ok(sanitizedTable);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRaceRecords.ts", page.url(), err, "scrape_generic");
			return error(err);
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRaceRecords.ts", page.url(), Error(String(err)), "scrape_generic");
		return error(parseError(err));
	}
}

function sanitizeTable(scrapeTable: ColumnWithHeader[][]): RaceRecordEntry[] {
	const sanitizedTable: RaceRecordEntry[] = [];
	const numericFields = ["gate", "odds", "fav", "fin", "margin"];

	for (const row of scrapeTable) {
		const rowPlaceholder = createRaceRecordEntryPlaceHolder();

		for (const column of row) {
			if (column.header === "distance") {
				const trackType = column.columnData[0] === "T" ? "Turf" : "Dirt";
				const distance = column.columnData.replaceAll(REGEX.selectLetters, "");

				rowPlaceholder.trackType = trackType;
				rowPlaceholder.distance = Number(distance);
				continue;
			}

			if (numericFields.includes(column.header)) {
				const number = Number(column.columnData === "" ? "0" : column.columnData);

				rowPlaceholder[column.header] = Number.isNaN(number) ? 0 : number;
				continue;
			}

			rowPlaceholder[column.header] = column.columnData;
		}

		sanitizedTable.push(rowPlaceholder);
	}

	return sanitizedTable;
}

async function scrapeTable(page: Page): Promise<ColumnWithHeader[][]> {
	const tableLocator = page.locator(SELECTORS.raceRecordsTable);

	//no sanitized better call LawVonagre :fire: :Fire: :Fire:
	const scrapedTable = [];

	const tableHeaders = (await tableLocator.locator(SELECTORS.tableHeaderCells).allTextContents()).map((h) => {
		if (h === "Racecourse") {
			return "raceCourse";
		}
		if (h === "Winner (Runner-Up)") {
			return "winnerRunnerUp";
		}

		return h.replaceAll(".", "").replaceAll(" ", "_").replaceAll("\n", "").toLowerCase();
	});

	const tableRows = await tableLocator.locator(SELECTORS.tableBodyRows).all();

	for (const row of tableRows) {
		const rowWithHeaders = await row.evaluate((element, tableHeaders) => {
			const columns = element.querySelectorAll("td");

			const columnsWithHeaders = [];

			for (const [index, column] of columns.entries()) {
				columnsWithHeaders.push({
					header: tableHeaders[index] as string,
					columnData: column.textContent.replaceAll("\n", "")
				});
			}

			return columnsWithHeaders;
		}, tableHeaders);

		scrapedTable.push(rowWithHeaders);
	}

	return scrapedTable;
}
