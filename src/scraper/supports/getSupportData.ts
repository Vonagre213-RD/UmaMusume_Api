import type { Locator, Page } from "playwright";
import { clamp } from "../../helpers/math_clamp.js";
import type { Rarities } from "../../types/models/game/support.js";
import type { ChainEvent, EventChoice, StatGain, StatGainBlock, Support, SupportEffect, SupportEffectLevel, SupportEventsSection } from "../../types/supports/support.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, REGEX, RESOURCESPATHS, SELECTORS } from "../../variables/globals.js";
import { changeGametoraServer } from "../helpers/change_gametora_server.js";
import { getImage } from "../helpers/get_image.js";

export async function getSupportData(page: Page, url: string): Promise<Support> {
    await page.goto(`${GAMETORA_BASE_URL}${url}`, {
        timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
    });

    const infobox = page.locator(SELECTORS.supportInfoboxTopInfo);
    await infobox.waitFor({
        state: "attached",
        timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
    });
    const rightBlock = infobox.locator(":scope > div").nth(1);
    const rightBlockDivs = rightBlock.locator(":scope > div");

    const nameLanguage = page!.locator("input#eonCheckbox");
    await nameLanguage.click({
        button: "left",
        timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
    });

    const [supportPortrait, [jpName, enName], rarity, type, supportLevelsEffects, [skills, stats, eventsSkill], events] = await Promise.all([
        getSupportPortrait(page),
        getBasicSupportNames(rightBlockDivs),
        getRarity(rightBlockDivs, page),
        getType(rightBlockDivs, page),
        getSupportLevelsEffects(page),
        getSupportHintSkillsAndStatsGains(page),
        getSupportEvents(page)
    ]);

    const cardIdentificator = page.url().match(/.*\/(.*)/)![1]!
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
        },
        cardIdentificator: cardIdentificator,
        character: cardIdentificator.replaceAll(/[0-9]/, "").replace("-", "")
    };

    return support;
}

async function getBasicSupportNames(rightBlockDivs: Locator) {
    let [jpName, enName] = await rightBlockDivs.nth(0).locator("div").allTextContents();
    jpName = jpName!.replaceAll(REGEX.selectSquareBrackets, "");

    return [jpName, enName];
}

async function getRarity(rightBlockDivs: Locator, page: Page) {
    const rarities: Rarities[] = ["R", "SR", "SSR"];

    const rarityImageBlock = rightBlockDivs.nth(1);

    const image = await getImage(page, rarityImageBlock, GAMETORIA_MEDIA_BASE_URL, "", RESOURCESPATHS.game.rarities);

    const sanitizedText = image?.name.replaceAll(REGEX.selectLettersSpacesColonsUnderscoresAndDots, "");
    const rarityNumber = Number(sanitizedText);

    const rarity = rarities[clamp(0, 2, rarityNumber)];

    return rarity;
}

async function getType(rightBlockDivs: Locator, page: Page) {
    const types: string[] = ["speed", "stamina", "guts", "wit", "power", "pal", "group"];
    const typeImageBlock = rightBlockDivs.nth(2);
    const image = await getImage(page, typeImageBlock, GAMETORIA_MEDIA_BASE_URL, "", RESOURCESPATHS.game.rarities);
    const typeNumber = Number(image?.name.replaceAll(REGEX.selectLettersSpacesColonsUnderscoresAndDots, ""));
    const type = types[clamp(0, 6, typeNumber)];

    return type;
}
//must be last or it explodes
async function getReleaseDate(rightBlocksDivs: Locator, page: Page) {
    const releaseDateBlock = rightBlocksDivs.last();

    const jpReleaseDate = await releaseDateBlock.locator(":scope > div").nth(1).textContent();
    await changeGametoraServer(page, 3);

    await releaseDateBlock.locator("div", { hasText: "???" }).waitFor({ state: "hidden" });

    const enReleaseDateText = await releaseDateBlock.locator(":scope > div").nth(1).textContent();

    const enReleaseDateObject = new Date(enReleaseDateText!.replace("~", ""));

    const enReleaseDate = `${enReleaseDateObject.getFullYear()}-${enReleaseDateObject.getMonth() + 1}`;

    await changeGametoraServer(page, 0);

    return [jpReleaseDate, enReleaseDate];
}

async function getSupportPortrait(page: Page) {
    const infobox = page.locator(SELECTORS.supportInfoboxTopInfo);
    await infobox.waitFor({
        state: "attached",
        timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
    });
    const leftBlock = infobox.locator(":scope > div").nth(0);

    return await getImage(page, leftBlock, GAMETORIA_MEDIA_BASE_URL, "", RESOURCESPATHS.game.supports);
}

