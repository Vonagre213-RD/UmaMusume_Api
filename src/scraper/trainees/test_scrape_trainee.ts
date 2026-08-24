import * as fs from "node:fs/promises";
import { chromium } from "playwright";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import { GAMETORA_BASE_URL, PATHS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import getTraineeData from "./get_trainee_data.js";

export async function testScrapeTrainee(): Promise<Trainee> {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume/characters`, { waitUntil: "domcontentloaded", timeout: 120000 });

    await changeGametoraServer(page, 0);

    const traineeData = await getTraineeData(page, "/umamusume/characters/109301-ksmiracle");

    await fs.writeFile(`${PATHS.trainees}/test_Trainee.json`, JSON.stringify(traineeData, null, 2));

    await browser.close();
    return traineeData;
}
