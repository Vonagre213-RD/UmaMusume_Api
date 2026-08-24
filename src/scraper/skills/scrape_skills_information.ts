import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium, type Browser, type Route } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { getSkillsTextContents } from "./get_skills_text_contents.js";
import { optimizedSkillsScrapper } from "./optimizedSkillsScrapper.js";
import type { Context } from "node:vm";

const format = `Current Skill: {current} | Progress: ${chalk.greenBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export let skillsTexts: string[] = [];
export const centralizedSkillsMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
export const skillsData: Skill[] = [];
const skillsTaskProcessor = new TaskProcessor(CONFIGURATION_DATA.webInformationScraper.skills.maxPages);

export async function scrapeSkillsInformation(browser: Browser): Promise<void> {
    console.log(chalk.cyan("[Start] Scraping Skills..."));

    skillsTaskProcessor.changeMaxTasks(CONFIGURATION_DATA.webInformationScraper.skills.maxPages);
    console.log(chalk.cyan("[Skills] Opening page..."));
    const page = await browser.newPage();

    skillsTexts = await getSkillsTextContents(page);
     
    await page.close()
    console.log(chalk.cyan(`[Skills] Found ${skillsTexts.length} skills`));

    const context = await createContextWithNoAds(browser);

    console.log(chalk.cyan("[Skills] Setting up progress bar..."));
    centralizedSkillsMultiBar.addBar("skillsBar", skillsTexts.length, 0, { current: "none" });
    while (skillsTexts.length > 0 && skillsTaskProcessor.getActiveTasks() < skillsTaskProcessor.maxTasks) {
        skillsTaskProcessor.addTask(() => optimizedSkillsScrapper(context));
    }

    console.log(chalk.cyan("[Skills] Processing tasks..."));
    await skillsTaskProcessor.processTasks();

    centralizedSkillsMultiBar.clearBars();
    centralizedSkillsMultiBar.stopMultibar();
    console.log(chalk.cyan(`[Skills] ${skillsData.length} skills scraped`));

    await fs.writeFile(`${PATHS.skills}/skills.json`, JSON.stringify(skillsData, null, 2));
    console.log(chalk.green("[Done] Skills data saved."));
    console.log(chalk.green("[Done] skills scraped."));
}

async function createContextWithNoAds(browser: Browser): Promise<Context> {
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
