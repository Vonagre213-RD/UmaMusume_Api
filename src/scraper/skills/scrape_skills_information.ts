import * as fs from "node:fs/promises";
import chalk from "chalk";
import cliProgres from "cli-progress";
import { chromium } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { PATHS, REGEX } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { type SkillsPage, scrapeSkillsTypes } from "../scrape_skills_types.js";
import getSkillsUrlsAndRarities from "./get_skills_urls_and_rarities.js";
import optimizedSkillsScrapper from "./optimized_skills_scrapper.js";

export const urlTypeMap: Map<string, string> = new Map();
export const skillsUrls: { rarity: string; urls: string[] }[] = [];
export const skillsData: { rarity: string; skills: Skill[] }[] = [];
const format = `Rarity: {rarity} | Current Url: {current} | Progress: ${chalk.greenBright("{bar}")} | {percentage}% | {value}/{total} urls`;
export const skillsScrappingMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format);
const skillsScrapperTaskProcesor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks);

export async function scrapeSkillsInformation() {
    try {
        if (!CONFIGURATION_DATA.scrappingSection.skills) {
            return;
        }
        const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        const page = await browser.newPage();

        console.log(chalk.cyan("[Skills] Fetching skill types..."));
        const skillsPage = await scrapeSkillsTypes(page);
        if (!isOk(skillsPage)) {
            await browser.close();
            await page.close();
            return;
        }
        await buildUrlTypeMap(skillsPage.value);

        const urls = await getSkillsUrlsAndRarities(page);
        skillsUrls.push(...urls);

        await browser.close();
        await page.close();

        const onCompleteTaskCallback = () => {
            const rarityWithTheMostUrls = skillsUrls.reduce((acc, url) => (acc.urls.length > url.urls.length ? acc : url));

            while (skillsScrapperTaskProcesor.getActiveTasks() < skillsScrapperTaskProcesor.maxTasks && rarityWithTheMostUrls.urls.length > 0) {
                skillsScrapperTaskProcesor.addTask(() => optimizedSkillsScrapper(rarityWithTheMostUrls.urls, rarityWithTheMostUrls.rarity), onCompleteTaskCallback);
            }
        };

        for (const rarityData of skillsUrls) {
            skillsScrappingMultiBar.addBar(rarityData.rarity, rarityData.urls.length, 0, { rarity: rarityData.rarity });

            skillsData.push({ rarity: rarityData.rarity, skills: [] });
            skillsScrapperTaskProcesor.addTask(() => optimizedSkillsScrapper(rarityData.urls, rarityData.rarity), onCompleteTaskCallback);
        }

        console.log(chalk.cyan(`[Skills] ${skillsUrls.length} rarity groups found, starting scraping...`));
        await skillsScrapperTaskProcesor.processTasks();

        skillsScrappingMultiBar.clearBars();
        skillsScrappingMultiBar.stopMultibar();

        console.log(chalk.green("[Done] All skills scraped."));

        console.log(chalk.cyan("[Skills] Saving data to files..."));
        await fs.writeFile(`${PATHS.skills}/skills.json`, JSON.stringify(skillsData));
        await fs.writeFile(`${PATHS.skills}/skillsPage.json`, JSON.stringify(skillsPage.value));

        console.log(chalk.green("[Done] Skills data saved."));
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/skill/scrape_skills_information.ts", "", err);
            return;
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skill/scrape_skills_information.ts", "", Error(String(err)));
    }
}

async function buildUrlTypeMap(skillsPage: SkillsPage) {
    for (const section of skillsPage.skillTypes) {
        for (const table of section.tables) {
            for (const row of table) {
                for (const icon of row.icon) {
                    const key = icon.url.match(REGEX.selectFParameterValue)![1]!.replaceAll(".png", "");
                    urlTypeMap?.set(key, row.type);
                }
            }
        }
    }
}
