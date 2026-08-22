import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Race } from "../../types/races/race.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { getRacesContents } from "./getRacesContents.js";
import { optimizedGetRaceInformation } from "./optimizedRaceScrapper.js";

export let racesContents: string[] = [];
export const racesData: Race[] = [];
const format = `Current Race: {current} | Progress: ${chalk.whiteBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export const raceInformationBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format);
const racesTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

export default async function scrapeRaceInformation() {
    racesTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

    console.log(chalk.cyan("[Races] Launching browser..."));
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
    const page = await browser.newPage();

    racesContents = (await getRacesContents(page)) as string[];
    console.log(chalk.cyan(`[Races] Found ${racesContents.length} races`));


    raceInformationBar.addBar("racesBar", racesContents.length, 0, { current: "none" });
    while (racesTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.config.maxFranchiseScrapperTasks) {
        racesTaskProcessor.addTask(() => optimizedGetRaceInformation());
    }
    await racesTaskProcessor.processTasks();

    raceInformationBar.clearBars();
    raceInformationBar.stopMultibar();
    console.log(chalk.cyan(`[Races] ${racesData.length} races scraped`));

    console.log(chalk.cyan("[Races] Saving Races"));
    await fs.writeFile(`${PATHS.races}/races.json`, JSON.stringify(racesData, null, 2));
    console.log(chalk.cyan("[Races] Races Saved and file created"));
}
