import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Support } from "../../types/supports/support.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS, RESOURCESPATHS } from "../../variables/globals.js";
import getSupportsUrls from "./getSupportsUrls.js";
import { optimizedGetSupportInformation } from "./optimizedSupportScrapper.js";

export let supportsUrls: string[] = [];
export const supportsData: Support[] = [];
const format = `Current Skill: {current} | Progress: ${chalk.whiteBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export const supportInformationBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format);
const supportsTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

export default async function scrapeSupportInformation() {
    supportsTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

    console.log(chalk.cyan("[Supports] Launching browser..."));
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
    const page = await browser.newPage();

    supportsUrls = (await getSupportsUrls(page)) as string[];
    console.log(chalk.cyan(`[Supports] Found ${supportsUrls.length} supports`));

    supportInformationBar.addBar("supportsBar", supportsUrls.length, 0, { current: "none" });
    while (supportsTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.config.maxFranchiseScrapperTasks) {
        supportsTaskProcessor.addTask(() => optimizedGetSupportInformation());
    }
    console.log(chalk.cyan("[Supports] Processing tasks..."));
    await supportsTaskProcessor.processTasks();

    supportInformationBar.clearBars();
    supportInformationBar.stopMultibar();
    console.log(chalk.cyan(`[Supports] ${supportsData.length} supports scraped`));

    console.log(chalk.cyan("[Supports] Saving Supports"));
    await fs.writeFile(`${PATHS.supports}/supports.json`, JSON.stringify(supportsData, null, 2));
    console.log(chalk.cyan("[Supports] Supports Saved and file created"));
}
