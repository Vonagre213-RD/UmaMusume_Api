import * as sf from "node:fs";
import * as fs from "node:fs/promises";
import type { Config } from "../../types/config.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { notAllowedDataBaseParserSections, PATHS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, initializeErrorReport, ReportError } from "../../variables/report.js";
import printReportError from "./print_report_error.js";

export async function initialize(): Promise<void> {
    initializeErrorReport()
    const currentUrl = "./config.json";
    const paths = [...Object.values(PATHS.webScrapper), ...Object.values(PATHS.parsedPaths), ...Object.values(PATHS.databasePaths)];

    sf.mkdirSync(`./data/webScrapper/reports/`, { recursive: true });
    await Promise.all(
        paths.map(async (value) => {
            const exists = sf.existsSync(value);
            if (!exists) {
                return await fs.mkdir(value, { recursive: true });
            }
        })
    );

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
            if (parsedData.dataParser) {
                CONFIGURATION_DATA.dataParser = parsedData.dataParser;
            }
            if (parsedData.databaseCreator) {
                CONFIGURATION_DATA.databaseCreator = parsedData.databaseCreator;
                const keys = Object.keys(parsedData.databaseCreator);

                keys.forEach((key, _i) => {
                    const values = parsedData.databaseCreator[key];
                    if (typeof values === "object" && "enabled" in values) {
                        if (values.enabled === false) {
                            notAllowedDataBaseParserSections.push(key);
                        }
                    }
                });
            }

            if(parsedData.customSectionsConfig){
                CONFIGURATION_DATA.customSectionsConfig = parsedData.customSectionsConfig
            }
            if(parsedData.imagesDownloader){
                CONFIGURATION_DATA.imagesDownloader = parsedData.imagesDownloader
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
addErrorToReport(err.message, "warning", "src/Initialize.ts", currentUrl, err, "unknown");
            return;
        }
addErrorToReport(Error(String(err)).message, "warning", "src/Initialize.ts", currentUrl, Error(String(err)), "unknown");
    }
}
