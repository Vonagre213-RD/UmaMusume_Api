import { type Browser, chromium, type Page } from "playwright";
import { isOk } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { skillsData, skillsScrappingMultiBar } from "../skill/scrape_skills_information.js";
import scrapeSkill from "./scrape_skill.js";

export default async function optimizedSkillsScrapper(urls: string[], rarity: string) {
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
        page = await browser.newPage();

        while (urls.length > 0) {
            try {
                const url = urls.pop();

                skillsScrappingMultiBar.updateBarPayload(rarity, {
                    rarity: rarity,
                    current: url
                });

                const skillResult = await scrapeSkill(page, url!, rarity);

                if (isOk(skillResult)) {
                    const skillDataReference = skillsData.find((skillData) => skillData.rarity === rarity);

                    if (skillDataReference) {
                        skillDataReference.skills.push(skillResult.value);
                    }
                }
            } catch (_err) {
                // this is just to it continues instead of exploding
            } finally {
                skillsScrappingMultiBar.incrementBar(rarity, 1);
            }
        }
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return;
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/skills/optimized_skills_scrapper.ts", "", err);
            return;
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/optimized_skills_scrapper.ts", "", Error(String(err)));
    } finally {
        if (browser) {
            await browser.close();
        }
        if (page) {
            await page.close();
        }
    }
}
