import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import type { Browser } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import getTraineesUrls from "./get_trainees_urls.js";
import { optimizedGetTraineeInformation } from "./optimizedTraineeScrapper.js";

export let traineesUrls: string[] = [];
export const traineesData: Trainee[] = [];
const format = `Current Traineer: {current} | Progress: ${chalk.rgb(255, 192, 203)("{bar}")} | {percentage}% | {value}/{total} urls`;

export const traineeInformationBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format);
const traineesTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.webInformationScraper.trainees.maxPages);

export default async function scrapeTraineeInformation(browser: Browser) {
    traineesTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.webInformationScraper.trainees.maxPages);

    console.log(chalk.cyan("[Trainees] Opening page..."));
    const page = await browser.newPage();

    traineesUrls = (await getTraineesUrls(page)) as string[];

    await page.close();
    console.log(chalk.cyan(`[Trainees] Found ${traineesUrls.length} trainees`));

    traineeInformationBar.addBar("traineesBar", traineesUrls.length, 0, { current: "none" });
    while (traineesTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.webInformationScraper.trainees.maxPages) {
        traineesTaskProcessor.addTask(() => optimizedGetTraineeInformation(browser));
    }
    await traineesTaskProcessor.processTasks();

    traineeInformationBar.clearBars();
    traineeInformationBar.stopMultibar();
    console.log(chalk.cyan(`[Trainees] ${traineesData.length} trainees scraped`));

    console.log(chalk.cyan("[Trainees] Saving Trainees"));
    await fs.writeFile(`${PATHS.trainees}/trainees.json`, JSON.stringify(traineesData, null, 2));
    console.log(chalk.cyan("[Trainees] Trainees Saved and file created"));
}
