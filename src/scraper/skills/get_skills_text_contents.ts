import type { Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL } from "../../variables/globals.js";
import { addErrorToReport } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import useGlobalNames from "../helpers/useGlobalNames.js";

export async function getSkillsTextContents(page: Page): Promise<string[]> {
    try {
        await page.goto(`${GAMETORA_BASE_URL}/umamusume/skills`, { waitUntil: "domcontentloaded" });
        await changeGametoraServer(page, 0);
        await useGlobalNames(page)

        const showAllButton = page.locator("span", { hasText: "[Show all]" }).first();

        await showAllButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        await showAllButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        const skillsLocators = await page.locator("div.skills_skill_table__ZoEHP > div").allTextContents();

        //74
        //84

        page.close()
        return [...new Set(skillsLocators)];
    } catch (err) {
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/get_skills_text_contents.ts", page.url(), Error(String(err)));
        return [];
    }
}
