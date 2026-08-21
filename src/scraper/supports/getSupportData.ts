import type { Locator, Page } from "playwright";
import { clamp } from "../../helpers/math_clamp.js";
import type { Rarities } from "../../types/models/game/support.js";
import type { ChainEvent, EventChoice, StatGain, Support, SupportEffect, SupportEffectLevel, SupportEventsSection } from "../../types/supports/support.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { getImage } from "../helpers/get_image.js";

export async function getSupportData(page: Page, url: string): Promise<Support> {
    await page.goto(`${GAMETORA_BASE_URL}${url}`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    const infobox = page.locator("div.supports_infobox_top_info__0qnxE");
    await infobox.waitFor({ state: "attached", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    const rightBlock = infobox.locator(":scope > div").nth(1);
    const rightBlockDivs = rightBlock.locator(":scope > div");

    const nameLanguage = page!.locator("input#eonCheckbox");
    await nameLanguage.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime, noWaitAfter: true });

    const supportPortrait = await getSupportPortrait(page);
    const [jpName, enName] = await getBasicSupportNames(rightBlockDivs);

    const rarity = await getRarity(rightBlockDivs, page);

    const type = await getType(rightBlockDivs, page);
    const supportLevelsEffects = await getSupportLevelsEffects(page);

    const [skills, stats, eventsSkill] = await getSupportHintSkillsAndStatsGains(page);

    const events = await getSupportEvents(page);

    const [jpReleaseDate, enReleaseDate] = await getReleaseDate(rightBlockDivs, page);

    const support = {
        portrait: supportPortrait!,
        names: {
            en: enName!,
            jp: jpName!
        },
        rarity: rarity!,
        type: type!,
        supportEffects: supportLevelsEffects,
        skills: {
            hint: skills,
            events: eventsSkill as string[]
        },
        stats: stats,
        events: events,
        releaseDates: {
            en: enReleaseDate!,
            jp: jpReleaseDate!
        }
    };

    return support;
}

async function getBasicSupportNames(rightBlockDivs: Locator) {
    let [jpName, enName] = await rightBlockDivs.nth(0).locator("div").allTextContents();
    jpName = jpName!.replaceAll(/[[\]]/g, "");

    return [jpName, enName];
}

async function getRarity(rightBlockDivs: Locator, page: Page) {
    const rarities: Rarities[] = ["R", "SR", "SSR"];

    const rarityImageBlock = rightBlockDivs.nth(1);

    const image = await getImage(page, rarityImageBlock, GAMETORIA_MEDIA_BASE_URL, "", RESOURCESPATHS.game.rarities);

    const sanitizedText = image?.name.replaceAll(/[a-zA-Z :_.]/g, "");
    const rarityNumber = Number(sanitizedText);

    const rarity = rarities[clamp(0, 2, rarityNumber)];

    return rarity;
}

async function getType(rightBlockDivs: Locator, page: Page) {
    const types: string[] = ["speed", "stamina", "guts", "wit", "power", "pal", "group"];
    const typeImageBlock = rightBlockDivs.nth(2);
    const image = await getImage(page, typeImageBlock, GAMETORIA_MEDIA_BASE_URL, "", RESOURCESPATHS.game.rarities);
    const typeNumber = Number(image?.name.replaceAll(/[a-zA-Z :_.]/g, ""));
    const type = types[clamp(0, 6, typeNumber)];

    return type;
}
//must be last or it explodes
async function getReleaseDate(rightBlocksDivs: Locator, page: Page) {
    const releaseDateBlock = rightBlocksDivs.last();

    const jpReleaseDate = await releaseDateBlock.locator(":scope > div").nth(1).textContent();
    await changeGametoraServer(page, 2);

    await releaseDateBlock.locator("div", { hasText: "???" }).waitFor({ state: "hidden" });

    const enReleaseDateText = await releaseDateBlock.locator(":scope > div").nth(1).textContent();

    const enReleaseDateObject = new Date(enReleaseDateText!.replace("~", ""));

    const enReleaseDate = `${enReleaseDateObject.getFullYear()}-${enReleaseDateObject.getMonth() + 1}`;

    await changeGametoraServer(page, 0);

    return [jpReleaseDate, enReleaseDate];
}

async function getSupportPortrait(page: Page) {
    const infobox = page.locator("div.supports_infobox_top_info__0qnxE");
    await infobox.waitFor({ state: "attached", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    const leftBlock = infobox.locator(":scope > div").nth(0);

    return await getImage(page, leftBlock, GAMETORIA_MEDIA_BASE_URL, "", RESOURCESPATHS.game.supports);
}

async function getSupportLevelsEffects(page: Page) {
    await getCardToLvlZero(page, 0);
    const effectsLevel: SupportEffectLevel[] = [];
    const uniqueEffect: { unlockedAt: number; description: string } = {
        unlockedAt: 0,
        description: ""
    };

    let currentLevel = await getCurrentLevel(page, 0);

    let max = false;
    while (!max) {
        const supportEffectsElements = await page.locator(".supports_infobox_effect__qEhCR").all();

        const effects: SupportEffect[] = [];
        for (const element of supportEffectsElements) {
            const effectName: string = await element
                .locator("div")
                .nth(0)
                .evaluate((node) =>
                    [...node.childNodes]
                        .filter((n) => n.nodeType === n.TEXT_NODE)
                        .map((n) => n.textContent)
                        .join("")
                );

            const hasUnlockAt = await element.locator("div").locator("span", { hasText: "Unlocked at level" }).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
            let unlockedAt = 0;

            if (hasUnlockAt) {
                const unlockAtText = await element.locator("div").locator("span").textContent();

                if (unlockAtText !== "") {
                    const unlockAtValue = Number(unlockAtText!.replaceAll(/[a-zA-Z ]/g, ""));
                    unlockedAt = unlockAtValue;
                }
            }
            if (effectName === "Unique Effect") {
                const effectDescription = await element.locator("div").nth(1).textContent();

                uniqueEffect.description = effectDescription!;

                uniqueEffect.unlockedAt = unlockedAt;
                continue;
            }

            const effectValueText = await element.locator("div").locator("span").textContent();
            let value = Number(effectValueText!.replaceAll(/[a-zA-Z .%]/g, ""));

            if (effectValueText!.includes("%")) {
                value = value / 100;
            }

            const effect: SupportEffect = {
                unlockedAt: unlockedAt,
                name: effectName,
                value: value
            };

            effects.push(effect);
        }

        effectsLevel.push({
            level: currentLevel,
            effects: effects
        });

        const newLevel = await increaseSupportLevel(page, 0);

        if (newLevel === currentLevel) {
            max = true;
        }

        currentLevel = newLevel;
    }

    return effectsLevel;
}

async function increaseSupportLevel(page: Page, position: number) {
    const supportRowLevel = page.locator(".supports_row_level__jTnhB").nth(position);
    const plusOneLevel = supportRowLevel.getByText("+1");

    await plusOneLevel.click({ button: "left" });

    const levelText = await supportRowLevel.getByText("Level").textContent();

    return Number(levelText!.replaceAll(/[a-zA-Z :]/g, ""));
}

async function getCurrentLevel(page: Page, index: number) {
    const supportRowLevel = page.locator(".supports_row_level__jTnhB").nth(index);
    const levelText = await supportRowLevel.getByText("Level").textContent();

    return Number(levelText!.replaceAll(/[a-zA-Z :]/g, ""));
}

async function getCardToLvlZero(page: Page, position: number) {
    let currentLevel = await getCurrentLevel(page, position);
    const decreaseLevel = async () => {
        const supportRowLevel = page.locator(".supports_row_level__jTnhB").nth(position);
        const minusOneLevel = supportRowLevel.getByText("-1");

        await minusOneLevel.click({ button: "left" });
        const levelText = await supportRowLevel.getByText("Level").textContent();

        return Number(levelText!.replaceAll(/[a-zA-Z :]/g, ""));
    };

    while (currentLevel > 1) {
        currentLevel = await decreaseLevel();
    }
}

async function getSupportHintSkillsAndStatsGains(page: Page): Promise<[string[] | null, StatGain[] | null, string[] | null]> {
    let skills: string[] | null = null;

    const hasHints = await page.getByText("Support hints", { exact: true }).locator(":scope + div + div >div").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    if (hasHints) {
        const hintsDiv = await page.getByText("Support hints", { exact: true }).locator(":scope + div + div >div").all();

        const skillsNames = await Promise.all(hintsDiv.map(async (div) => div.locator(":scope > div").nth(1).locator(":scope > div").nth(0).locator(":scope >div").nth(1).textContent()));
        skills = skillsNames.filter((name) => name !== null);
    }

    let stats: StatGain[] | null = null;

    const hasStatsGain = await page.locator(".supports_infobox_hint_stat_text__bN0yT").first().locator(":scope > div:nth-child(2)").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (hasStatsGain) {
        const texts = await page.locator(".supports_infobox_hint_stat_text__bN0yT").first().locator(":scope > div:nth-child(2) > div").allTextContents();

        stats = texts.map((text) => {
            const statName = text!.replaceAll(/[0-9+]/g, "").trim();
            const values = text!
                .replaceAll(/[a-zA-Z ]/g, "")
                .split("/")
                .map((n) => Number(n.trim()));

            const stat = {
                name: statName!,
                value: values
            };

            return stat;
        });
    }

    let eventsSkills: string[] | null = null;

    const hasEventsSkills = await page.getByText("Skills from events", { exact: true }).locator(":scope ~ div").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (hasEventsSkills) {
        const eventsSkillsElements = await page.getByText("Skills from events", { exact: true }).locator(":scope ~ div").all();
        eventsSkills = (await Promise.all(eventsSkillsElements.map(async (div) => await div.locator(":scope > div:nth-child(2) > div:nth-child(1) > div:nth-child(2)").textContent()))) as string[];
    }

    return [skills, stats, eventsSkills];
}

async function getEventsTitles(page: Page) {
    const trainingEventMainText = page.locator("div", { hasText: "Training Events" });

    const titles = await trainingEventMainText
        .locator(":scope ~ div")
        .filter({ hasNot: page.locator(":scope >  *") })
        .allTextContents();

    return titles.filter((t) => t !== "");
}

export async function getSupportEvents(page: Page) {
    const titles = await getEventsTitles(page);

    let currentLevel = 0;

    const levelSections = await page.locator(".supports_row_level__jTnhB").count();

    if (levelSections === 2) {
        await getCardToLvlZero(page, 1);
    }

    let max = false;
    const sections: SupportEventsSection[] = titles.map((t) => ({ name: t, chainEvents: [] }));

    while (!max) {
        for (const section of sections) {
            const chainEvents = await getSectionEvents(page, section.name);

            section.chainEvents.push({
                level: currentLevel,
                events: chainEvents
            });
        }

        if (levelSections === 2) {
            const newLevel = await increaseSupportLevel(page, 1);

            if (newLevel === currentLevel) {
                max = true;
            }

            currentLevel = newLevel;
        } else {
            max = true;
        }
    }

    return sections;
}

async function getSectionEvents(page: Page, titleName: string): Promise<ChainEvent[]> {
    const chainEventsContainer = page.getByText(titleName, { exact: true }).first();

    const chainEventsElements = await chainEventsContainer.locator(":scope + div > button").all();

    const chainEvents: ChainEvent[] = [];

    for (const chainEventElement of chainEventsElements) {
        const text = (await chainEventElement.textContent()) as string;

        const name = text.replaceAll(/[❯() ]+/g, "");

        let level: "random" | number = "random";
        const levelText = text.match(/[❯]+/);

        if (levelText) {
            level = levelText![0].length;
        }
        await chainEventElement.click({ button: "left" });

        const windowElement = page.locator("[data-tippy-root] .tippy-content > div").last();

        if (!(await windowElement.isVisible({ timeout: 2000 }))) {
            await chainEventElement.click({ button: "left" });
        }
        const conditions = [];
        const showsAt = [];

        const hasConditions = await windowElement.getByText("div", { exact: true }).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (hasConditions) {
            const title = windowElement.getByText("div", { exact: true });
            const texts = await title.locator(":scope + ul > li").allTextContents();
            conditions.push(...texts);
        }

        const hasShowsAt = await windowElement.locator("div[style='font-weight: normal']").isVisible();

        if (hasShowsAt) {
            const texts = await windowElement.locator("div[style='font-weight: normal']").textContent();
            showsAt.push(...texts!.split("/").map((t) => t.trim()));
        }

        const hasScenarioLink = await windowElement.locator(".eventhelper_ecell__B48KX").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
        let scenarioLinkText: string | null = null;

        if (hasScenarioLink) {
            const text = await windowElement.locator(".eventhelper_ecell__B48KX").textContent();

            scenarioLinkText = text!.replace("※ Scenario link:", "").trim();
        }

        const choices: EventChoice[] = await getElementChoices(windowElement);

        const chainEvent: ChainEvent = {
            choices: choices,
            level: level,
            conditions: conditions,
            showsAt: showsAt,
            scenarioLink: scenarioLinkText,
            name: name
        };

        chainEvents.push(chainEvent);
    }

    return chainEvents;
}

async function getElementChoices(windowElement: Locator) {
    const choiceElements = await windowElement
        .first()
        .locator(":scope > div >div:nth-child(2) > div")
        .filter({ hasNotText: /Conditions:|Reward:/ })
        .all();

    const choices: EventChoice[] = [];
    let choicePosition: string = "solo";

    for (const choiceElement of choiceElements) {
        try {
            const hasPosition = await choiceElement.locator(":scope > span").first().isVisible();

            if (hasPosition) {
                choicePosition = (await choiceElement.locator("span").first().textContent()) as string;
            }
            const arr = await getChoicesElementData(choiceElement.locator(":scope > div").filter({ hasNotText: "Conditions:" }).last());

            if (!arr) {
                continue;
            }

            const [data, notes] = arr;
            const outcomes = await parseDataToChoices(data, notes);

            choices.push({
                position: choicePosition,
                outcomes: outcomes
            });
        } catch (err) {
            // silently skip failed choice parsing
        }
    }

    return choices;
}

async function getChoicesElementData(choiceElement: Locator): Promise<[string[][], string[]] | null> {
    try {
        await choiceElement.locator(":scope > div:not(.eventhelper_random_text__bpcCx)").first().waitFor({ state: "visible", timeout: 5000 });
        const [data, notes] = await choiceElement.locator(":scope > div:not(.eventhelper_random_text__bpcCx)").evaluateAll((elements) => {
            const data: string[][] = [];
            const notes: string[] = [];

            let currentData: string[] = [];
            for (const element of elements) {
                const text = element.textContent;

                if (text.includes("or ")) {
                    notes!.push(text);
                    data.push(currentData);
                    currentData = [];
                    continue;
                }
                currentData.push(text);
            }
            data.push(currentData);

            return [data, notes];
        });

        const hasFirstNote = await choiceElement.locator(":scope > div.eventhelper_random_text__bpcCx").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (hasFirstNote) {
            const firstNote = await choiceElement.locator(":scope > div.eventhelper_random_text__bpcCx").first().textContent();
            notes.unshift(firstNote!);
        }

        return [data, notes];
    } catch (err) {
        return null;
    }
}

async function parseDataToChoices(data: string[][], notes: string[]) {
    return data.map((element, index) => {
        const statGains: StatGain[] = element.map((text) => {
            const valuesString = text.match(/([0-9 a-zA-Z]+)(.*)/);
            const names = valuesString![1]!.trim();

            const values = valuesString![2]!
                .replaceAll(/[a-zA-Z ]/g, "")
                .split("/")
                .map((string) => Number(string.trim()));

            return {
                name: names,
                value: values
            };
        });

        const note = notes[index] ?? "no note";
        return {
            note: note,
            bonuses: statGains
        };
    });
}
