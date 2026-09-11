import { chromium } from "playwright";
import type { Skill } from "../../types/models/skills/skill.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import useGlobalNames from "../helpers/useGlobalNames.js";
import getSkillData from "./get_skill_data.js";

export async function testScrapeSkill(): Promise<Skill> {
	const browser = await chromium.launch({ headless: false });
	const page = await browser.newPage();

	await page.goto(`${GAMETORA_BASE_URL}/umamusume/skills`, { waitUntil: "domcontentloaded", timeout: 120000 });

	await changeGametoraServer(page, 0);
	await useGlobalNames(page);

	const showAllButton = page!.locator("span", { hasText: "[Show all]" }).last();

	await showAllButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	await showAllButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	//    const skillsLocators = await getSkillsTextContents(page);

	//Devil's Laplace
	const firstSkillLocator = page.locator(SELECTORS.skillTableRow, { hasText: "Burning Spirit WIT" }).nth(0);

	const skillData = await getSkillData(firstSkillLocator, page);

	//    await browser.close();

	await browser.close();
	return skillData;
}
