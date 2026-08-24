import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import type { Browser } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Scenario } from "../../types/scenarios/scenario.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { getScenariosContents } from "./getScenariosContents.js";
import { optimizedGetScenarioInformation } from "./optimizedScenarioScrapper.js";

export let scenariosContents: string[] = [];
export const scenariosData: Scenario[] = [];
const format = `Current scenario: {current} | Progress: ${chalk.red("{bar}")} | {percentage}% | {value}/{total} urls`;

export const scenarioInformationBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format);
const scenariosTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.webInformationScraper.scenarios.maxPages);

export default async function scrapeScenarioInformation(browser: Browser) {
    scenariosTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.webInformationScraper.scenarios.maxPages);

    console.log(chalk.cyan("[Scenarios] Opening page..."));
    const page = await browser.newPage();

    scenariosContents = (await getScenariosContents(page)) as string[];
    console.log(chalk.cyan(`[Scenarios] Found ${scenariosContents.length} scenarios`));

    scenarioInformationBar.addBar("scenariosBar", scenariosContents.length, 0, { current: "none" });

    await page.close();
    while (scenariosTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.webInformationScraper.scenarios.maxPages) {
        scenariosTaskProcessor.addTask(() => optimizedGetScenarioInformation(browser));
    }
    await scenariosTaskProcessor.processTasks();

    scenarioInformationBar.clearBars();
    scenarioInformationBar.stopMultibar();
    console.log(chalk.cyan(`[Scenarios] ${scenariosData.length} scenarios scraped`));

    console.log(chalk.cyan("[Scenarios] Saving Scenarios"));
    await fs.writeFile(`${PATHS.scenarios}/scenarios.json`, JSON.stringify(scenariosData, null, 2));
    console.log(chalk.cyan("[Scenarios] Scenarios Saved and file created"));
}
