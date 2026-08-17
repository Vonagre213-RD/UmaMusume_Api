import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { getSkillsTextContents } from "./get_skills_text_contents.js";
import { optimizedSkillsScrapper } from "./optimizedSkillsScrapper.js";

const format = `Current Skill: {current} | Progress: ${chalk.greenBright("{bar}")} | {percentage}% | {value}/{total} urls`;

export let skillsTexts: string[] = [];
export const centralizedSkillsMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
export const skillsData: Skill[] = [];
const skillsTaskProcesor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

export async function scrapeSkillsInformation() {
    skillsTaskProcesor.changeMaxTasks(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);
    console.log(chalk.cyan("[Skills] Launching browser..."));
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
    const page = await browser.newPage();

    skillsTexts = (await getSkillsTextContents(page)) as string[];
    console.log(chalk.cyan(`[Skills] Found ${skillsTexts.length} skills`));

    await browser.close();

    console.log(chalk.cyan("[Skills] Setting up progress bar..."));
    centralizedSkillsMultiBar.addBar("skillsBar", skillsTexts.length, 0, { current: "none" });
    while (skillsTexts.length > 0 && skillsTaskProcesor.getActiveTasks() < skillsTaskProcesor.maxTasks) {
        skillsTaskProcesor.addTask(() => optimizedSkillsScrapper());
    }

    console.log(chalk.cyan("[Skills] Processing tasks..."));
    await skillsTaskProcesor.processTasks();

    centralizedSkillsMultiBar.clearBars()
    centralizedSkillsMultiBar.stopMultibar()
    console.log(chalk.cyan(`[Skills] ${skillsData.length} skills scraped`));

    await fs.writeFile(`${PATHS.skills}/skills.json`, JSON.stringify(skillsData, null, 2));
    console.log(chalk.green("[Done] Skills data saved."));
}
