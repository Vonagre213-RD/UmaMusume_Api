import type { Page } from "playwright";
import type { BasicImageType, StatRanks } from "../../types/models/party_dash/shared_types.js";
import {
    type AptitudeEntry,
    type AptitudesTable,
    createAptitudesTablePlaceholder,
    type TemporallevelAndSkillEntry,
    type LevelAndSkillEntry,
    type InitialStatsBoonsEntry,
    type InitialStatsBoonsTable,
    createTraineeBasicDataPlaceholder,
    type Trainee,
    type HowToUnlockSection,
    type TraineeBasicData
} from "../../types/models/trainee/trainee.js";
import { BASE_URL } from "../../variables/globals.js";
import type { keyValueRow } from "../helpers/basic_table_key_value_scrapper.js";
import { stringToCamelCase } from "../helpers/string_to_camel_case.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { getElementDescription } from "../helpers/get_element_description.js";
import { getSkillNames } from "../skills/scrape_skill.js";

export default async function getTrainee(page: Page, url: string) {
    await page.goto(`${BASE_URL}${url}`);
    const rawTableData = await getAptitudes(page);

    const aptitudesTable = createAptitudesTable(rawTableData);

    const levelsAndSkilltable = page.locator("//table[caption[text()='Levels & Skills']]");
    const levelsAndSkillsRawTable = await basicTableScrapper<TemporallevelAndSkillEntry>(levelsAndSkilltable, "level", [], true, true);
    const levelsAndSkills = sanitizeLevelAndSkillsData(levelsAndSkillsRawTable);
    const initialStatsBoonsTable = page.locator("//table[caption[text()='Initial Stats & Boons']]");

    const initialStatsAndBoonsRawTable = await basicTableScrapper<{ starLevel: number & InitialStatsBoonsEntry }>(initialStatsBoonsTable, "starLevel");

    const initialStatsAndBoons: InitialStatsBoonsTable = sanitizeInitialStatsAndBoons(initialStatsAndBoonsRawTable);
    const traineeBasicData = await getTraineeNameAndStars(page);

    const divNamesElement = page.locator("//*[@class='skill-page-header']/div[position()=2]");

    const uniqueSkillNames = await getSkillNames(divNamesElement);

    const slicedSkillNames = Object.entries(uniqueSkillNames)[0];

    const trainee: Trainee = {
        ...traineeBasicData,
        uniqueSkillName: slicedSkillNames![1],
        initialStatsAndBoons: initialStatsAndBoons,
        levelsAndSkills,
        aptitudes: aptitudesTable
    };

    const howToUnlockSection = await getHowToUnlock(page);

    if (howToUnlockSection) {
        trainee.HowToUnlockSection = howToUnlockSection;
    }

    return trainee;
}

async function getHowToUnlock(page: Page): Promise<HowToUnlockSection | null> {
    const hasHowToUnlockSection = await page.locator("div:has(> h2#How_to_Unlock)").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });
    if (!hasHowToUnlockSection) {
        return null;
    }

    const tazunaTip = await page.locator("//div[h2[@id='How_to_Unlock']]/following-sibling::div/div/div[last()]").last().textContent();

    const liElements = await page.locator("//div[h2[@id='How_to_Unlock']]/following-sibling::ul[1]/li").all();

    const descriptionList = [];

    for (const liElement of liElements) {
        const description = await getElementDescription(liElement);

        descriptionList.push(...description);
    }

    return {
        instructions: descriptionList,
        tazunaTip: tazunaTip!
    };
}

async function getTraineeNameAndStars(page: Page): Promise<TraineeBasicData> {
    const namesSection = page.locator(".card-image + div");
    const placeHolder = createTraineeBasicDataPlaceholder();

    const cards = await page.locator(".card-h1, .card-h2").allInnerTexts();

    cards!.forEach((text) => {
        const types = ["Title", ""] as const;

        const separatedNames = text.match(/(\[.*\])(.*)/)!.splice(1);

        separatedNames.forEach((name, index) => {
            if (/[a-zA-Z]/.test(name)) {
                placeHolder.names[`english${types[index]!}`] = name.replace("JP", "").replaceAll(/[[\]]/g, "").trim();
            } else {
                placeHolder.names[`japanese${types[index]!}`] = name.replaceAll(/[[\]]/g, "").trim();
            }
        });
    });

    const stars = (await page.locator(".card-h3").innerText()).match(/(\((.*)\))/)![2]!.length;

    placeHolder.stars = stars;

    const releaseDates = await namesSection.locator("div:not(.card-h1, .card-h2, .card-h3)").allTextContents();

    releaseDates.forEach((text, index) => {
        const region = ["japan", "global"] as const;

        placeHolder[`${region[index]!}ReleaseDate`] = text.match(/: (.*)/)![1] ?? null;
    });

    return placeHolder;
}

