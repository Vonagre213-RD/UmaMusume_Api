import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import type { Browser, BrowserContext, Page, Route } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, PATHS, SELECTORS } from "../../variables/globals.js";
import activateShowIds from "../helpers/activate_show_ids.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import useGlobalNames from "../helpers/useGlobalNames.js";
import { optimizedSkillsEffectsScrapper } from "./optimizedSkillsScrapper.js";
import type { SkillEffectNamingData } from "./getSkillEffects.js";

const format = `Current Skill: {current} | Progress: ${chalk.greenBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export let skillsTexts: string[] = [];
export const centralizedSkillsMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
export const skillsEffectsData: SkillEffectNamingData[] = [];
const skillsTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.webInformationScraper.skills.maxPages);

export async function scrapeSkillsInformation(browser: Browser): Promise<void> {
    console.log(chalk.cyan("[Start] Scraping Skills..."));

    skillsTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.webInformationScraper.skills.maxPages);
    console.log(chalk.cyan("[Skills] Opening page..."));
    const page = await browser.newPage();

    skillsTexts = await getSkillsTexts(page);

    await page.close();
    console.log(chalk.cyan(`[Skills] Found ${skillsTexts.length} skills`));

    const context = await createContextWithNoAds(browser);

    console.log(chalk.cyan("[Skills] Setting up progress bar..."));
    centralizedSkillsMultiBar.addBar("skillsBar", skillsTexts.length, 0, { current: "none" });
    while (skillsTexts.length > 0 && skillsTaskProcessor.getActiveTasks() < skillsTaskProcessor.maxTasks) {
        skillsTaskProcessor.addTask(() => optimizedSkillsEffectsScrapper(context));
    }

    console.log(chalk.cyan("[Skills] Processing tasks..."));
    await skillsTaskProcessor.processTasks();

    centralizedSkillsMultiBar.clearBars();
    centralizedSkillsMultiBar.stopMultibar();
    console.log(chalk.cyan(`[Skills] ${skillsEffectsData.length} skills scraped`));

    await fs.writeFile(`${PATHS.webScrapper.skills}/skillEffects.json`, JSON.stringify(skillsEffectsData, null, 2));
    console.log(chalk.green("[Done] Skills data saved."));
    console.log(chalk.green("[Done] skills scraped."));
}

async function getSkillsTexts(page: Page): Promise<string[]> {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/skills`, { waitUntil: "domcontentloaded" });
    await changeGametoraServer(page, 0);
    await useGlobalNames(page);
    await activateShowIds(page);

    const showAllButton = page.locator("span", { hasText: "[Show all]" }).first();

    await showAllButton.waitFor({ state: "visible", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await showAllButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    const skillsLocators = await page.locator(SELECTORS.skillTableRow).allTextContents();

    return [...new Set(skillsLocators)];
}

async function createContextWithNoAds(browser: Browser): Promise<BrowserContext> {
    const googleAdUrls = ["https://ads.google.com/", "https://adservice.google.com/", "https://doubleclick.net/", "https://googlesyndication.com/", "https://googlesyndication.com/pagead/", "https://www.googleadservices.com/", "https://pagead2.googlesyndication.com/pagead/"];

    const context: BrowserContext = await browser.newContext();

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
