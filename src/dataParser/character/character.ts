import { parseMainPage } from "./mainPage/parseMainPage.js";
import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import { FRANCHISE_MEDIA } from "../../variables/configuration_data.js";
import type { Character } from "../../types/models/character.js";
import type { FranchiseMedia } from "../../types/misc_types.js";
import { mainPageTables } from "./mainPage/mainPageTables.js";
import { parseGallery } from "./galleryPage/parseGallery.js";
import { basicImages } from "../basicImages.js";
import { parseIrlPage } from "./irlPage/parseIrlPage.js";
import type { Horse } from "../../types/models/irl_page/horse.js";
import type { THorse } from "../../types/dataParser/character/irlPage/pedigree.js";
import { irlPageTables } from "./irlPage/irlPageTables.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { galleryPageTables } from "./galleryPage/galleryPageTables.js";

export const charactersIdReference = new Map<string, string>();
export const horsesIdIndexes = new Map<string, string>();

const franchisesData: {
    franchise: FranchiseMedia;
    characters: Character[];
}[] = [];

export default function parseCharacter() {
    for (const media of FRANCHISE_MEDIA) {
        const rawCharactersData = fs.readFileSync(`${PATHS.webScrapper.umasData}/${media}.json`, "utf8");

        const characters = JSON.parse(rawCharactersData);

        franchisesData.push({ franchise: media, characters });
    }

    initializePreParsingData();

    for (const franchise of franchisesData) {
        for (const character of franchise.characters) {
            parseMainPage(character);
            parseGallery(character);
            parseIrlPage(character);
        }
    }

    fs.writeFileSync(`${PATHS.parsedPaths.characters}/mainPage.json`, JSON.stringify(mainPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.imagesTable}/imagesTable.json`, JSON.stringify(basicImages, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/galleryPage.json`, JSON.stringify(galleryPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/irlPage.json`, JSON.stringify(irlPageTables, null, 2));
}

function initializePreParsingData() {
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

    indexHorses();
}

function indexHorses() {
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
            sireId: horse.sire ? horsesIdIndexes.get(horse.sire.name) ?? null : null,
            damId: horse.dam ? horsesIdIndexes.get(horse.dam.name) ?? null : null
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
