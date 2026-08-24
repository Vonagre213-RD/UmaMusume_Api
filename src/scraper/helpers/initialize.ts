import * as sf from "node:fs";
import * as fs from "node:fs/promises";
import type { Config } from "../../types/config.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "./print_report_error.js";

export async function initialize(): Promise<void> {
	await fs.mkdir(PATHS.data, { recursive: true });
	await fs.mkdir(PATHS.reports, { recursive: true });
	await fs.mkdir(PATHS.umasData, { recursive: true });
	await fs.mkdir(PATHS.partyDashData, { recursive: true });
	await fs.mkdir(PATHS.skills, { recursive: true });
	await fs.mkdir(PATHS.supports, { recursive: true });
	await fs.mkdir(PATHS.trainees, { recursive: true });
	await fs.mkdir(PATHS.items, { recursive: true });
	await fs.mkdir(PATHS.races, { recursive: true });
	await fs.mkdir(PATHS.epithets, { recursive: true });
	await fs.mkdir(PATHS.scenarios, { recursive: true });

	try {
		if (sf.existsSync("./config.json")) {
			const raw = await fs.readFile("./config.json", { encoding: "utf-8" });

			const parsedData: Config = JSON.parse(raw);

			if (!parsedData) {
				return;
			}

			if (parsedData.config) {
				CONFIGURATION_DATA.config = parsedData.config;
			}
			if (parsedData.webInformationScraper) {
				CONFIGURATION_DATA.webInformationScraper = parsedData.webInformationScraper;
			}
		}
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return;
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/Initialize.ts", "", err);
			return;
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/Initialize.ts", "", Error(String(err)));
	}
}
