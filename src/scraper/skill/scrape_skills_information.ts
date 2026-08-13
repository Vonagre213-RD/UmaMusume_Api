import chalk from "chalk";
import * as fs from "node:fs/promises";
import cliProgres from "cli-progress";
import { chromium, type Page } from "playwright";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import type { Skill } from "../../types/models/skills/skill.js";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASE_URL, PATHS, REGEX } from "../../variables/globals.js";
import {
    addErrorToReport,
    addReportErrorToReport,
    ReportError,
} from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { type SkillsPage, scrapeSkillsTypes } from "../scrape_skills_types.js";
import optimizedSkillsScrapper from "../skills/optimized_skills_scrapper.js";

export const urlTypeMap: Map<string, string> = new Map();
export const skillsUrls: { rarity: string; urls: string[] }[] = [];
export const skillsData: { rarity: string; skills: Skill[] }[] = [];
const format = `Rarity: {rarity} | Current Url: {current} | Progress: ${chalk.greenBright("{bar}")} | {percentage}% | {value}/{total} urls`;
export const skillsScrappingMultiBar = new CentralizedMultiBar(
    cliProgres.Presets.shades_grey,
    format,
);
const skillsScrapperTaskProcesor = new TaskProcessor(
    CONFIGURATION_DATA.config.maxFranchiseScrapperTasks,
);

export async function scrapeSkillsInformation() {
    try {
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
            const rarityWithTheMostUrls = skillsUrls.reduce((acc, url) =>
                acc.urls.length > url.urls.length ? acc : url,
            );

            while (
                skillsScrapperTaskProcesor.getActiveTasks() <
                skillsScrapperTaskProcesor.maxTasks &&
                rarityWithTheMostUrls.urls.length > 0
            ) {
                skillsScrapperTaskProcesor.addTask(
                    () =>
                        optimizedSkillsScrapper(
                            rarityWithTheMostUrls.urls,
                            rarityWithTheMostUrls.rarity,
                        ),
                    onCompleteTaskCallback,
                );
            }
        };

        for (const rarityData of skillsUrls) {
            skillsScrappingMultiBar.addBar(
                rarityData.rarity,
                rarityData.urls.length,
                0,
                { rarity: rarityData.rarity },
            );
            skillsScrapperTaskProcesor.addTask(
                () => optimizedSkillsScrapper(rarityData.urls, rarityData.rarity),
                onCompleteTaskCallback,
            );
        }

        console.log(
            chalk.cyan(
                `[Skills] ${skillsUrls.length} rarity groups found, starting scrape...`,
            ),
        );
        await skillsScrapperTaskProcesor.processTasks();

        skillsScrappingMultiBar.clearBars();
        console.log(chalk.green("[Done] All skills scraped."));

        console.log(chalk.cyan("[Skills] Saving data to files..."));
        await fs.writeFile(
            `${PATHS.skills}/skills.json`,
            JSON.stringify(skillsData),
        );
        await fs.writeFile(
            `${PATHS.skills}/skillsPage.json`,
            JSON.stringify(skillsPage),
        );
        console.log(chalk.green("[Done] Skills data saved."));
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(
                err.message,
                "warning",
                "src/scraper/skill/scrape_skills_information.ts",
                "",
                err,
            );
            return;
        }
        addErrorToReport(
            Error(String(err)).message,
            "warning",
            "src/scraper/skill/scrape_skills_information.ts",
            "",
            Error(String(err)),
        );
    }
}

async function buildUrlTypeMap(skillsPage: SkillsPage) {
    for (const section of skillsPage.skillTypes) {
        for (const table of section.tables) {
            for (const row of table) {
                for (const icon of row.icon) {
                    const key = icon.url
                        .match(REGEX.selectFParameterValue)![1]!
                        .replaceAll(".png", "");
                    urlTypeMap?.set(key, row.type);
                }
            }
        }
    }
}

async function getSkillsUrlsAndRarities(page: Page) {
    await page.goto(`${BASE_URL}/Game:List_of_Skills`);

    const raritiesTitles = page.locator(
        "//div[h2[@id='Basic_Skills']]/following-sibling::*[self::div[h3] or self::div[h2[@id='Unique_Skills']]]",
    );

    const urls: { rarity: string; urls: string[] }[] =
        await raritiesTitles.evaluateAll((titles) => {
            const data: { rarity: string; urls: string[] }[] = [];

            for (const title of titles) {
                const table = title.nextElementSibling;

                const body_tr_elements = (table as HTMLElement).querySelectorAll(
                    "tbody > tr",
                );

                const urls = [...body_tr_elements].map((tr) => {
                    const tdElements = tr.querySelectorAll("td");

                    const url = tdElements[1]!.querySelector("a")!.getAttribute("href");

                    return url;
                });

                data.push({
                    rarity: title.textContent,
                    urls: urls as string[],
                });
            }

            return data;
        });

    return urls;
}
