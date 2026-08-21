import * as fs from "node:fs/promises";
import type { Context } from "node:vm";
import chalk from "chalk";
import { type Browser, chromium, type Locator, type Page, type Route } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, PATHS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, errorsReport, ReportError } from "../../variables/report.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import getSkillData from "./get_skill_data.js";
import { centralizedSkillsMultiBar, skillsData, skillsTexts } from "./scrape_skills_information.js";
import useGlobalNames from "../helpers/useGlobalNames.js";

export async function optimizedSkillsScrapper() {
    let browser: Browser | null = null;
    let page: Page | null = null;
    let context: Context | null = null;
    let skillName = "";

    try {
        console.log(chalk.cyan("[SkillsWorker] Launching browser..."));
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });

        context = await createContextWithNoAds(browser);

        page = await context.newPage();

        await page!.goto(`${GAMETORA_BASE_URL}/umamusume/skills`, { waitUntil: "domcontentloaded" });

        await changeGametoraServer(page!, 0);
        const showAllButton = page!.locator("span", { hasText: "[Show all]" }).first();

        await showAllButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        await showAllButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        useGlobalNames(page!);
        while (skillsTexts.length > 0) {
            try {
                const skillText = skillsTexts.pop();

                const skillLocator: Locator = page!.locator("div.skills_skill_table__ZoEHP > div", { hasText: skillText! }).first();

                skillName = (await skillLocator.locator(":scope > div").nth(2).textContent()) as string;

                centralizedSkillsMultiBar.updateBarPayload("skillsBar", { current: skillName });
                const skill = await getSkillData(skillLocator, page!);

                if (skill) {
                    skillsData.push(skill);
                }
            } catch (err) {
                addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/optimizedSkillsScrapper.ts", skillName, Error(String(err)));
                await fs.writeFile(PATHS.errors, JSON.stringify(errorsReport, null, 2));
            } finally {
                centralizedSkillsMultiBar.incrementBar("skillsBar", 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/skills/optimizedSkillsScrapper.ts", "", err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/optimizedSkillsScrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
            console.log(chalk.cyan("[SkillsWorker] Browser closed."));
        }
    }
}

async function createContextWithNoAds(browser: Browser) {
    const googleAdUrls = ["https://ads.google.com/", "https://adservice.google.com/", "https://googleads.g.doubleclick.net/", "https://pagead2.googlesyndication.com/", "https://tpc.googlesyndication.com/", "https://www.googleadservices.com/", "https://googleads.g.doubleclick.net/pagead/"];

    const context: Context = await browser.newContext();

    await context.route("*/**", async (route: Route) => {
        const url = route.request().url();

        for (const adUrl of googleAdUrls) {
            if (url.includes(adUrl)) {
                route.abort();

                return;
            }
        }

        route.continue();
    });

    return context;
}