async function getSupportLevelsEffects(page: Page) {
    await getCardToLvlOne(page, 0);
    const effectsLevel: SupportEffectLevel[] = [];
    const uniqueEffect: { unlockedAt: number; description: string } = {
        unlockedAt: 0,
        description: ""
    };

    let currentLevel = await getCurrentLevel(page, 0);

    let max = false;
    while (!max) {
        const supportEffectsElements = await page.locator(SELECTORS.supportInfoboxEffect).all();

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
                    const unlockAtValue = Number(unlockAtText!.replaceAll(REGEX.selectLettersAndSpaces, ""));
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
            let value = Number(effectValueText!.replaceAll(REGEX.selectLettersSpacesDotsAndPercents, ""));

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
    const supportRowLevel = page.locator(SELECTORS.supportRowLevel).nth(position);
    const plusOneLevel = supportRowLevel.getByText("+1");

    await plusOneLevel.click({ button: "left" });

    const levelText = await supportRowLevel.getByText("Level").textContent();

    return Number(levelText!.replaceAll(REGEX.selectLettersSpacesAndColons, ""));
}

async function getCurrentLevel(page: Page, index: number) {
    const supportRowLevel = page.locator(SELECTORS.supportRowLevel).nth(index);
    const levelText = await supportRowLevel.getByText("Level").textContent();

    return Number(levelText!.replaceAll(REGEX.selectLettersSpacesAndColons, ""));
}

async function getCardToLvlOne(page: Page, position: number) {
    let currentLevel = await getCurrentLevel(page, position);
    const decreaseLevel = async () => {
        const supportRowLevel = page.locator(SELECTORS.supportRowLevel).nth(position);
        const minusOneLevel = supportRowLevel.getByText("-5");

        await minusOneLevel.click({ button: "left" });
        const levelText = await supportRowLevel.getByText("Level").textContent();

        return Number(levelText!.replaceAll(REGEX.selectLettersSpacesAndColons, ""));
    };

    while (currentLevel > 1) {
        currentLevel = await decreaseLevel();
    }
}

async function getSupportHintSkillsAndStatsGains(page: Page): Promise<[string[] | null, StatGainBlock[] | null, string[] | null]> {
    let skills: string[] | null = null;

    const hasHints = await page.getByText("Support hints", { exact: true }).locator(SELECTORS.supportHintsContainer).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await page.getByText("Support hints").locator(SELECTORS.supportHintsLoadingSpinner).waitFor({ state: "hidden" });

    const hintsCount = await page.getByText("Support hints").locator(SELECTORS.supportHintsContainer).count();

    if (hasHints && hintsCount > 0) {
        const hintsDiv = await page.getByText("Support hints", { exact: true }).locator(SELECTORS.supportHintsContainer).all();

        const skillsNames = await Promise.all(hintsDiv.map(async (div) => div.locator(":scope > div").nth(1).locator(":scope > div").nth(0).locator(":scope >div").nth(1).textContent()));
        skills = skillsNames.filter((name) => name !== null);
    }

    let stats: StatGainBlock[] | null = null;

    const hasStatsGainBlocks = await page.locator(SELECTORS.supportHintStatText).first().locator(":scope > div:nth-child(2)").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (hasStatsGainBlocks) {
        const statsGainsBlocks = await page.getByText("Support hints").locator(SELECTORS.supportHintsStatGainBlocks).all();
        stats = [];

        for (const block of statsGainsBlocks) {
            const statsSection = block.locator(SELECTORS.statGainBlockSection);

            const [blockName, statsDivs] = await Promise.all([await statsSection.nth(0).textContent(), statsSection.nth(1).locator(":scope > div").all()]);

            const blockNameOnlyNumbers = Number(blockName!.replaceAll(REGEX.selectLettersSpacesAndParentheses, ""));

            const blockNumber = Number.isNaN(blockNameOnlyNumbers) ? 0 : blockNameOnlyNumbers;

            const stat = await Promise.all(
                statsDivs.map(async (div) => {
                    const text = await div.textContent();

                    const regexRawNumbers = text!.replaceAll(REGEX.selectStatGainNumbers, "");

                    const values = regexRawNumbers.split("/").map((t) => Number(t));
                    const name = text!.match(REGEX.selectWordCharactersAndSpaces)![0].trim();

                    return { name, values };
                })
            );

            const statBlock: StatGainBlock = {
                unlocksAt: blockNumber,
                stats: stat
            };

            stats.push(statBlock);
        }
    }
    let eventsSkills: string[] | null = null;

    const hasEventsSkills = await page.getByText("Skills from events", { exact: true }).locator(":scope ~ div").first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    if (hasEventsSkills) {
        const eventsSkillsElements = await page.getByText("Skills from events", { exact: true }).locator(":scope ~ div").all();
        eventsSkills = (await Promise.all(eventsSkillsElements.map(async (div) => await div.locator(SELECTORS.eventSkillNamePath).textContent()))) as string[];
    }

    return [skills, stats, eventsSkills];
}

async function getEventsTitles(page: Page) {
    const trainingEventMainText = page.locator("div", {
        hasText: "Training Events"
    });

    const titles = await trainingEventMainText
        .locator(":scope ~ div")
        .filter({ hasNot: page.locator(":scope >  *") })
        .allTextContents();

    return titles.filter((t) => t !== "");
}

export async function getSupportEvents(page: Page) {
    const titles = await getEventsTitles(page);

    let currentLevel = 1;

    const levelSections = await page.locator(SELECTORS.supportRowLevel).count();

    if (levelSections === 2) {
        await getCardToLvlOne(page, 1);
    }

    let max = false;
    const sections: SupportEventsSection[] = titles.map((t) => ({
        name: t,
        chainEvents: []
    }));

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

        const name = text.replaceAll(REGEX.selectChevronsParenthesesAndSpaces, "");

        let level: "random" | number = "random";
        const levelText = text.match(REGEX.selectChevrons);

        if (levelText) {
            level = levelText![0].length;
        }
        await chainEventElement.click({ button: "left" });

        const windowElement = page.locator(SELECTORS.chainEventTooltipContent).last();

        if (!(await windowElement.isVisible({ timeout: 2000 }))) {
            await chainEventElement.click({ button: "left" });
        }

        const windowParentEl = page.locator(SELECTORS.chainEventTooltipRoot).last();
        await windowParentEl.evaluate((el) => (el.style.scale = "0.1"));

        const conditions = [];
        const showsAt = [];

        const hasConditions = await windowElement.getByText("div", { exact: true }).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (hasConditions) {
            const title = windowElement.getByText("div", { exact: true });
            const texts = await title.locator(":scope + ul > li").allTextContents();
            conditions.push(...texts);
        }

        const hasShowsAt = await windowElement.locator(SELECTORS.normalFontWeightDiv).isVisible();

        if (hasShowsAt) {
            const texts = await windowElement.locator(SELECTORS.normalFontWeightDiv).textContent();
            showsAt.push(...texts!.split("/").map((t) => t.trim()));
        }

        const hasScenarioLink = await windowElement.locator(SELECTORS.scenarioLinkCell).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
        let scenarioLinkText: string | null = null;

        if (hasScenarioLink) {
            const text = await windowElement.locator(SELECTORS.scenarioLinkCell).textContent();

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
        .locator(SELECTORS.eventChoiceElements)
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
        } catch (_err) {
            // silently skip failed choice parsing
        }
    }

    return choices;
}

