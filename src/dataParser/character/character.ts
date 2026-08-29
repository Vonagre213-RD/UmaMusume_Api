import { parseMainPage } from "./mainPage/parseMainPage.js";
import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import { FRANCHISE_MEDIA } from "../../variables/configuration_data.js";
import type { Character } from "../../types/models/character.js";
import type { FranchiseMedia } from "../../types/misc_types.js";
import { mainPageTables } from "./mainPage/mainPageTables.js";

export const charactersIdReference = new Map<string, string>();
const franchisesData: {
    franchise: FranchiseMedia;
    characters: Character[];
}[] = [];

export default function parseCharacter() {
    for (const media of FRANCHISE_MEDIA) {
        const rawCharactersData = fs.readFileSync(`${PATHS.umasData}/${media}.json`, "utf8");

        const characters = JSON.parse(rawCharactersData);

        franchisesData.push({ franchise: media, characters });
    }

    franchisesData.forEach((franchise) => {
        franchise.characters.sort((a, b) => (a.name > b.name ? 1 : -1));
    });

    let currIndex = 0;
    franchisesData.forEach((franchise) => {
        franchise.characters.forEach((character) => {
            charactersIdReference.set(character.name, `character-${currIndex}`);
        });

        currIndex++;
    });

    for (const franchise of franchisesData) {
        for (const character of franchise.characters) {
            if (character.main_page) {
                parseMainPage(character.main_page);
            }
        }
    }

    fs.writeFileSync(`${PATHS.charactersTables}/mainPage.json`, JSON.stringify(mainPageTables, null, 2));
}
