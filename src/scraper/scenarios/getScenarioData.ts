import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { Scenario } from "../../types/scenarios/scenario.js";
import { GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { getImage } from "../helpers/get_image.js";

export async function getScenarioData(page: Page, content: string): Promise<Scenario> {
    await page.goto(`${GAMETORA_BASE_URL}/umamusume/scenarios`);
    const element = page.getByText(content, { exact: true }).locator("../../..");

    const [logo, [releaseDate, hasSecretEvents, characters], statsCap] = await Promise.all([getScenarioLogo(page, element), getBasicData(element), getStatsCap(element)]);

    const scenario: Scenario = {
        logo: logo!,
        releaseDate: releaseDate,
        hasSecretEvents: hasSecretEvents,
        scenarioLinks: characters,
        statsCap: statsCap,
        name: logo!.name
    };

    return scenario;
}

async function getScenarioLogo(page: Page, element: Locator): Promise<BasicImageType | null> {
    const logoElement = element.locator(":scope > div").nth(0);

    return await getImage(page, logoElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.scenarios);
}

async function getBasicData(element: Locator): Promise<[string, boolean, string[]]> {
    const releaseData = (await element.getByText("Release date:").locator("..").innerText()).replaceAll("Release date:", "").trim();
    const secretEventsText = (await element.getByText("Secret events:").locator("..").innerText()).replaceAll("Secret events:", "").trim();

    const hasSecretEvents = secretEventsText === "Available";

    const scenarioLinkedCharacters = element.getByText("Scenario-linked characters:").locator("../..").locator(":scope a");

    const characters = (await scenarioLinkedCharacters.allTextContents()).map((c) => c.replaceAll("\n", " "));

    return [releaseData, hasSecretEvents, characters];
}

async function getStatsCap(element: Locator): Promise<{
    speed: number;
    stamina: number;
    power: number;
    guts: number;
    wit: number;
}> {
    const table = element.locator("table");

    const tableData = await basicTableScrapper(table, "none");

    const firstArrElement = tableData[0]!;

    const stats = Object.fromEntries(Object.entries(firstArrElement).map(([key, value]) => [key, Number(value)]));

    return stats as {
        speed: number;
        stamina: number;
        power: number;
        guts: number;
        wit: number;
    };
}