function sanitizeInitialStatsAndBoons(initialStatsBoonsEntry: { starLevel: number & InitialStatsBoonsEntry }[]): InitialStatsBoonsTable {
    const parsedValues = initialStatsBoonsEntry.map((entry) => {
        return Object.fromEntries(Object.entries(entry).map(([key, value]) => [key, Number(value.toString().replaceAll(/[a-zA-Z★%]/g, ""))]));
    }) as { starLevel: number & InitialStatsBoonsEntry }[];

    const lastEntry = parsedValues.pop() as { starLevel: number & InitialStatsBoonsEntry };

    const rawBonus = Object.fromEntries(Object.entries(lastEntry).slice(1));

    const parsedBonuses = Object.fromEntries(Object.entries(rawBonus).map(([key, value]) => [key, value / 100 + 1])) as InitialStatsBoonsEntry;

    return {
        bonuses: parsedBonuses,
        stats: parsedValues
    };
}

function sanitizeLevelAndSkillsData(rawData: TemporallevelAndSkillEntry[]) {
    const sanitizedData: LevelAndSkillEntry[] = rawData.map((entry) => {
        const skills = entry.skills.map((skill) => parseSkillData(skill));
        let evolutions = null;

        if (entry.evolutions) {
            evolutions = entry.evolutions.map((evolution) => parseSkillData(evolution));
        }

        return {
            level: Number(entry.level.replaceAll(/[a-zA-Z.]/g, "").trim()),
            evolutions,
            skills
        };
    });

    function parseSkillData(skill: { text: string; image: BasicImageType }) {
        return {
            name: skill.text,
            icon: {
                ...skill.image,
                url: skill.image.url.replace(/width=.*/, "width=255")
            }
        };
    }

    return sanitizedData;
}

function createAptitudesTable(rawTableData: keyValueRow[][]) {
    const tablePlaceholder = createAptitudesTablePlaceholder();

    const tableMainKeys = ["tracks", "distances", "runningStyles"] as const;

    rawTableData.forEach((row, index) => {
        const category = tableMainKeys[Math.min(index, 2)] as string;

        row.forEach((column) => {
            tablePlaceholder[category]![stringToCamelCase(column.key, "_")] = parseColumnData(column);
        });
    });

    function parseColumnData(column: keyValueRow): AptitudeEntry {
        return {
            icon: column.value as BasicImageType,
            rank: (column.value as BasicImageType).name.replace("Rank_", "") as StatRanks
        };
    }

    return tablePlaceholder;
}

async function getAptitudes(page: Page) {
    const table = page.locator("//table[caption[text()='Aptitudes']]");

    const tr_elements = table.locator("tbody > tr");

    const data = await tr_elements.evaluateAll((elements) => {
        const rows: keyValueRow[][] = [];

        elements.forEach((element) => {
            const th_elements = element.querySelectorAll("th");
            const columns: keyValueRow[] = [];

            th_elements.forEach((thElement) => {
                const tdElement = thElement.nextElementSibling;

                if ((tdElement && tdElement.childElementCount === 0) || !tdElement || tdElement.tagName !== "TD") {
                    return;
                }

                columns.push({
                    key: thElement.innerText!,
                    value: getImage(tdElement as HTMLElement)!
                });
            });
            rows.push(columns);
        });

        function getImage(element: HTMLElement, name?: string): BasicImageType | null {
            const imageUrl = element.querySelector("img")!.getAttribute("src");

            if (!imageUrl) {
                return null;
            }

            let imageUrlInBetterQuality = `https://umamusu.wiki${imageUrl.replaceAll(/width=.*/g, "width=63")}`;

            if (!name) {
                const name = imageUrl.match(/f=([^&]+)/)![1] ?? imageUrl.replace("/", "_");
                return {
                    url: imageUrlInBetterQuality,
                    name: name.replaceAll(".png", ""),
                    path: `resources/party_dash/stories/${name}`
                };
            }

            return {
                url: imageUrlInBetterQuality,
                name: name.replaceAll(".png", ""),
                path: `resources/party_dash/stories/${name}.png`
            };
        }
        return rows;
    });

    return data;
}
