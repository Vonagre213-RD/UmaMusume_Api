import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { Skill, SkillEffect, SkillInfo } from "../../types/models/skills/skill.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { basicTableKeyValueScrapper, type keyValueRow } from "../helpers/basic_table_key_value_scrapper.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { urlTypeMap } from "./scrape_skills_information.js";
import { stringToCamelCase } from "../helpers/string_to_camel_case.js";

export default async function scrapeSkill(page: Page, url: string, rarity: string): Promise<Result<Skill, Error>> {
    try {
        await page.goto(`${BASE_URL}${url}`);

        if (!(await page.locator(".skill-page-header").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime }))) {
            throw new ReportError("Invalid Skill", "src/scraper/skill/scrape_skill.ts", "warning", url, "skill is invalid");
        }
        const skillIcon = await getImage(page, page.locator(".skill-page-header"));
        skillIcon!.url = `${BASE_URL}${skillIcon?.url.replaceAll(/width=.*/g, "width=255")}`;

        const divNamesElement = page.locator("//*[@class='skill-page-header']/div[position()=2]");

        const skillInfoRows = await basicTableKeyValueScrapper(page.locator("//table[caption[text()='Skill Info']]"));

        const skillEffects = await getSkillEffects(page);

        const skillInfo = await updateSkillInfo(skillInfoRows);

        const type = urlTypeMap.get(skillIcon!.name) ?? "special skill";

        const skillBasicInfo = await getSkillNames(divNamesElement);
        console.log(skillBasicInfo);

        const fullSkill: Skill = {
            icon: skillIcon!,
            skillEffects: skillEffects,
            skillInfo: skillInfo,
            skillRarity: rarity,
            skillType: type,
            ...skillBasicInfo
        };

        return ok(fullSkill);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/skills/scrape_skill.ts", url, err);
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/scrape_skill.ts", url, Error(String(err)));
        return error(parseError(err));
    }
}

type SkillNamesAndDescription = {
    descriptionEN?: string;
    descriptionJP?: string;
    nameEN?: string;
    nameJP?: string;
    [key: string]: string;
};
export async function getSkillNames(namesElement: Locator) {
    const skillBasicInfo: SkillNamesAndDescription = {};

    const elementTexts = (await namesElement.innerText()).split("\n").filter((n) => n !== "");

    elementTexts.forEach((text, index) => {
        const types = ["name", "description", "description"] as const;

        const sanitizedText = text.replaceAll("JP", "");
        if (/[a-zA-Z]/.test(sanitizedText)) {
            const key = `${types[index]}EN`;
            skillBasicInfo[key] = sanitizedText;
        } else {
            const key = `${types[index]}JP`;
            skillBasicInfo[key] = sanitizedText;
        }
    });

    return skillBasicInfo;
}

async function updateSkillInfo(skillInfoRows: keyValueRow[]) {
    const skillInfo: SkillInfo = {
        skillPoints: 0,
        evaluationPoints: 0,
        pointRatio: 0
    };

    for (const row of skillInfoRows) {
        if (row.key === "Evaluation Points") {
            const splittedText = (row.value as string).split(" ");

            const points = Number(splittedText[0]!.trim());

            skillInfo.evaluationPoints = points;

            if (splittedText.length === 2) {
                const ratio = Number(splittedText[1]!.replaceAll(/[()]/g, "").trim());
                skillInfo.pointRatio = ratio;
            }
        }

        if (row.key === "Skill Points") {
            const splittedText = (row.value as string).split(" ");

            const points = Number(splittedText[0]!.trim());

            skillInfo.skillPoints = points;

            if (splittedText.length === 2) {
                const skillPointsFromPreviousUpgrades = Number(splittedText[1]!.trim());
                skillInfo.skillPointsFromPreviousUpgrades = skillPointsFromPreviousUpgrades;
            }
        }
        if (row.key === "Evolves From") {
            skillInfo.evolvesFrom = (row.value as BasicImageType & { text: string }).text;
        }
        if (row.key === "Evolution For") {
            skillInfo.evolutionFor = (row.value as BasicImageType & { text: string }).text;
        }
        if (row.key === "Unique Skill For") {
            skillInfo.uniqueSkillFor = (row.value as BasicImageType & { text: string }).text;
        }
    }

    return skillInfo;
}
async function getSkillEffects(page: Page) {
    const blocks = await page.locator(".skill-effect-wrapper.fit-content").all();

    const skillEffects: SkillEffect[] = [];

    for (const block of blocks) {
        const currentSkillEffect: Partial<SkillEffect> = {};
        const tables = block.locator("table");

        const effects = (await basicTableKeyValueScrapper(tables.first()))
            .map((e) => ({ name: e.key, value: e.value }))
            .map((effect) => {
                return {
                    ...effect,
                    value: Number((effect.value as string).replaceAll(/[a-zA-Z %]/g, ""))
                };
            });

        currentSkillEffect.effects = [...effects];
        const trElements = await tables.nth(1).locator("tr").all();

        let currentActivationCondition: "conditions" | "preconditions" = "conditions";

        for (const tr of trElements) {
            let thText = "";
            if (await tr.locator("th").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })) {
                thText = stringToCamelCase(await tr.locator("th").innerText(), " ");
            }

            if (["conditions", "preconditions"].includes(thText)) {
                currentActivationCondition = thText as "conditions" | "preconditions";
                currentSkillEffect[currentActivationCondition]! = [];
                console.log("hola");
            }

            const tdText = await getDataFromTd(tr.locator("td:has(span.tooltip)"));

            currentSkillEffect[currentActivationCondition]!.push(tdText);
        }

        skillEffects.push(currentSkillEffect as SkillEffect);

        async function getDataFromTd(td: Locator): Promise<string[]> {
            const textContent = await td.innerText();
            return textContent.split("AND").map((text) => text.trim());
        }
    }

    return skillEffects;
}
