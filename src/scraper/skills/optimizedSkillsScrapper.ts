import chalk from "chalk";
import type { BrowserContext, Locator, Page } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, SELECTORS } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import activateShowIds from "../helpers/activate_show_ids.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import printReportError from "../helpers/print_report_error.js";
import useGlobalNames from "../helpers/useGlobalNames.js";
import getSkillEffects from "./getSkillEffects.js";
import { centralizedSkillsMultiBar, skillsEffectsData, skillsTexts } from "./scrape_skills_information.js";


export async function optimizedSkillsEffectsScrapper(context: BrowserContext): Promise<void> {
	let page: Page | null = null;
	let skillName = "";

	try {
		console.log(chalk.cyan("[SkillsWorker] Launching browser..."));

		page = await context.newPage();

		await page!.goto(`${GAMETORA_BASE_URL}/umamusume/skills`, {
			waitUntil: "domcontentloaded"
		});

		await changeGametoraServer(page!, 0);
		await useGlobalNames(page!);
		await activateShowIds(page!);

		const showAllButton = page!.locator("span", { hasText: "[Show all]" }).first();

		await showAllButton.waitFor({
			state: "visible",
			timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
		});

		await showAllButton.click({
			button: "left",
			timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
		});

		while (skillsTexts.length > 0) {
			try {
				const skillText = skillsTexts.pop();

				const skillLocator: Locator = page!
					.locator(SELECTORS.skillTableRow, {
						hasText: skillText!
					})
					.first();

				skillName = (await skillLocator.locator(":scope > div").nth(2).textContent()) as string;

				centralizedSkillsMultiBar.updateBarPayload("skillsBar", {
					current: skillName
				});

				const skillEffects = await getSkillEffects(skillLocator, page!);

				if (skillEffects) {
					skillsEffectsData.push(skillEffects);
				}
			} catch (err) {
				addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/optimizedSkillsScrapper.ts", skillName, Error(String(err)), "scrape_generic");
			} finally {
				centralizedSkillsMultiBar.incrementBar("skillsBar", 1);
			}
		}
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return;
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/skills/optimizedSkillsScrapper.ts", page?.url() ?? "", err, "scrape_generic");
			return;
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/optimizedSkillsScrapper.ts", page?.url() ?? "", Error(String(err)), "scrape_generic");
	} finally {
		if (page) {
			await page.close();
			console.log(chalk.cyan("[SkillsWorker] Browser closed."));
		}
	}
}
