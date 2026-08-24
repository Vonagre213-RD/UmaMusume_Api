import type { Locator, Page } from "playwright";
import type { ColumnWithHeader } from "../../types/models/irl_page/column_with_header.js";
import { type BreedingRecord, type BreedingRecordEntry, createBreedingRecordPlaceholder } from "../../types/models/irl_page/irl_page.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseBreedingRecord(page: Page): Promise<Result<BreedingRecord, Error>> {
    try {
        const has_breedingRecordsSection = await page.locator(SELECTORS.breedingRecordsSection).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!has_breedingRecordsSection) {
            throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseBreedingRecords.ts", "warning", page.url(), "section not found");
        }

        const tableLocator = page.locator(SELECTORS.breedingRecordsTable);

        const scrappedTable = await getTableInformation(tableLocator);

        const breedingRecordTable: BreedingRecordEntry[] = [];

        scrappedTable.forEach((column) => {
            const breedingRecordEntry = createBreedingRecordPlaceholder();
            sanitizeBreedingRecordEntry(breedingRecordEntry, column);
            breedingRecordTable.push(breedingRecordEntry);
        });

        let description = null;
        const hasBreedingRecordsParagraphs = await page.locator(SELECTORS.breedingRecordsDescription).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (hasBreedingRecordsParagraphs) {
            description = await page.locator(SELECTORS.breedingRecordsDescription).textContent();
        }

        return ok({ description, records: breedingRecordTable });
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseBreedingRecord.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseBreedingRecord.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}

async function sanitizeBreedingRecordEntry(breedingRecordTable: BreedingRecordEntry, row: ColumnWithHeader[]): Promise<void> {
    row.forEach((column) => {
        if (column.columnData === "") {
            breedingRecordTable[column.header] = null;
            return;
        }

        if (column.header === "record") {
            let mayorWin = null;

            if (column.columnData.includes("Mayor win:")) {
                mayorWin = REGEX.selectMajorWin.exec(column.columnData)![1];
            }

            const raceNumbers = column.columnData.replaceAll(REGEX.selectLetters, "").replaceAll(REGEX.selectAfterColon, "").split(",");

            const races = Number(raceNumbers[0]);
            const wins = Number(raceNumbers[1]);

            breedingRecordTable.race_record = {
                mayorWin: mayorWin as string | null,
                races: Number.isNaN(races) ? 0 : races,
                wins: Number.isNaN(wins) ? 0 : wins
            };
        }

        if (column.header === "trainer" || column.header === "owner") {
            breedingRecordTable[column.header] = column.columnData.split("→").map((d) => d.replaceAll("\n", "").trim());
            return;
        }
        if (column.header === "foalNumber") {
            breedingRecordTable.foalNumber = Number(column.columnData);
            return;
        }

        if (column.header === "ref") {
            const refValues = column.columnData
                .matchAll(REGEX.selectCitations)
                .toArray()
                .map((t) => t[0]);
            breedingRecordTable.ref = refValues;
            return;
        }
        breedingRecordTable[column.header] = column.columnData;
    });
}

async function getTableInformation(tableLocator: Locator): Promise<ColumnWithHeader[][]> {
    const headers = (await tableLocator.locator("th").allTextContents()).map((t) => t.replaceAll("\n", "").replaceAll(" ", "_").toLowerCase());

    const trElements = tableLocator.locator(SELECTORS.breedingRecordsRows);

    const data = await trElements.evaluateAll((elements, headers) => {
        let expandedRows: ExpandedRowType[] = [];
        const rowData: ColumnWithHeader[][] = [];

        elements.forEach((row, _row_index) => {
            const availableHeaders = headers.filter((h) => !expandedRows.flatMap((e) => e.header).includes(h));

            const td_elements = row.querySelectorAll("td");
            let columnsData: ColumnWithHeader[] = [];

            for (const [column_index, column] of td_elements.entries()) {
                const header = availableHeaders[column_index];

                if (!column) {
                    continue;
                }
                const column_text_content = column.textContent.replaceAll("\n", "");
                //check if it has rowspan
                const rowspan = column.getAttribute("rowspan");

                if (!header) {
                    continue;
                }

                if (rowspan) {
                    const expandedRow = {
                        header: header as string,
                        original_index: column_index,
                        value: column_text_content,
                        remaining_uses: Number(rowspan)
                    };

                    expandedRows.push(expandedRow);
                }

                //parse column data

                columnsData.push({ header, columnData: column_text_content });
            }

            //incorporating the missing elements
            if (columnsData.length !== 10) {
                expandedRows.forEach((expandedRow) => {
                    const missingElement: ColumnWithHeader = {
                        header: expandedRow.header,
                        columnData: expandedRow.value
                    };

                    const arrCopy = columnsData;
                    arrCopy.splice(expandedRow.original_index, 0, missingElement);

                    columnsData = arrCopy;
                });
            }

            //decreasing uses, and adding filtering
            expandedRows = expandedRows.map((e) => ({
                ...e,
                remaining_uses: e.remaining_uses - 1
            }));
            expandedRows = expandedRows.filter((e) => e.remaining_uses > 0);

            //push
            rowData.push(columnsData);
        });
        //play wright should really allow these evals to import outside functions to make everything more comfy
        type ExpandedRowType = {
            original_index: number;
            value: string;
            remaining_uses: number;
            header: string;
        };

        return rowData;
    }, headers);

    return data;
}
