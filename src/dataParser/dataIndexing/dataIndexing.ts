import * as fs from "fs";
import type { Character } from "../../types/models/character.js";
import type { FranchiseMedia } from "../../types/misc_types.js";
import type { Horse } from "../../types/models/irl_page/horse.js";
import type { Scenario } from "../../types/scenarios/scenario.js";
import type { Skill } from "../../types/models/skills/skill.js";
import type { Support } from "../../types/supports/support.js";
import type { THorse } from "../../types/dataParser/character/irlPage/pedigree.js";
import { irlPageTables } from "../character/irlPage/irlPageTables.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { PATHS } from "../../variables/globals.js";
import { FRANCHISE_MEDIA } from "../../variables/configuration_data.js";

export const charactersIdReference = new Map<string, string>();
export const horsesIdIndexes = new Map<string, string>();
export const skillsIdIndexes = new Map<string, string>();
export const scenarioIdIndexes = new Map<string, string>();
export const supportsIdIndexes = new Map<string, string>();

export function dataIndexing(): void {
    const franchisesData: {
        franchise: FranchiseMedia;
        characters: Character[];
    }[] = [];

    for (const media of FRANCHISE_MEDIA) {
        const rawCharactersData = fs.readFileSync(`${PATHS.webScrapper.umasData}/${media}.json`, "utf8");
        const characters = JSON.parse(rawCharactersData);
        franchisesData.push({ franchise: media, characters });
    }

    franchisesData.forEach((franchise) => {
        franchise.characters.sort((a, b) => (a.name > b.name ? 1 : -1));
    });

    let currFranchiseDataIndex = 0;
    franchisesData.forEach((franchise) => {
        franchise.characters.forEach((character) => {
            charactersIdReference.set(character.name, `character-${currFranchiseDataIndex}`);
            currFranchiseDataIndex++;
        });
    });

    indexHorses(franchisesData);
    indexSkills();
    indexScenarios();
    indexSupports();
}

//put in it's own file later i'm too lazy now

function indexSkills() {
    const skillsData: Skill[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.skills}/skills.json`, "utf-8"));

    skillsData.sort((a, b) => ((a.basicNamingInfo.jpName ?? "") > (b.basicNamingInfo.jpName ?? "") ? 1 : -1));

    for (const [index, skill] of skillsData.entries()) {
        const name = skill.basicNamingInfo.jpName as string;
        const id = `skill-${index}`;
    
        skillsIdIndexes.set(name, id)
    }
}

function indexHorses(franchisesData: { franchise: FranchiseMedia; characters: Character[] }[]) {
    const flattenedHorses: Horse[] = [];

    franchisesData.forEach((franchise) => {
        franchise.characters.forEach((characters) => {
            if (characters.irl_page && characters.irl_page.pedigree) {
                const flattenedHorse = flattenHorse(characters.irl_page.pedigree);

                flattenedHorses.push(...flattenedHorse);
            }
        });
    });

    flattenedHorses.sort((a, b) => (a.name > b.name ? 1 : -1));

    let currentHorseId = 0;
    flattenedHorses.forEach((horse) => {
        horsesIdIndexes.set(horse.name, `horse-${currentHorseId}`);
        currentHorseId++;
    });

    flattenedHorses.forEach((horse) => {
        const parsedHorse: THorse = {
            id: horsesIdIndexes.get(horse.name)!,
            name: horse.name,
            country: horse.country,
            sireId: horse.sire ? (horsesIdIndexes.get(horse.sire.name) ?? null) : null,
            damId: horse.dam ? (horsesIdIndexes.get(horse.dam.name) ?? null) : null
        };

        insertToTable<THorse>(irlPageTables.horses, parsedHorse.name, parsedHorse);
    });
}

function flattenHorse(horse: Horse | null): Horse[] {
    if (!horse) {
        return [];
    }

    return [horse, ...flattenHorse(horse.dam), ...flattenHorse(horse.sire)];
}

function indexScenarios() {
    const scenariosData: Scenario[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.scenarios}/scenarios.json`, "utf-8"));

    for (const [index, scenario] of scenariosData.entries()) {
        scenarioIdIndexes.set(scenario.name, `scenario-${index}`);
    }
}

function indexSupports() {
    const supportsData: Support[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.supports}/supports.json`, "utf-8"));

    supportsData.sort((a, b) => (a.names.jp > b.names.jp ? 1 : -1));

    for (const [index, support] of supportsData.entries()) {
        supportsIdIndexes.set(support.cardIdentificator, `support-${index}`);
    }
}
