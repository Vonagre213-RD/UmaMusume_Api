import * as fs from "node:fs";
import type { THorse } from "../../types/dataParser/character/irlPage/pedigree.js";
import type { FranchiseMedia } from "../../types/misc_types.js";
import type { Character } from "../../types/models/character.js";
import type { Horse } from "../../types/models/irl_page/horse.js";
import type { Team } from "../../types/models/party_dash/team.js";
import type { Skill } from "../../types/models/skills/skill.js";
import type { Trainee } from "../../types/models/trainee/trainee.js";
import type { Scenario } from "../../types/scenarios/scenario.js";
import type { Support } from "../../types/supports/support.js";
import { FRANCHISE_MEDIA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { irlPageTables } from "../character/irlPage/irlPageTables.js";
import { insertToTable } from "../helpers/insertToTable.js";

export const charactersIdReference = new Map<string, string>();
export const traineeIdReference = new Map<string, string>();
export const horsesIdIndexes = new Map<string, string>();
export const skillsIdIndexes = new Map<string, string>();
export const enToJpSkillName = new Map<string, string>();
export const scenarioIdIndexes = new Map<string, string>();
export const supportsIdIndexes = new Map<string, string>();
export const partyDashTeamsCharactersId = new Map<string, string[]>();
export const partyDashCharactersIdIndexes = new Map<string, string>();

export function dataIndexing(): void {
    const franchisesData: {
        franchise: FranchiseMedia;
        characters: Character[];
    }[] = [];

    for (const media of FRANCHISE_MEDIA) {
        const dataPath = `${PATHS.webScrapper.umasData}/${media}.json`;

        if (!fs.existsSync(dataPath)) {
            continue;
        }
        const rawCharactersData = fs.readFileSync(dataPath, "utf8");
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
    indexTrainees();
    indexTeamsCharacters();
}

//put in it's own file later i'm too lazy now

function indexTeamsCharacters() {
    const dataPath = `${PATHS.webScrapper.partyDash}/teams.json`
    if (!fs.existsSync(dataPath)) {
        return null;
    }
    const teams: Team[] = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    teams.sort((a, b) => (a > b ? 1 : -1));

    teams.forEach((team, _i) => {
        team.members.sort((a, b) => (a > b ? 1 : -1));

        const members: string[] = [];
        team.members.forEach((member, i) => {
            partyDashCharactersIdIndexes.set(member.name, `partyDash_Character-${i}`);

            members.push(charactersIdReference.get(member.name)!);
        });

        partyDashTeamsCharactersId.set(team.name, members);
    });
}
function indexTrainees() {
    const dataPath = `${PATHS.webScrapper.trainees}/trainees.json`;

    if (!fs.existsSync(dataPath)) {
        return null;
    }
    const trainees: Trainee[] = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    trainees.sort((a, b) => (a > b ? 1 : -1));

    trainees.forEach((trainee, i) => {
        const event = trainee.basicInfo.event ? `_${trainee.basicInfo.event.replaceAll(" ", "_")}` : "";
        const traineeName = `${trainee.basicInfo.trainee.replaceAll(" ", "_")}${event}`;
        traineeIdReference.set(traineeName, `trainee-${i}`);
    });
}

function indexSkills() {
    const dataPath = `${PATHS.webScrapper.skills}/skills.json`;
    if (!fs.existsSync(dataPath)) {
        return null;
    }
    const skillsData: Skill[] = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    /* skillsData.sort((a, b) => ((a.basicNamingInfo.jpName ?? "") > (b.basicNamingInfo.jpName ?? "") ? 1 : -1));

    for (const [index, skill] of skillsData.entries()) {
        const name = skill.basicNamingInfo.jpName as string;
        const id = `skill-${index}`;

        skillsIdIndexes.set(name, id);

        if (skill.basicNamingInfo.enName) {
            enToJpSkillName.set(skill.basicNamingInfo.enName, name);
        }
    } */
}

function indexHorses(franchisesData: { franchise: FranchiseMedia; characters: Character[] }[]) {
    const flattenedHorses: Horse[] = [];

    franchisesData.forEach((franchise) => {
        franchise.characters.forEach((characters) => {
            if (characters.irl_page?.pedigree) {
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

        insertToTable<THorse>(irlPageTables.tables.horses, parsedHorse.name, parsedHorse);
    });
}

function flattenHorse(horse: Horse | null): Horse[] {
    if (!horse) {
        return [];
    }

    return [horse, ...flattenHorse(horse.dam), ...flattenHorse(horse.sire)];
}

function indexScenarios() {
    const dataPath = `${PATHS.webScrapper.scenarios}/scenarios.json`;
    if (!fs.existsSync(dataPath)) {
        return null;
    }
    const scenariosData: Scenario[] = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    for (const [index, scenario] of scenariosData.entries()) {
        scenarioIdIndexes.set(scenario.name, `scenario-${index}`);
    }
}

function indexSupports() {
    const dataPath = `${PATHS.webScrapper.supports}/supports.json`;
    if (!fs.existsSync(dataPath)) {
        return null;
    }
    const supportsData: Support[] = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    supportsData.sort((a, b) => (a.names.jp > b.names.jp ? 1 : -1));

    for (const [index, support] of supportsData.entries()) {
        supportsIdIndexes.set(support.cardIdentificator, `support-${index}`);
    }
}