async function getChoicesElementData(choiceElement: Locator): Promise<[string[][], string[]] | null> {
    try {
        await choiceElement.locator(SELECTORS.choiceDataDivs).first().waitFor({ state: "visible", timeout: 5000 });
        const [data, notes] = await choiceElement.locator(SELECTORS.choiceDataDivs).evaluateAll((elements) => {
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

        const hasFirstNote = await choiceElement.locator(SELECTORS.choiceRandomNoteDiv).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (hasFirstNote) {
            const firstNote = await choiceElement.locator(SELECTORS.choiceRandomNoteDiv).first().textContent();
            notes.unshift(firstNote!);
        }

        return [data, notes];
    } catch (_err) {
        return null;
    }
}

async function parseDataToChoices(data: string[][], notes: string[]) {
    return data.map((element, index) => {
        const statGains: StatGain[] = element.map((text) => {
            const valuesString = text.match(REGEX.selectStatNameAndValues);
            const names = valuesString![1]!.trim();

            const values = valuesString![2]!
                .replaceAll(REGEX.selectLettersAndSpaces, "")
                .split("/")
                .map((string) => Number(string.trim()));

            return {
                name: names,
                values: values
            };
        });

        const note = notes[index] ?? "no note";
        return {
            note: note,
            bonuses: statGains
        };
    });
}
