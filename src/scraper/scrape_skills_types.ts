import type { Page } from "playwright";
import type { BasicImageType } from "../types/models/party_dash/shared_types.js";
import { error, ok, parseError, type Result } from "../types/result.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { BASE_URL } from "../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../variables/report.js";
import { basicTableScrapper } from "./helpers/basic_table_scrapper.js";
import printReportError from "./helpers/print_report_error.js";

export type SkillTableEntry = {
    icon: BasicImageType[];
    type: string;
    effectWhenActivated: string;
};

export interface SkillTypeSection {
    title: string;
    tables: SkillTableEntry[][];
    description: string | null;
}

export interface SkillsPage {
    introduction: string;
    howToObtain: string;
    skillTypes: SkillTypeSection[];
}

export async function scrapeSkillsTypes(page: Page): Promise<Result<SkillsPage, Error>> {
    try {
        await page.goto(`${BASE_URL}/Game:Skills`);

        const typesTitles = await page.locator("//div[h2[@id='Skill_Types']]/following-sibling::div[h3][preceding::h2[1]]").allInnerTexts();

        const skillTypes: SkillTypeSection[] = [];

        for (const title of typesTitles) {
            const id = title.replaceAll(" ", "_");

            let description = null;

            if (await page.locator(`div:has(h3#${id}) + p`).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
                description = await page.locator(`div:has(h3#${id}) + p`).innerText();
            }

            const tablesElement = await page.locator(`//div[h3[@id='${id}']]/following-sibling::table[preceding::h3[1][@id='${id}']]`).all();

            const tables: SkillTableEntry[][] = await Promise.all(tablesElement.map(async (table) => await basicTableScrapper<SkillTableEntry>(table, "empty", [], true)));

            skillTypes.push({
                title: title,
                description: description,
                tables: tables
            });
        }

        const howToObtain = await page.locator("div:has(h3#How_to_Obtain) + p").innerText();
        const introduction = await page.locator("p").first().innerText();

        return ok({
            howToObtain: howToObtain,
            introduction: introduction,
            skillTypes: skillTypes
        });
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/scrape_skills_types.ts", page.url(), err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/scrape_skills_types.ts", page.url(), Error(String(err)));
        return error(parseError(err));
    }
}
