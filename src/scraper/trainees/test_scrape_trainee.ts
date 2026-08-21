import { chromium } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, PATHS } from "../../variables/globals.js";
import * as fs from "node:fs/promises";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import getTraineeData from "./get_trainee_data.js";
import useGlobalNames from "../helpers/useGlobalNames.js";
import { traineesData } from "./scrapeTraineeInformation.js";

export async function testScrapeTrainee() {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume/characters`, { waitUntil: "domcontentloaded", timeout: 120000 });

    await changeGametoraServer(page, 0);

    const traineeData = await getTraineeData(page, "/umamusume/characters/106101-king-halo");

    await fs.writeFile(`${PATHS.trainees}/test_Trainee.json`, JSON.stringify(traineeData, null, 2));

    return traineeData;
}
