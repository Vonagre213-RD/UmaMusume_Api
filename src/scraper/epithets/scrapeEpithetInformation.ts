import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { getEpithetsContents } from "./getEpithetsContents.js";
import { optimizedGetEpithetInformation } from "./optimizedEpithetScrapper.js";

export let epithetsContents: string[] = [];
export const epithetsData: Epithet[] = [];
const format = `Current epithet: {current} | Progress: ${chalk.whiteBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export const epithetInformationBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format);
const epithetsTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

export default async function scrapeEpithetInformation() {
    epithetsTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

    console.log(chalk.cyan("[Epithets] Launching browser..."));
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
    const page = await browser.newPage();

    epithetsContents = (await getEpithetsContents(page)) as string[];
    console.log(chalk.cyan(`[Epithets] Found ${epithetsContents.length} epithets`));

    epithetInformationBar.addBar("epithetsBar", epithetsContents.length, 0, { current: "none" });
    while (epithetsTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.config.maxFranchiseScrapperTasks) {
        epithetsTaskProcessor.addTask(() => optimizedGetEpithetInformation());
    }

    await epithetsTaskProcessor.processTasks();

    epithetInformationBar.clearBars();
    epithetInformationBar.stopMultibar();
    console.log(chalk.cyan(`[Epithets] ${epithetsData.length} epithets scraped`));

    console.log(chalk.cyan("[Epithets] Saving Epithets"));
    await fs.writeFile(`${PATHS.epithets}/epithets.json`, JSON.stringify(epithetsData, null, 2));
    console.log(chalk.cyan("[Epithets] Epithets Saved and file created"));
}
