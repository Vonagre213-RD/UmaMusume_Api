import { chromium } from "playwright";
import { getEpithetData } from "./getEpithetData.js";
import { getEpithetsContents } from "./getEpithetsContents.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";

export async function testScrapeEpithet() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    const contents = await getEpithetsContents(page);
    await getEpithetData(page, "地方観光Regional Tourist");
}

