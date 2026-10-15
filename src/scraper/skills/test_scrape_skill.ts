import { chromium, type Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import useGlobalNames from "../helpers/useGlobalNames.js";
import getSkillTypes from "./getSkillEffects.js";

export async function testScrapeSkill(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto(`${GAMETORA_BASE_URL}/umamusume/skills`, { waitUntil: "domcontentloaded", timeout: 120000 });

    await changeGametoraServer(page, 0);
    await useGlobalNames(page);
    await activateShowIds(page);

    const showAllButton = page!.locator("span", { hasText: "[Show all]" }).last();

    await showAllButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await showAllButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    //Devil's Laplace
    const firstSkillLocator = page.locator(SELECTORS.skillTableRow, { hasText: "Burning Spirit WIT" }).nth(0);

    await getSkillTypes(firstSkillLocator, page);

    await browser.close();
}

export async function activateShowIds(page: Page) {
    const _button = await page.locator("button.sc-c10c57af-0.hdZwcN").click({ button: "left" });

    await page.locator("label:has(#showIdCheckbox)").click();
    page.keyboard.press("Escape");
    return;
}
