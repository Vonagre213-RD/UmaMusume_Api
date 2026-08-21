import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Item } from "../../types/items/item.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, PATHS } from "../../variables/globals.js";
import { getItemsTextsContent } from "./getItemsTextsContent.js";
import { optimizedGetItemInformation } from "./optimizedItemScrapper.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export let itemsContents: string[] = [];
export const itemsData: Item[] = [];
const format = `Current S: {current} | Progress: ${chalk.whiteBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export const itemInformationBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format);
const itemsTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

export default async function scrapeItemInformation() {
    itemsTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

    console.log(chalk.cyan("[Items] Launching browser..."));
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
    const page = await browser.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, waitUntil: "load" });

    await changeGametoraServer(page, 0);

    itemsContents = (await getItemsTextsContent(page)) as string[];

    console.log(chalk.cyan(`[Items] Found ${itemsContents.length} items`));

    itemInformationBar.addBar("itemsBar", itemsContents.length, 0, { current: "none" });
    while (itemsTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.config.maxFranchiseScrapperTasks) {
        itemsTaskProcessor.addTask(() => optimizedGetItemInformation());
    }
    console.log(chalk.cyan("[Items] Processing tasks..."));
    await itemsTaskProcessor.processTasks();

    itemInformationBar.clearBars();
    itemInformationBar.stopMultibar();
    console.log(chalk.cyan(`[Items] ${itemsData.length} items scraped`));

    console.log(chalk.cyan("[Items] Saving Items"));
    await fs.writeFile(`${PATHS.items}/items.json`, JSON.stringify(itemsData, null, 2));
    console.log(chalk.cyan("[Items] Items Saved and file created"));
}
