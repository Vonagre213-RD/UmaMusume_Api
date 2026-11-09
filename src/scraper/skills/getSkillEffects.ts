import type { Locator, Page } from "playwright";
import type { RawSpecialScalingTableRow, SpecialScaling, SpecialScalingTableRow, TriggerGroup } from "../../types/models/skills/skill.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";

type SkillEffects = TriggerGroup["effects"];

export type SkillEffectNamingData = {
    effects: SkillEffects;
    skillId: number;
};
export default async function getSkillEffects(skillLocator: Locator, page: Page): Promise<SkillEffectNamingData> {
    const moreButton = skillLocator.locator("div").last();

    await moreButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await page.locator(SELECTORS.skillTooltip).first().waitFor({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    const skillTooltip = page.locator(SELECTORS.skillTooltip).first();

    const triggerGroupsLocators = await getTriggerGroupsLocators(skillTooltip);

    const effects: SkillEffects = [];

    for (const triggerGroupLocator of triggerGroupsLocators) {
        effects.push(...(await getTriggerGroupEffects(page, triggerGroupLocator)));
    }

    const data = {
        skillId: await getSkillId(skillTooltip),
        effects: effects
    };

    await skillTooltip.evaluate((element) => {
        element.remove();
    });
    return data;
}

async function getSkillId(skillLocator: Locator) {
    const id = await skillLocator.getByText("ID:").locator("..").textContent();

    return Number(id!.replaceAll("ID:", ""));
}

async function getTriggerGroupsLocators(skillTooltip: Locator): Promise<Locator[]> {
    const hasTriggerGroups = await skillTooltip.locator("div", { hasText: "Trigger" }).first().isVisible();

    if (!hasTriggerGroups) {
        return [skillTooltip.locator(":scope > div", { hasText: REGEX.selectConditionsLabel })];
    }

    return await skillTooltip.locator("div ", { hasText: REGEX.selectNumberedTriggerLabel }).all();
}

async function getSpecialScaling(page: Page, effectElement: Locator): Promise<SpecialScaling | null> {
    const specialScalingElement = effectElement.locator("span", { hasText: "Special scaling" });

    await specialScalingElement.click({ button: "left" });

    const tableContainer = page.locator(SELECTORS.tooltipWindow).last();

    const tableElement = tableContainer.locator("table");

    const tableRawData = await basicTableScrapper<RawSpecialScalingTableRow>(tableElement, "empty", ["stat", "multiplier", "total"]);

    const tableData: SpecialScalingTableRow[] = tableRawData.map((row) => {
        return {
            stat: row.stat,
            multiplier: Number(row.multiplier.replaceAll(/[a-zA-Z]/g, "")),
            total: Number(row.total)
        };
    });

    const allDivs = tableContainer.locator("div");

    const baseValue = Number((await allDivs.first().textContent())!.replaceAll(/[a-zA-Z ]/g, "").replace(/\.$/, ""));

    const description = await allDivs.last().textContent();

    await specialScalingElement.evaluate((el) => el.remove());

    return {
        baseValue: baseValue,
        descripttion: description!,
        scalingValues: tableData
    };
}

async function getTriggerGroupEffects(page: Page, triggerGroupLocator: Locator): Promise<SkillEffects> {
    const effectsElements = await triggerGroupLocator.locator(":scope > div > div").filter({ hasText: REGEX.selectEffectLabel, hasNotText: "Target" }).all();

    const effects: SkillEffects = [];

    for (const effectElement of effectsElements) {
        const text = await effectElement.textContent();

        const hasSibling = await effectElement.locator(":scope + div").isVisible();

        let target = null;

        if (hasSibling) {
            const siblingText = await effectElement.locator(":scope + div").textContent();

            if (siblingText!.includes("Target") || siblingText!.includes("target")) {
                target = siblingText!.match(REGEX.selectTargetAfterColon)![1];
            }
        }

        if (!text) {
            continue;
        }
        let effectTexts: RegExpMatchArray | null = null;

        if (!text.includes("target")) {
            effectTexts = text!.match(REGEX.selectEffectNameAndAmount)!;

            if (!effectTexts) {
                continue;
            }
        }
        if (effectTexts === null) {
            continue;
        }

        let amount: number = Number(effectTexts[2]!.replaceAll(REGEX.removeAllText, ""));

        if (!amount || Number.isNaN(amount)) {
            amount = 0;
        }

        let specialScaling: SpecialScaling | null = null;
        if (text.includes("Special scaling")) {
            specialScaling = await getSpecialScaling(page, effectElement);
        }

        /* effects.push({
            name: effectTexts[1]!.replaceAll(REGEX.selectEffectNumberedPrefix, "").replaceAll(/Increase|Stat Up|Decrease|Stat Down/g, "").trim()!,
            amount: amount,
            target: target ?? null,
            specialScaling: specialScaling
        }); */
    }

    return effects;
}
