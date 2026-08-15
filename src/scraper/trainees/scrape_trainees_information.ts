import { chromium, type Browser, type Page } from "playwright";
import { getTraineesUrls } from "./get_traineesUrls.js";
import chalk from "chalk";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import cliProgres from "cli-progress";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import getTrainee from "./get_trainee.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";

export const traineeUrls = await getTraineesUrls();

const format = `Current Url: {current} | Progress: ${chalk.yellow("{bar}")} | {percentage}% | {value}/{total} urls`;
const traineesScraperMultibar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
const traineesScraperTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);
const traineesData: Trainee[] = [];

export default async function scrapeTraineesInformation() {
    traineesScraperMultibar.addBar("traineesBar", traineeUrls.length, 0, {});
    while (traineesScraperTaskProcessor.getActiveTasks() < CONFIGURATION_DATA.config.maxFranchiseScrapperTasks) {
        traineesScraperTaskProcessor.addTask(() => optimizedBulkScrapeTrainees());
    }

    await traineesScraperTaskProcessor.processTasks();

    traineesScraperMultibar.clearBars();
    traineesScraperMultibar.stopMultibar();
}

async function optimizedBulkScrapeTrainees() {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        while (traineeUrls.length > 0) {
            const url = traineeUrls.pop();

            if (url) {
                traineesScraperMultibar.updateBarPayload("traineeBar", {current: url})
                const trainee = await getTrainee(page, url);

                traineesData.push(trainee);

                traineesScraperMultibar.incrementBar("traineesBar", 1);

            }
        }
    } catch (err) {
        traineesScraperMultibar.incrementBar("traineesBar", 1);
        console.log("EROOOOOORRRR")
        console.log(page!.url())
        console.log(err)
    } finally {
        if (browser) {
            await browser.close();
        }
        if (page) {
            await page.close();
        }
    }
}
