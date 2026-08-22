import type { Locator, Page } from "playwright";
import { GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { createAptitudesTablePlaceholder, type AwakeningSkill, type EvolutionSkill, type InitialStatsBoonsEntry, type InitialStatsBoonsTable, type Objective, type Trainee } from "../../types/models/trainee/trainee.js";
import { getImage } from "../helpers/get_image.js";
import useGlobalNames from "../helpers/useGlobalNames.js";
import { getSupportEvents } from "../supports/getSupportData.js";

export default async function getTraineeData(page: Page, url: string) {
    await page.goto(`${GAMETORA_BASE_URL}${url}`, { timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

    await useGlobalNames(page);

    const [variantName, traineeName, event, stars] = await getTraineeNames(page);

    const baseStats = await getBaseStats(page);

    const aptitudes = await getTraineeAptitudes(page);

    const epithet = await getEphitet(page);

    const [uniqueSkill, innateSkills, eventSkills] = await getSkills(page);

    const awakeningSkills = await getAwakeningSkills(page);

    const evolutionSkills = await getEvolutionSkills(page);

    const objectives = await getObjectives(page);

    const events = await getSupportEvents(page);

    const portrait = await getTrainnerPortrait(page)
    const trainee: Trainee = {
        basicInfo: {
            event: event,
            variantName: variantName,
            trainee: traineeName,
            stars: stars,
            portrait: portrait!
        },
        inititalStats: baseStats,
        aptitudes: aptitudes,
        epithet: epithet!,
        skills: {
            awakeningsSkills: awakeningSkills,
            uniqueSkill: uniqueSkill,
            innateSkills: innateSkills!,
            eventSkills: eventSkills!,
            evolutionSkill: evolutionSkills
        },
        trainingEvents: events,
        objectives: objectives
    };

    return trainee;
}

async function getTrainnerPortrait(page: Page) {
    const element = page.locator(".characters_infobox_character_image__0XOd0");

    return await getImage(page, element.nth(1).locator(":scope > div").first(), GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.races);
}
async function getTraineeNames(page: Page): Promise<[string, string, string | null, number]> {
    const namesInfoBoxDiv = page.locator(".characters_infobox_top__Czjlp > div");

    const variantName = await namesInfoBoxDiv.first().textContent();
    const traineeName = await namesInfoBoxDiv.nth(1).textContent();
    let event: string | null = null;

    const divsAmount = await namesInfoBoxDiv.count();
    if (divsAmount > 3) {
        event = await namesInfoBoxDiv.nth(2).textContent();
    }

    const stars = (await namesInfoBoxDiv.last().textContent())!.replaceAll(/()]/g, "").length;

    return [variantName!, traineeName!, event, stars];
}

async function getBaseStats(page: Page) {
    const titleDiv = page.getByText("Base stats", { exact: true });
    const statDivs = (await titleDiv.locator(":scope ~ div").all()).slice(0, 2);

    const initialStatsTable: Partial<InitialStatsBoonsTable> = {
        stats: []
    };

    for (const statTable of statDivs) {
        const stars = (await statTable.locator(":scope > div").nth(0).textContent())!.length;

        const statsDivs = await statTable.locator(":scope > div").nth(1).locator(":scope > div").all();

        const statsArr = await Promise.all(statsDivs.map(async (div) => await getStatData(page, div)));

        const stats = Object.fromEntries(statsArr);
        initialStatsTable.stats!.push({ ...stats, starLevel: stars });
    }

    const bonusesDivs = await page.getByText("Stat bonuses", { exact: true }).locator(":scope + div > div > div").all();
    const bonusArr = await Promise.all(bonusesDivs.map(async (div) => await getBonusData(page, div)));

    const bonuses = Object.fromEntries(bonusArr) as InitialStatsBoonsEntry;

    initialStatsTable.bonuses = bonuses;

    return initialStatsTable as InitialStatsBoonsTable;
}

//too lazy to remap the sting that the numbers should be
async function getBonusData(page: Page, element: Locator) {
    const image = await getImage(page, element, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.rarities);

    const type = image!.name.toLowerCase();
    const text = await element.locator("div").textContent();
    const parse = Number(text!.replace("%", ""));

    const amount = Number.isNaN(parse) ? 0 : parse;

    return [type, amount / 100];
}

async function getStatData(page: Page, element: Locator) {
    const image = await getImage(page, element, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.rarities);

    const type = image!.name.toLowerCase();
    const amount = Number(await element.locator("div").textContent());

    return [type, amount];
}

async function getTraineeAptitudes(page: Page) {
    const titleDiv = page.getByText("Aptitude", { exact: true });
    const aptitudesTable = (await titleDiv.locator(":scope ~ div").all()).slice(0, 3);

    const aptitudes = createAptitudesTablePlaceholder();

    for (const div of aptitudesTable) {
        const title = await div.locator(":scope > div").nth(0).textContent();

        const aptitudesDiv = await div.locator(":scope > div").nth(1).locator(":scope > div").all();

        const aptitudesArr = await Promise.all(aptitudesDiv!.map(async (div) => await getAptitudeLevel(page, div)));

        const data = Object.fromEntries(aptitudesArr);

        aptitudes[title!.toLowerCase() as string] = data;
    }
    return aptitudes;
}

async function getAptitudeLevel(page: Page, element: Locator) {
    const image = await getImage(page, element, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.rarities);

    const level = image!.name.toLowerCase();
    const type = await element.locator("div").textContent();

    return [type!.toLowerCase(), level!.toLowerCase()];
}

async function getEphitet(page: Page) {
    const titleDiv = page.getByText("Epithets", { exact: true });
    const epithetBlock = titleDiv.locator(":scope + div");
    const name = await epithetBlock.locator(":scope > div > div").nth(0).locator(":scope > div").nth(1).textContent();
    return name;
}

async function getSkills(page: Page): Promise<[string, string[], string[]]> {
    const innateSkillsDivs = await page.locator('//div[text()="Innate skills"]/following-sibling::div[not(preceding::div[text()="Awakening skills"])]').all();
    innateSkillsDivs.pop();
    const uniqueSkillsDivs = await page.getByText("Unique skills", { exact: true }).locator(":scope ~ div").all();
    const eventSkillsDivs = await page.locator('//div[text()="Skills from events"]/following-sibling::div[not(preceding::div[text()="Objectives"])]').all();

    const uniqueSkill = await Promise.all(uniqueSkillsDivs.map(async (div) => await getSkillData(div)));
    const innateSkills = await Promise.all(innateSkillsDivs.map(async (div) => await getSkillData(div)));
    const eventSkills = await Promise.all(eventSkillsDivs.map(async (div) => await getSkillData(div)));

    return [uniqueSkill[0]!, innateSkills, eventSkills];
}

async function getSkillData(element: Locator) {
    let text = "";
    const directSibling = await element.locator(":scope  > div").nth(1).locator(":scope > div > div").first().isVisible();
    if (directSibling) {
        text = (await element.locator(":scope  > div").nth(1).locator(":scope > div > div").first().textContent()) as string;
        return text;
    }
    text = (await element.locator(":scope  > div > div").nth(1).locator(":scope > div > div").first().textContent()) as string;

    return text;
}

async function getAwakeningSkills(page: Page) {
    const awakeningSkillsDivs = await page.locator('//div[text()="Awakening skills"]/following-sibling::div[not(preceding::div[text()="Evolved skills"])]').all();

    const skills: AwakeningSkill[] = [];

    for (const div of awakeningSkillsDivs) {
        const level = await div.locator("div").first().textContent();
        const name = await getSkillData(div.locator(":scope > div").last());
        const itemsElement = await div.locator(":scope > div > div").nth(1).locator("span").all();

        const itemsImages = await Promise.all(itemsElement.map(async (div) => await getImage(page, div, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.items)));
        const items = itemsImages.filter((image) => image !== null).flatMap((text) => text.name);

        const skill = {
            level: Number(level!.replaceAll(/[a-zA-Z ]/g, "")!),
            name: name!,
            items: items
        };

        skills.push(skill);
    }

    skills.pop();
    return skills;
}

async function getEvolutionSkills(page: Page) {
    const evolutionsConditionsDivs = page.getByText("Evolved skills", { exact: true }).locator(":scope ~ div", { hasText: "Conditions:" });

    const data = await evolutionsConditionsDivs.evaluateAll((elements) => {
        const skills: EvolutionSkill[] = [];

        for (const element of elements) {
            const conditions: string[] = [];
            let currentSibling = element.nextElementSibling;
            let previousSkill = "";
            let currentSkill = "";

            while (currentSibling && currentSibling.textContent !== "Conditions:") {
                const text = currentSibling.textContent;

                if (text.includes("⟶")) {
                    previousSkill = text.replaceAll("⟶", "");
                } else if (currentSibling && currentSibling.childNodes.length >= 2) {
                    const name = getSkillDataDom(currentSibling as HTMLElement);
                    currentSkill = name;
                } else {
                    const divs = [...currentSibling.querySelectorAll(":scope > div > div")]
                        .map((div) => {
                            const i = div.querySelector("i");

                            if (i) {
                                i.remove();
                            }
                            return div.textContent;
                        })
                        .join(" or ");

                    conditions.push(divs);
                }

                currentSibling = currentSibling.nextElementSibling;
            }

            const skill: EvolutionSkill = {
                skillName: currentSkill,
                conditions: conditions,

                evolvesFrom: previousSkill
            };

            skills.push(skill);
        }

        return skills;

        function getSkillDataDom(element: HTMLElement) {
            const directSibling = element!.querySelector(":scope  > div:nth-child(2) > div > div:nth-child(2)")!.textContent;

            return directSibling;
        }
    });

    return data;
}

async function getObjectives(page: Page) {
    const titleDiv = page.getByText("Objectives", { exact: true });

    const elements = await titleDiv.locator(":scope + div > div").all();

    const objectives: Objective[] = [];

    for (const element of elements) {
        const type = await getImage(page, element, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.rarities);

        const text = await element.locator(":scope > div").nth(1).locator(":scope > div").nth(0).textContent();

        const goal = text!.replaceAll(/.*\./g, "").trim();
        const order = Number(text!.match(/.*\./)![0]!.replaceAll(/\. /g, ""));

        objectives.push({
            type: type!.name,
            goal: goal!,
            order: order
        });
    }

    return objectives;
}
